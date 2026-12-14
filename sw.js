/* 英语精听播放器 Service Worker v2.9.15 */
var CACHE_NAME = 'player-shell-v2.9.15';
var SHELL_URL  = '/';
var IDB_NAME   = 'AudioOfflineCache';
var IDB_STORE  = 'audios';
var IDB_SUB_STORE = 'subtitles';   // v2.6.0：字幕离线 store
var IDB_VERSION = 2;               // v2.6.0：1→2，新增 subtitles（旧 audios 数据保留）
var AUDIO_EXTS = ['.mp3','.wav','.flac','.m4a','.aac','.ogg','.opus'];
var SUBTITLE_EXTS = ['.lrc','.srt','.ass'];

// 统一 IDB key：一律用解码后的 URL。
// 原因：浏览器发出的请求 req.url 是百分号编码形式，而页面端写入 IDB 用的是未编码 URL，
// 中文/空格文件名若不统一，SW 查询永远 miss（v2.5.0 及之前的遗留 bug，本轮修复）。
function _swKey(url) {
    try { return decodeURIComponent(url); } catch (e) { return url; }
}

// SW 内存缓存：避免同一文件反复 Range 请求时反复读 IDB。
// 页面删除缓存后会通过 postMessage 通知这里失效，防止“幽灵缓存”返回旧数据。
// v2.6.0：url 字段统一存解码 key，与页面端 invalidate 消息完全对齐。
var _swAudioCache = { url: null, buffer: null, ts: 0 };
var _swSubCache = {};      // v2.6.0：字幕内存缓存 { 解码key: ArrayBuffer | string(老数据) }（上限 64 条）
var _swSubCacheKeys = [];
var _swIDB = null; // 复用 IDB 连接，避免频繁 indexedDB.open

// ===== v2.7.0·P1-3.2 已缓存音频键集合（解码形式）=====
// 集合就绪后，未缓存的音频请求同步直接放行（不调用 respondWith），
// 浏览器与 CDN 原生直连 —— 消除 SW 异步 IDB 查询的 IPC 延迟与 iOS SW 流卡顿。
var _cachedAudioKeySet = {};
var _audioKeysReady = false;
var _audioKeysInflight = null;   // 【v2.9.5】在途初始化 Promise：多个音频请求同时到达时合并，不重复 getAllKeys
var _audioKeyGen = 0;           // 【v2.9.15】初始化代号：getAllKeys 在途期间发生 clear-audio-cache 则自增，回调结果作废
var _AUDIO_MEM_MAX = 15 * 1048576;   // 仅缓存 <=15MB 的音频进内存（防长音频撑爆 SW 进程）
var _AUDIO_MEM_TTL = 60000;          // 60 秒无访问自动释放引用

function _initAudioKeySet() {
    if (_audioKeysReady) return Promise.resolve();
    if (_audioKeysInflight) return _audioKeysInflight;
    var _gen = ++_audioKeyGen;   // 【v2.9.15】本次初始化代号
    var p = _openIDB().then(function(db) {
        // 【v2.9.15】open/getAllKeys 在途期间发生了 clear-audio-cache：代号已过期，
        // 清空前的旧键不得再写回集合（旧版竞态把清空“复活”），直接丢弃本次结果
        if (_gen !== _audioKeyGen) return;
        // 【v2.9.3 修复】打开失败（iOS 回收后重开失败/隐私模式等）不标记就绪：
        // 旧版置 true 会拿空集合把已缓存音频全部同步放行到网络，离线播放失灵。
        // 保持未就绪 → 下一个音频请求重试初始化（音频分支已有 not-ready 兑底路径）
        if (!db) return;
        if (!db.objectStoreNames || !db.objectStoreNames.contains(IDB_STORE)) {
            _audioKeysReady = true;   // 库确实没有该 store（全新安装）：空集合是事实
            return;
        }
        return new Promise(function(resolve) {
            try {
                var req = db.transaction(IDB_STORE, 'readonly').objectStore(IDB_STORE).getAllKeys();
                req.onsuccess = function() {
                    if (_gen !== _audioKeyGen) { resolve(); return; }   // 【v2.9.15】同上：过期结果丢弃，不写回旧键
                    (req.result || []).forEach(function(k) { _cachedAudioKeySet[k] = true; });
                    _audioKeysReady = true;
                    resolve();
                };
                // 【v2.9.3】事务失败（死句柄等）不置就绪：下个请求重试，
                // 避免一次瞬时故障把空集合钉死到 SW 生命周期结束
                req.onerror = function() { resolve(); };
            } catch(e) { resolve(); }
        });
    });
    // 【v2.9.5】成功/失败都清理在途句柄：失败时下个音频请求能重试，不被钉死
    p.then(function() { _audioKeysInflight = null; },
            function() { _audioKeysInflight = null; });
    _audioKeysInflight = p;
    return p;
}

self.addEventListener('install', function(e) {
    e.waitUntil(
        caches.open(CACHE_NAME).then(function(cache) {
            // no-cache 确保安装时拿到的是最新壳文件，新版本部署后能及时触达
            var shellReq = SHELL_URL;
            try { shellReq = new Request(SHELL_URL, { cache: 'no-cache' }); } catch(err) {}
            return cache.add(shellReq);
        })
    );
    self.skipWaiting();
});

self.addEventListener('activate', function(e) {
    e.waitUntil(
        caches.keys().then(function(keys) {
            return Promise.all(
                keys.filter(function(k) { return k !== CACHE_NAME; })
                    .map(function(k) { return caches.delete(k); })
            );
        }).then(function() { return self.clients.claim(); })
         .then(function() { return _initAudioKeySet(); })   // v2.7.0：激活即装载已缓存键集合
    );
});

// 页面 → SW 消息：删除缓存后同步失效内存缓存
self.addEventListener('message', function(e) {
    var msg = e.data || {};
    if (msg.type === 'invalidate-audio' && msg.url) {
        // v2.7.0：键集合同步移除（否则 SW 会继续拦截一个已删除的缓存去查 IDB）
        delete _cachedAudioKeySet[_swKey(msg.url)];
        // v2.6.0：双向解码比较，编码/未编码的 msg.url 都能命中
        if (_swAudioCache.url === _swKey(msg.url) || _swAudioCache.url === msg.url) {
            _swAudioCache = { url: null, buffer: null, ts: 0 };
        }
    } else if (msg.type === 'cache-audio-added' && msg.url) {
        // v2.7.0·P1-3.2：页面端 _idbPut 成功 → 新缓存立即可被拦截（直连→拦截的无缝切换）
        _cachedAudioKeySet[_swKey(msg.url)] = true;
    } else if (msg.type === 'invalidate-subtitle' && msg.url) {
        var sk = _swKey(msg.url);
        delete _swSubCache[sk];
        var ki = _swSubCacheKeys.indexOf(sk);
        if (ki > -1) _swSubCacheKeys.splice(ki, 1);
        _openIDB().then(function(db) {
            if (db && db.objectStoreNames && db.objectStoreNames.contains(IDB_SUB_STORE)) {
                try { db.transaction(IDB_SUB_STORE, 'readwrite').objectStore(IDB_SUB_STORE).delete(sk); } catch (err) {}
            }
        });
    } else if (msg.type === 'clear-audio-cache') {
        _swAudioCache = { url: null, buffer: null, ts: 0 };
        _cachedAudioKeySet = {};   // v2.7.0：键集合一并清空（全部放行直连）
        _audioKeyGen++;            // 【v2.9.15】作废在途 getAllKeys 回调（见 _initAudioKeySet）
        _swSubCache = {};
        _swSubCacheKeys = [];
    } else if (msg.type === 'skip-waiting') {
        self.skipWaiting();
    }
});

/* 完整的 Range 解析：
   - 无 Range → 整文件 {0, total-1}
   - bytes=-500（后缀范围）→ 最后 500 字节
   - bytes=100-（开放结尾）→ 100 到末尾
   - start > end 或 start >= total 或非法格式 → invalid（返回 416）
   - end 超过 total-1 → 截断（iOS 常发超大 end 的探测请求） */
function parseRange(rangeHeader, totalLength) {
    if (!rangeHeader) return { start: 0, end: totalLength - 1 };
    var m = /^bytes=(\d*)-(\d*)$/.exec(String(rangeHeader).trim());
    if (!m) return { start: 0, end: totalLength - 1 };
    var startStr = m[1], endStr = m[2];

    // 后缀范围：bytes=-500
    if (startStr === '' && endStr !== '') {
        var len = parseInt(endStr, 10);
        if (isNaN(len) || len <= 0) return { invalid: true };
        return { start: Math.max(0, totalLength - len), end: totalLength - 1 };
    }

    var start = parseInt(startStr, 10);
    var end   = endStr === '' ? totalLength - 1 : parseInt(endStr, 10);
    if (isNaN(start) || start < 0) return { invalid: true };
    if (isNaN(end)) end = totalLength - 1;
    if (end > totalLength - 1) end = totalLength - 1; // 截断超大 end
    if (start > end || start >= totalLength) return { invalid: true };
    return { start: start, end: end };
}

function _guessMime(url) {
    var u = url.toLowerCase();
    if (u.indexOf('.mp3')  > -1) return 'audio/mpeg';
    if (u.indexOf('.m4a')  > -1) return 'audio/mp4';
    if (u.indexOf('.aac')  > -1) return 'audio/aac';
    if (u.indexOf('.ogg')  > -1) return 'audio/ogg';
    if (u.indexOf('.flac') > -1) return 'audio/flac';
    if (u.indexOf('.wav')  > -1) return 'audio/wav';
    if (u.indexOf('.opus') > -1) return 'audio/ogg';
    return 'audio/mpeg';
}

function _openIDB() {
    if (_swIDB) return Promise.resolve(_swIDB);
    return new Promise(function(resolve) {
        if (typeof indexedDB === 'undefined' || !indexedDB) { resolve(null); return; }
        var req = indexedDB.open(IDB_NAME, IDB_VERSION);
        req.onupgradeneeded = function(e) {
            var db = e.target.result;
            if (!db.objectStoreNames.contains(IDB_STORE)) {
                db.createObjectStore(IDB_STORE);
            }
            // v2.6.0：新增字幕 store（已存在则跳过）
            if (!db.objectStoreNames.contains(IDB_SUB_STORE)) {
                db.createObjectStore(IDB_SUB_STORE);
            }
        };
        req.onsuccess = function(e) {
            _swIDB = e.target.result;
            // 【v2.9.1】iOS 后台挂起/系统回收连接后句柄会失效，之后每次 transaction
            // 都抛 InvalidStateError 并静默返回 null → 整个离线缓存与字幕读取失灵。
            // onclose 置空句柄，下次使用时自动重开；onversionchange 主动让位防 upgrade 阻塞
            _swIDB.onclose = function() { _swIDB = null; };
            _swIDB.onversionchange = function() {
                try { _swIDB.close(); } catch (err) {}
                _swIDB = null;
            };
            resolve(_swIDB);
        };
        req.onerror = function() { resolve(null); };
    });
}

function getAudioFromIndexedDB(url) {
    var key = _swKey(url);   // v2.6.0：与页面端存储 key 对齐（解码形式）
    var now = Date.now();
    if (_swAudioCache.url === key && _swAudioCache.buffer) {
        _swAudioCache.ts = now;                 // v2.7.0：命中续期
        return Promise.resolve(_swAudioCache.buffer);
    }
    // v2.7.0：TTL 回收 —— 60 秒无访问的内存缓存直接丢弃，长会话不撑爆 SW 进程
    if (_swAudioCache.url && now - _swAudioCache.ts > _AUDIO_MEM_TTL) {
        _swAudioCache = { url: null, buffer: null, ts: 0 };
    }
    return _openIDB().then(function(db) {
        if (!db || !db.objectStoreNames || !db.objectStoreNames.contains(IDB_STORE)) return null;
        return new Promise(function(resolve) {
            try {
                var tx = db.transaction(IDB_STORE, 'readonly');
                var getReq = tx.objectStore(IDB_STORE).get(key);
                getReq.onsuccess = function() {
                    var res = getReq.result || null;
                    if (res) {
                        // v2.8.0：页面下载改为流式 Blob 落盘，此处兼容 Blob / ArrayBuffer 两种形态
                        var resSize = res.size || res.byteLength || 0;
                        // v2.7.0：>15MB 的文件仍从 IDB 正常返回，但不进内存缓存（防 OOM）
                        if (resSize <= _AUDIO_MEM_MAX) {
                            _swAudioCache = { url: key, buffer: res, ts: Date.now() };
                        }
                    }
                    resolve(res);
                };
                getReq.onerror = function() { resolve(null); };
            } catch (err) { resolve(null); }
        });
    });
}

/* v2.6.0 字幕存取：内存 → IDB → 网络（成功回写 IDB，实现"播过即离线"） */
function getSubtitleText(url) {
    var key = _swKey(url);
    if (_swSubCache[key] !== undefined) return Promise.resolve(_swSubCache[key]);
    return _openIDB().then(function(db) {
        if (!db || !db.objectStoreNames || !db.objectStoreNames.contains(IDB_SUB_STORE)) return null;
        return new Promise(function(resolve) {
            try {
                var tx = db.transaction(IDB_SUB_STORE, 'readonly');
                var getReq = tx.objectStore(IDB_SUB_STORE).get(key);
                getReq.onsuccess = function() { resolve(getReq.result || null); };
                getReq.onerror = function() { resolve(null); };
            } catch (err) { resolve(null); }
        });
    });
}

/* 【v2.7.0·P0-1.1】存原始 ArrayBuffer 而非解码文本：
   此前用 text() 读取响应会按 UTF-8 强制解码，GBK / UTF-16 字幕二次或离线加载时永久乱码。
   命中返回时统一以 octet-stream 交回原始字节，编码探测交给页面端 _decodeSubBuffer()。 */
function putSubtitleBuffer(url, buffer) {
    var key = _swKey(url);
    _swSubCache[key] = buffer;
    // v2.7.0·P2-4.4：重复键不再入队（同键多次入队会把其他字幕提前驱逐出 LRU）
    if (_swSubCacheKeys.indexOf(key) < 0) {
        _swSubCacheKeys.push(key);
        while (_swSubCacheKeys.length > 64) {
            delete _swSubCache[_swSubCacheKeys.shift()];
        }
    }
    // 【v2.9.3 修复】返回落盘 Promise（事务 oncomplete 才算写完）：
    // 旧版只到函数同步返回，IDB 写入悬空 —— iOS 提前挂起 SW 时字幕丢失。
    // 调用方 e.waitUntil 现在能真正保活到落盘完成
    return _openIDB().then(function(db) {
        if (!db || !db.objectStoreNames || !db.objectStoreNames.contains(IDB_SUB_STORE)) return;
        return new Promise(function(resolve) {
            try {
                var tx = db.transaction(IDB_SUB_STORE, 'readwrite');
                tx.objectStore(IDB_SUB_STORE).put(buffer, key);
                tx.oncomplete = function() { resolve(); };
                tx.onerror    = function() { resolve(); };
                tx.onabort    = function() { resolve(); };
            } catch (err) { resolve(); }
        });
    });
}

/* ====================== 【v2.9.6】字幕 SWR 后台更新 ====================== */

/* 强制刷新（cache:'reload'/'no-store'）失败 / 响应非法时的回退：
   有本地缓存 → 返回缓存内容（X-Sub-Cache: fallback 头供页面端识别"网络不可用"）；
   否则原样返回（resp 非 null）或 504 离线响应。 */
function _subRefreshFallback(forceRefresh, hasCached, cachedVal, resp) {
    if (forceRefresh && hasCached) {
        return new Response(cachedVal, {
            status: 200,
            headers: { 'Content-Type': 'application/octet-stream', 'X-Sub-Cache': 'fallback' }
        });
    }
    return resp || new Response('', { status: 504, statusText: 'Offline' });
}

/* SWR 后台校验：拉最新 → 校验（200 / 非 text/html / 字节 <=512KB）→ 与本地缓存
   逐字节比对 → 内容确实变化才 putSubtitleBuffer 落盘 + 向所有受控页面广播。
   fetch(req, {cache:'no-cache'})：cache init 只作用于 HTTP 缓存层，不加任何
   自定义请求头（不触发 CORS 预检），原请求的 mode/credentials 从 req 原样继承；
   no-cache 失败（服务器只允许简单请求等极端情况）时降级为原样 fetch。 */
function _swRevalidateSubtitle(req, url, cachedVal) {
    return fetch(req, { cache: 'no-cache' })
        // 【v2.9.10】明确离线不重试（只试一次原则）：旧版断网时每次请求都双倍失败等待。
        // 在线瞬时失败仍降级原样 fetch（极老内核忽略 cache init 覆盖）
        .catch(function(err) {
            if (navigator.onLine === false) throw err;
            return fetch(req);   // 优雅降级
        })
        .then(function(resp) {
            if (!resp || resp.status !== 200) return;   // 离线/5xx：静默放弃（缓存继续有效）
            var ct = (resp.headers.get('Content-Type') || '').toLowerCase();
            if (ct.indexOf('text/html') > -1) return;    // SPA 回退错误页：不比对不落盘
            return resp.arrayBuffer().then(function(buf) {
                if (!buf || buf.byteLength <= 0 || buf.byteLength > 524288) return;
                if (_subCacheSame(cachedVal, buf)) return;   // 内容一致：不落盘不广播
                return putSubtitleBuffer(url, buf)
                    .then(function() { return _broadcastSubtitleUpdate(url, buf.byteLength); });
            });
        })
        .catch(function() {});
}

/* 缓存与新拉取字节逐字节比对；cachedVal 是 v2.6.0 旧版字符串时一律视为需要
   升级覆写（旧数据是 UTF-8 强解文本，直接换成原始字节存储，顺带修复二次编码问题）。 */
function _subCacheSame(cachedVal, buf) {
    if (typeof cachedVal === 'string') return false;
    if (!cachedVal) return false;
    var ab = null;
    try { ab = (cachedVal instanceof ArrayBuffer) ? cachedVal : null; } catch (e) {}
    if (!ab) return false;
    if (ab.byteLength !== buf.byteLength) return false;
    var a = new Uint8Array(ab), b = new Uint8Array(buf);
    for (var i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) return false;
    }
    return true;
}

/* 字幕更新落盘后向所有受控页面广播（url 统一用 _swKey 解码形式，与页面端 _subKey 对齐） */
function _broadcastSubtitleUpdate(url, size) {
    return self.clients.matchAll().then(function(clients) {
        for (var i = 0; i < clients.length; i++) {
            try { clients[i].postMessage({ type: 'subtitle-updated', url: _swKey(url), size: size }); } catch (e) {}
        }
    }).catch(function() {});
}

// 网络兜底：只尝试一次 fetch，离线/失败直接回 504，不再二次请求
function _netFetch(req) {
    return fetch(req).catch(function() {
        return new Response('', { status: 504, statusText: 'Offline' });
    });
}

self.addEventListener('fetch', function(e) {
    var req = e.request;
    if (req.method !== 'GET') return;
    var url = req.url;
    var urlPath = url.toLowerCase().split('?')[0];
    var isAudio = AUDIO_EXTS.some(function(ext) {
        return urlPath.slice(-ext.length) === ext;
    });
    // v2.6.0：字幕请求 —— IDB 命中直接回文本；未命中走网络，成功则回写 IDB（自动离线化）
    var isSubtitle = SUBTITLE_EXTS.some(function(ext) {
        return urlPath.slice(-ext.length) === ext;
    });

    if (isSubtitle) {
        /* 【v2.9.6】字幕 SWR（缓存秒回 + 后台更新）：
           · 正常请求命中 IDB / _swSubCache → 立即回 200（秒开 + 离线可用）；
             在线时 e.waitUntil 后台拉最新（fetch(req, {cache:'no-cache'})：
             不加自定义请求头、原请求的 CORS 属性从 req 原样继承，不会触发预检；
             失败时优雅降级为原样 fetch），与新缓存逐字节比对，内容确实变化才
             putSubtitleBuffer 落盘 + matchAll 广播 subtitle-updated
           · req.cache === 'reload' / 'no-store'（手动刷新）→ 跳过本地缓存直接
             走网络，成功后覆写缓存；失败时若有本地缓存则回退缓存（带
             X-Sub-Cache: fallback 头，页面端据此提示"网络不可用"）
           · 未命中 → 网络拉取（尽量绕过 HTTP/CDN 缓存），成功回写（播过即离线） */
        var forceSubRefresh = (req.cache === 'reload' || req.cache === 'no-store');
        e.respondWith(
            getSubtitleText(url).then(function(cachedVal) {
                var hasCached = (cachedVal !== null && cachedVal !== undefined && cachedVal !== '');
                // 正常请求且命中：缓存秒回 + 后台 SWR 校验
                if (!forceSubRefresh && hasCached) {
                    if (navigator.onLine !== false) {
                        try { e.waitUntil(_swRevalidateSubtitle(req, url, cachedVal)); } catch (err) {}
                    }
                    return new Response(cachedVal, {
                        status: 200,
                        headers: { 'Content-Type': 'application/octet-stream' }
                    });
                }
                // 强制刷新 或 未命中：走网络
                // v2.7.0：命中可能是 ArrayBuffer（新数据）或 string（v2.6.0 老 UTF-8 数据），都直接下发；
                // Content-Type 用 octet-stream —— 页面端 res.arrayBuffer() + _decodeSubBuffer() 统一探测编码
                // 【v2.9.15】强制刷新保持页面同款 cache:'reload'（绕过一切 HTTP/CDN
                // 缓存）：旧版统一下改成 no-cache，多数 CDN 对 no-cache 只发条件校验
                // 也能更新，但与页面意图不一致；普通未命中请求仍用 no-cache
                return fetch(req, { cache: forceSubRefresh ? 'reload' : 'no-cache' })
                    // 【v2.9.10】明确离线不重试（只试一次），由 _subRefreshFallback 兜缓存
                    .catch(function(err) {
                        if (navigator.onLine === false) return null;
                        return fetch(req);   // 优雅降级：极老内核忽略 init 覆盖 / 瞬时失败
                    })
                    .then(function(resp) {
                        if (!resp || resp.status !== 200) {
                            return _subRefreshFallback(forceSubRefresh, hasCached, cachedVal, resp);
                        }
                        // 【v2.9.1】校验 Content-Type：SPA 回退会以 200 返回 text/html 错误页，
                        // 绝不落盘；强制刷新场景直接回退本地缓存
                        var ct = (resp.headers.get('Content-Type') || '').toLowerCase();
                        if (ct.indexOf('text/html') > -1) {
                            return _subRefreshFallback(forceSubRefresh, hasCached, cachedVal, resp);
                        }
                        var cl = parseInt(resp.headers.get('Content-Length') || '0', 10);
                        if (!(cl === 0 || cl <= 524288)) {   // 无 Content-Length(chunked) 或 <=512KB
                            return _subRefreshFallback(forceSubRefresh, hasCached, cachedVal, resp);
                        }
                        // 【v2.7.0·P0-1.1】取原始字节（arrayBuffer）而非文本读取
                        // （文本读取强制 UTF-8 解码，GBK/UTF-16 字幕写进 IDB 即永久乱码）
                        // 【v2.9.1】写入包进 e.waitUntil：SW 保活到落盘完成，不再被提前回收
                        // 【v2.9.6】强制刷新成功也走这条路覆写缓存（首次拉取同样覆写）
                        var _writeP = resp.clone().arrayBuffer().then(function(buf) {
                            if (buf && buf.byteLength > 0 && buf.byteLength <= 524288) {
                                // 【v2.9.3】链入落盘 Promise，waitUntil 保活到事务完成
                                // 【v2.9.10】首次落盘不再广播 subtitle-updated：页面正在直接消费
                                // 这份响应（大小表由页面端 _noteSubSize 自行记账），旧版广播
                                // 触发页面端清缓存 + 重新 fetch —— 同一字幕一次播放产生两次
                                // 网络请求。广播只保留给后台 SWR 更新（_swRevalidateSubtitle：
                                // 页面没请求过新内容才需要被通知）
                                return putSubtitleBuffer(url, buf);
                            }
                        }).catch(function() {});
                        try { e.waitUntil(_writeP); } catch (err2) {}
                        return resp;
                    })
                    .catch(function() {
                        return _subRefreshFallback(forceSubRefresh, hasCached, cachedVal, null);
                    });
            })
        );
        return;
    }

    if (isAudio) {
        // 【v2.7.0·P1-3.2】同步放行：集合已就绪且未缓存 → 不调用 respondWith，
        // 浏览器与 CDN 原生直连（下载/在线播放在 iOS 上显著提速，且绕开 SW 流卡顿）。
        if (_audioKeysReady && !_cachedAudioKeySet[_swKey(url)]) return;
        if (!_audioKeysReady) e.waitUntil(_initAudioKeySet());   // 首次请求时后台装载集合
        e.respondWith(
            getAudioFromIndexedDB(url).then(function(buffer) {
                if (!buffer) {
                    // 未缓存：只走一次网络（离线时 _netFetch 返回 504，页面端有对应提示）
                    return _netFetch(req);
                }

                var total = buffer.size || buffer.byteLength || 0;   // v2.8.0：兼容 Blob 缓存
                var rangeHeader = req.headers.get('Range');
                var range = parseRange(rangeHeader, total);

                // 【优化 1】iOS 超大 end 探测请求已被 parseRange 截断；非法范围统一 416
                if (range.invalid || range.start >= total) {
                    return new Response('', {
                        status: 416,
                        headers: { 'Content-Range': 'bytes */' + total }
                    });
                }

                var sliced = buffer.slice(range.start, range.end + 1);
                var mime = _guessMime(url);

                if (rangeHeader) {
                    return new Response(sliced, {
                        status: 206,
                        statusText: 'Partial Content',
                        headers: {
                            'Content-Type': mime,
                            'Content-Length': String(sliced.size || sliced.byteLength),
                            'Content-Range': 'bytes ' + range.start + '-' + range.end + '/' + total,
                            'Accept-Ranges': 'bytes'
                        }
                    });
                }

                // 【HTTP 规范修复】200 OK 响应不得携带 Content-Range
                return new Response(sliced, {
                    status: 200,
                    statusText: 'OK',
                    headers: {
                        'Content-Type': mime,
                        'Content-Length': String(sliced.size || sliced.byteLength),
                        'Accept-Ranges': 'bytes'
                    }
                });
            }).catch(function() { return _netFetch(req); })
        );
        return;
    }

    if (req.mode === 'navigate') {
        e.respondWith(
            caches.match(SHELL_URL).then(function(cached) {
                // 后台悄悄拉最新壳文件更新缓存（no-cache 绕过 HTTP 缓存），失败无所谓
                var netUpdate = fetch(req, { cache: 'no-cache' }).then(function(resp) {
                    if (resp && resp.status === 200) {
                        var respClone = resp.clone();
                        // 【v2.9.5】链入 cache.put：旧版没有 return，e.waitUntil(netUpdate)
                        // 在 fetch 返回后即结束，SW 可能提前挂起、缓存没落盘
                        // 【v2.9.6 修复】cache.put() resolve 为 undefined —— 旧版把它的
                        // 结果当 netUpdate 的结果回传，无缓存兜底分支拿到 undefined
                        // 走进 `resp || 离线页`，联网且服务器 200 时也展示离线提示。
                        // 现在落盘完成后把原 resp 透传回去
                        return caches.open(CACHE_NAME).then(function(cache) {
                            return cache.put(SHELL_URL, respClone);
                        }).then(function() { return resp; });
                    }
                    return resp;
                }).catch(function() { return null; });

                if (cached) {
                    e.waitUntil(netUpdate);
                    return cached;
                }
                // 缓存里没有壳，只能等网络；网络也没有给个兜底页
                return netUpdate.then(function(resp) {
                    return resp || new Response(
                        '<!doctype html><meta charset="utf-8"><body style="font-family:-apple-system,sans-serif;padding:60px 24px;text-align:center;color:#666;">📶 当前离线，且本机暂无可用缓存<br><br>请连接一次网络后重新打开</body>',
                        { status: 200, headers: { 'Content-Type': 'text/html;charset=utf-8' } }
                    );
                });
            })
        );
        return;
    }

    if (req.url.startsWith(self.location.origin)) {
        // 【v2.9.5】改名 staticPath：旧版在此重复声明外层的 urlPath，易混淆
        var staticPath = new URL(req.url).pathname;
        if (staticPath.indexOf('/_api/') === 0 || staticPath === '/sw.js') return;

        // 同源静态资源：缓存优先 + 在线时后台更新（SWR）
        e.respondWith(
            caches.match(req).then(function(cached) {
                if (cached) {
                    if (navigator.onLine !== false) {
                        e.waitUntil(
                            fetch(req, { cache: 'no-cache' }).then(function(resp) {
                                // 【修复】只缓存 200；206 等 Partial 响应会让 cache.put 抛错
                                if (resp && resp.status === 200) {
                                    var clone = resp.clone();
                                    // 【v2.9.10】补 return c.put(...)：旧版没把 put 的 Promise 返回，
                                    // e.waitUntil 在 fetch 一返回就结束 —— SW 可能提前挂起、缓存没落盘
                                    return caches.open(CACHE_NAME).then(function(c) { return c.put(req, clone); });
                                }
                            }).catch(function() {})
                        );
                    }
                    return cached;
                }
                // 【修复】离线时不发起注定失败的请求，直接 504
                if (navigator.onLine === false) {
                    return new Response('', { status: 504, statusText: 'Offline' });
                }
                return fetch(req).then(function(resp) {
                    if (resp && resp.status === 200) {
                        var clone2 = resp.clone();
                        // 【v2.9.5】同源静态缓存写入包进 e.waitUntil：不再悬空；
                        // fetch 在 Lie-Fi 下 reject 也不再炸掉 respondWith，转 504
                        try {
                            e.waitUntil(caches.open(CACHE_NAME).then(function(c) { return c.put(req, clone2); }));
                        } catch(err2) {}
                    }
                    return resp;
                }).catch(function() {
                    return new Response('', { status: 504, statusText: 'Offline' });
                });
            })
        );
    }
});

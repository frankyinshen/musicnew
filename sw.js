<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
    <title>英语精听播放器 v2.9.16</title>
    <!-- 【v2.7.0】预连接 API 与 CDN 域名（须与下方 APP_CONFIG 保持同步），冷启动不再抢握手 -->
    <link rel="preconnect" href="https://res.evanyin.dpdns.org" crossorigin>
    <link rel="preconnect" href="https://cdn.evanyin.dpdns.org" crossorigin>
    <link rel="dns-prefetch" href="https://res.evanyin.dpdns.org">
    <link rel="dns-prefetch" href="https://cdn.evanyin.dpdns.org">
    <!-- PWA Meta -->
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="default">
    <meta name="apple-mobile-web-app-title" content="精听播放器">
    <meta name="theme-color" content="#007aff">
        <link rel="apple-touch-icon" href="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Crect%20width%3D%22100%22%20height%3D%22100%22%20fill%3D%22%23007aff%22%2F%3E%3Cpath%20fill%3D%22%23C0C0C0%22%20d%3D%22M40.3%2C57.1c-0.6%2C0-1.1%2C0.5-1.1%2C1.1v9.6c0%2C0.6%2C0.5%2C1.1%2C1.1%2C1.1h3.2v-11.8H40.3z%20M56.5%2C57.1v11.8h3.2c0.6%2C0%2C1.1-0.5%2C1.1-1.1v-9.6c0-0.6-0.5-1.1-1.1-1.1H56.5z%20M50%2C30c-8.8%2C0-16%2C7.2-16%2C16v12c0%2C2.2%2C1.8%2C4%2C4%2C4h4v-16h-6v0c0-7.7%2C6.3-14%2C14-14s14%2C6.3%2C14%2C14v0h-6v16h4c2.2%2C0%2C4-1.8%2C4-4V46C66%2C37.2%2C58.8%2C30%2C50%2C30z%22%2F%3E%3Ctext%20y%3D%2288%22%20x%3D%2250%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20font-family%3D%22system-ui%2C%20sans-serif%22%20font-weight%3D%22800%22%20fill%3D%22%23ffffff%22%20letter-spacing%3D%220.5%22%3EEvan%20Yin%3C%2Ftext%3E%3C%2Fsvg%3E">
    <script>
    (function() {
        var iconUrl = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Crect%20width%3D%22100%22%20height%3D%22100%22%20fill%3D%22%23007aff%22%2F%3E%3Cpath%20fill%3D%22%23C0C0C0%22%20d%3D%22M40.3%2C57.1c-0.6%2C0-1.1%2C0.5-1.1%2C1.1v9.6c0%2C0.6%2C0.5%2C1.1%2C1.1%2C1.1h3.2v-11.8H40.3z%20M56.5%2C57.1v11.8h3.2c0.6%2C0%2C1.1-0.5%2C1.1-1.1v-9.6c0-0.6-0.5-1.1-1.1-1.1H56.5z%20M50%2C30c-8.8%2C0-16%2C7.2-16%2C16v12c0%2C2.2%2C1.8%2C4%2C4%2C4h4v-16h-6v0c0-7.7%2C6.3-14%2C14-14s14%2C6.3%2C14%2C14v0h-6v16h4c2.2%2C0%2C4-1.8%2C4-4V46C66%2C37.2%2C58.8%2C30%2C50%2C30z%22%2F%3E%3Ctext%20y%3D%2288%22%20x%3D%2250%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20font-family%3D%22system-ui%2C%20sans-serif%22%20font-weight%3D%22800%22%20fill%3D%22%23ffffff%22%20letter-spacing%3D%220.5%22%3EEvan%20Yin%3C%2Ftext%3E%3C%2Fsvg%3E";
        var manifest = {
            name: "英语精听播放器",
            short_name: "精听",
            description: "英语精听与离线听力学习工具",
            // 【v2.9.10】绝对 start_url：Blob manifest 的相对 "/" 按各内核解析不一，
            // 有的按 manifest 自身 URL（blob:）解析成非法地址 —— 固定用页面 origin
            start_url: location.origin + "/",
            display: "standalone",
            background_color: "#f2f2f7",
            theme_color: "#007aff",
            orientation: "portrait",
            icons: [{ src: iconUrl, sizes: "any", type: "image/svg+xml" }]
        };
        var blob = new Blob([JSON.stringify(manifest)], { type: "application/manifest+json" });
        var url  = URL.createObjectURL(blob);
        var link = document.createElement("link");
        link.rel  = "manifest";
        link.href = url;
        document.head.appendChild(link);
    })();
    </script>
    <style>
        :root {
            --ios-bg: #f2f2f7;
            --ios-card: #ffffff;
            --ios-text: #000000;
            --ios-subtext: #8e8e93;
            --ios-blue: #007aff;
            --ios-red: #ff3b30;
            --ios-gray-btn: #eef0f4;
            --ios-blur: rgba(255,255,255,0.95);
            --ios-radius: 12px;
            --ios-sep: rgba(0,0,0,0.08);
            --ios-divider: #e5e5ea;
            --safe-top: env(safe-area-inset-top, 24px);
            --safe-bottom: env(safe-area-inset-bottom, 20px);
        }
        @media (prefers-color-scheme: dark) {
            :root {
                --ios-bg:      #000000;
                --ios-card:    #1c1c1e;
                --ios-text:    #ffffff;
                --ios-subtext: #8e8e93;
                --ios-gray-btn:#2c2c2e;
                --ios-blur:    rgba(28,28,30,0.96);
                --ios-sep:     rgba(255,255,255,0.08);
                --ios-divider: rgba(255,255,255,0.12);
            }
        }
        @media (prefers-color-scheme: dark) {
            .speed-wheel-mask.top {
                background: linear-gradient(to bottom, rgba(28,28,30,0.97) 0%, rgba(28,28,30,0) 100%);
            }
            .speed-wheel-mask.bottom {
                background: linear-gradient(to top, rgba(28,28,30,0.97) 0%, rgba(28,28,30,0) 100%);
            }
            .st-week-totals { border-top-color: rgba(255,255,255,0.08); }
            .st-week-total-cell:first-child { border-right-color: rgba(255,255,255,0.08); }
            .st-files-header { border-bottom-color: rgba(255,255,255,0.06); }
            .st-file-row { border-bottom-color: rgba(255,255,255,0.04); }
            .playlist-modal { background: #1c1c1e; }
            .speed-sheet { background: #1c1c1e; }
        }
        html, body { margin:0; padding:0; width:100%; height:100%; overflow:hidden; }
        body {
            font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif;
            background-color: var(--ios-bg); color: var(--ios-text);
            -webkit-user-select: none; user-select: none;
            display: -webkit-flex; display: flex;
            -webkit-flex-direction: column; flex-direction: column;
        }

        .header {
            background-color: var(--ios-blur);
            -webkit-backdrop-filter: blur(25px); backdrop-filter: blur(25px);
            padding: calc(var(--safe-top) + 6px) 15px 8px 15px;
            border-bottom: 0.5px solid rgba(0,0,0,0.1);
            z-index: 100; -webkit-flex-shrink: 0; flex-shrink: 0;
        }
        .path-nav {
            display: -webkit-flex; display: flex;
            -webkit-align-items: center; align-items: center;
            -webkit-justify-content: space-between; justify-content: space-between;
            margin-bottom: 8px;
        }
        .back-btn {
            color: var(--ios-blue); font-size: 17px; font-weight: 500;
            background: none; border: none; cursor: pointer;
            display: -webkit-flex; display: flex;
            -webkit-align-items: center; align-items: center;
            -webkit-tap-highlight-color: transparent; padding: 4px 0;
        }
        .header-stats-btn {
            background: none; border: none; font-size: 22px;
            cursor: pointer; padding: 2px 4px; line-height: 1;
            -webkit-tap-highlight-color: transparent;
            -webkit-flex-shrink: 0; flex-shrink: 0;
        }
        .current-folder {
            font-size: 17px; font-weight: 700;
            max-width: 60%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        }
        .search-bar {
            background-color: rgba(118,118,128,0.12); border-radius: 10px;
            padding: 6px 12px;
            display: -webkit-flex; display: flex;
            -webkit-align-items: center; align-items: center;
        }
        .search-input {
            border: none; background: transparent; width: 100%;
            font-size: 16px; margin-left: 6px; outline: none; -webkit-appearance: none;
            color: var(--ios-text);
        }

        .content {
            -webkit-flex: 1; flex: 1;
            overflow-y: scroll; -webkit-overflow-scrolling: touch;
            position: relative;
            padding: 10px 16px 340px 16px;
            -webkit-transition: padding-bottom 0.35s ease;
            transition: padding-bottom 0.35s ease;
        }
        /* v2.9.1：功能按钮格常驻可见后，收起态高度增加（只藏学习控制，不藏功能格） */
        body.player-compact .content { padding-bottom: 250px; }

        .list-group { background-color: var(--ios-card); border-radius: var(--ios-radius); overflow: hidden; }
        .list-item {
            display: -webkit-flex; display: flex;
            -webkit-align-items: center; align-items: center;
            padding: 13px 16px; background-color: var(--ios-card);
            border-bottom: 0.5px solid var(--ios-sep);
            cursor: pointer; position: relative;
            -webkit-tap-highlight-color: rgba(0,0,0,0.05); box-sizing: border-box;
        }
        .list-item:active { background-color: var(--ios-gray-btn); }
        .list-item.active .item-title { color: var(--ios-blue); font-weight: 600; }
        .list-item.pinned-item { background-color: rgba(0,122,255,0.05); }
        .list-item.dragging { opacity: 0.5; box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
        .drag-handle { color: #ccc; margin-right: 12px; font-size: 20px; cursor: grab; padding: 5px; touch-action: none; }
        .item-icon { font-size: 20px; margin-right: 12px; width: 24px; text-align: center; }
        .item-info { -webkit-flex: 1; flex: 1; overflow: hidden; }
        .item-title { font-size: 16px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; color: var(--ios-text); }
        .item-subtext { font-size: 11px; color: var(--ios-subtext); margin-top: 2px; }
        .item-fav-heart { padding: 10px; font-size: 20px; color: #ddd; }
        .item-fav-heart.fav-on { color: var(--ios-red); }

        .player-bar {
            position: fixed; bottom: 0; left: 0; right: 0;
            background-color: var(--ios-card);
            border-top: 0.5px solid var(--ios-sep);
            padding: 10px 0 calc(10px + var(--safe-bottom)) 0;
            z-index: 200; box-shadow: 0 -8px 30px rgba(0,0,0,0.08);
        }
        .pf {
            overflow: hidden;
            max-height: 280px; opacity: 1;   /* v2.7.0：兼容 iOS 放大字体模式 */
            -webkit-transition: max-height 0.35s ease, opacity 0.3s ease;
            transition: max-height 0.35s ease, opacity 0.3s ease;
        }
        /* v2.9.1：收起态只隐藏“学习控制”（快退/A-B/书签/快进 —— 未播放时用不上），
           底部 6 个功能按钮格（速度/常亮/定时/收藏/字幕/空间）常驻可见，无需先播放才出现 */
        body.player-compact .pf-learning { max-height: 0; opacity: 0; }

        .slider-container { padding: 0 20px; margin-bottom: 5px; }
        .slider-wrapper {
            position: relative; height: 20px;
            display: -webkit-flex; display: flex;
            -webkit-align-items: center; align-items: center;
        }
        .slider-track-bg {
            position: absolute; left: 0; right: 0;
            height: 5px; background: var(--ios-gray-btn); border-radius: 3px; overflow: hidden;
        }
        .slider-track-fill {
            height: 100%; background: var(--ios-blue); border-radius: 3px; width: 0%;
            -webkit-transition: width 0.1s linear; transition: width 0.1s linear;
        }
        .ios-slider {
            -webkit-appearance: none; position: absolute;
            left: 0; right: 0; width: 100%; height: 20px;
            background: transparent; outline: none; cursor: pointer; margin: 0;
        }
        .ios-slider::-webkit-slider-thumb {
            -webkit-appearance: none; width: 22px; height: 22px;
            background: var(--ios-card); border-radius: 50%; box-shadow: 0 2px 8px rgba(0,0,0,0.25);
            -webkit-transition: -webkit-transform 0.12s ease;
            transition: transform 0.12s ease;
        }
        .ios-slider:active::-webkit-slider-thumb {
            -webkit-transform: scale(1.25);
            transform: scale(1.25);
            box-shadow: 0 3px 12px rgba(0,0,0,0.32);
        }

        .track-display { text-align: center; padding: 0 20px; margin-bottom: 5px; }
        .track-name {
            font-size: 16px; font-weight: 700;
            overflow: hidden; white-space: nowrap;
            color: var(--ios-text); margin-bottom: 1px;
        }
        .track-time { font-size: 11px; color: var(--ios-subtext); font-variant-numeric: tabular-nums; margin-bottom: 2px; }
        .audio-info { font-size: 10px; color: #b0b0b8; min-height: 13px; letter-spacing: 0.3px; }

        /* 走马灯效果 */
        /* 【v2.9.5】常态 display:inline —— 块容器的 text-overflow:ellipsis 对 inline-block
           子元素无效（长文件名只被硬切看不到 ...）；且几百行列表每个标题都常驻
           will-change:transform，iOS Safari 会分配大量合成层。只在走马灯激活态
           切 inline-block 并补 padding，省略号与滚动两种形态互不干扰 */
        .marquee-inner {
            display: inline;
            white-space: nowrap;
        }
        .marquee-inner.marquee-active {
            display: inline-block;
            padding-right: 20px;
            animation: marquee-scroll 7.5s linear infinite alternate;
        }
        @keyframes marquee-scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(var(--marquee-offset, 0px)); }
        }

        .learning-controls {
            display: -webkit-flex; display: flex;
            -webkit-justify-content: center; justify-content: center;
            -webkit-align-items: center; align-items: center;
            margin-bottom: 10px;
        }
        .learn-btn {
            background: none; border: none; color: var(--ios-text); cursor: pointer;
            display: -webkit-flex; display: flex;
            -webkit-flex-direction: column; flex-direction: column;
            -webkit-align-items: center; align-items: center;
            font-size: 10px; font-weight: 600;
            margin: 0 22px; -webkit-tap-highlight-color: transparent; padding: 4px;
        }
        .learn-btn svg { width: 26px; height: 26px; margin-bottom: 2px; pointer-events: none; }
        .learn-btn.active { color: var(--ios-blue); }

        .basic-controls {
            display: -webkit-flex; display: flex;
            -webkit-justify-content: center; justify-content: center;
            -webkit-align-items: center; align-items: center;
            margin-bottom: 11px;
        }
        .basic-controls > * { margin: 0 10px; }
        .icon-btn {
            background: none; border: none; cursor: pointer; padding: 6px; color: var(--ios-text);
            display: -webkit-flex; display: flex;
            -webkit-align-items: center; align-items: center;
            -webkit-justify-content: center; justify-content: center;
            -webkit-tap-highlight-color: transparent;
        }
        .icon-btn svg { pointer-events: none; }
        .play-btn svg { width: 44px; height: 44px; }
        .side-btn svg { width: 28px; height: 28px; }
        .icon-btn.active { color: var(--ios-blue); }

        .cycle-wrap { position: relative; display: inline-block; padding: 6px; cursor: pointer; -webkit-tap-highlight-color: transparent; background: none; border: none; }
        .cycle-wrap svg { width: 28px; height: 28px; display: block; pointer-events: none; }
        .cycle-badge {
            position: absolute; top: 2px; right: 2px;
            width: 14px; height: 14px; border-radius: 7px;
            background: var(--ios-blue); color: #fff;
            font-size: 9px; font-weight: 800; line-height: 14px; text-align: center;
            display: none; pointer-events: none;
        }
        .cycle-wrap.mode-single { color: var(--ios-blue); }
        .cycle-wrap.mode-single .cycle-badge { display: block; }
        .cycle-wrap.mode-shuffle { color: var(--ios-blue); }

        .fav-btn {
            font-size: 26px; cursor: pointer;
            -webkit-tap-highlight-color: transparent;
            background: none; border: none; padding: 6px;
        }

        .feature-grid {
            display: -webkit-flex; display: flex;
            -webkit-justify-content: space-between; justify-content: space-between;
            -webkit-align-items: center; align-items: center;
            padding: 0 4px;
        }
        .pill-btn {
            background-color: var(--ios-gray-btn); border: none; border-radius: 8px;
            padding: 7px 0; font-size: 11px; font-weight: 600;
            display: -webkit-flex; display: flex;
            -webkit-flex-direction: column; flex-direction: column;
            -webkit-align-items: center; align-items: center;
            cursor: pointer;
            -webkit-flex: 1 1 0; flex: 1 1 0; min-width: 0; margin: 0 3px;
            -webkit-tap-highlight-color: transparent;
        }
        .pill-btn span { line-height: 1.4; pointer-events: none; }
        .pill-btn.active { background-color: rgba(0,122,255,0.1); color: var(--ios-blue); }
        .version-tag { font-size: 10px; color: #c6c6c8; text-align: center; margin-top: 5px; }

        .sheet-overlay {
            position: fixed; top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(0,0,0,0.35); z-index: 500; display: none;
        }
        .speed-sheet {
            position: fixed; left: 0; right: 0; bottom: 0;
            background: var(--ios-card); border-radius: 20px 20px 0 0;
            z-index: 600; display: none;
            -webkit-flex-direction: column; flex-direction: column;
            padding-bottom: calc(16px + var(--safe-bottom));
            -webkit-animation: slideUp 0.3s ease-out; animation: slideUp 0.3s ease-out;
        }
        .speed-sheet.open { display: -webkit-flex; display: flex; }

        .speed-sheet-header {
            display: -webkit-flex; display: flex;
            -webkit-justify-content: space-between; justify-content: space-between;
            -webkit-align-items: center; align-items: center;
            padding: 14px 20px 4px 20px;
        }
        .speed-sheet-title { font-size: 17px; font-weight: 700; }
        .speed-done-btn {
            color: var(--ios-blue); font-size: 17px; font-weight: 600;
            background: none; border: none; cursor: pointer; padding: 4px;
            -webkit-tap-highlight-color: transparent;
        }
        .speed-live-badge {
            text-align: center; font-size: 28px; font-weight: 700;
            color: var(--ios-blue); padding: 4px 0 8px 0;
            letter-spacing: -0.5px;
        }
        .speed-wheel-wrap { position: relative; height: 200px; overflow: hidden; }
        .speed-wheel-scroll {
            height: 100%; overflow-y: scroll;
            scroll-snap-type: y mandatory; -webkit-scroll-snap-type: y mandatory;
            -webkit-overflow-scrolling: touch;
        }
        .speed-wheel-pad { height: 78px; }
        .speed-wheel-option {
            height: 44px;
            display: -webkit-flex; display: flex;
            -webkit-align-items: center; align-items: center;
            -webkit-justify-content: center; justify-content: center;
            scroll-snap-align: center;
            font-size: 20px; font-weight: 400; color: var(--ios-text);
        }
        .speed-wheel-option.sel { font-weight: 700; color: var(--ios-blue); font-size: 22px; }
        .speed-wheel-mask {
            position: absolute; left: 0; right: 0; height: 78px; pointer-events: none; z-index: 2;
        }
        .speed-wheel-mask.top {
            top: 0;
            background: -webkit-linear-gradient(top, var(--ios-card) 0%, rgba(0,0,0,0) 100%);
            background: linear-gradient(to bottom, var(--ios-card) 0%, rgba(0,0,0,0) 100%);
        }
        .speed-wheel-mask.bottom {
            bottom: 0;
            background: -webkit-linear-gradient(bottom, var(--ios-card) 0%, rgba(0,0,0,0) 100%);
            background: linear-gradient(to top, var(--ios-card) 0%, rgba(0,0,0,0) 100%);
        }
        .speed-wheel-selector {
            position: absolute; top: 78px; left: 20px; right: 20px; height: 44px;
            border-top: 1px solid rgba(0,0,0,0.15);
            border-bottom: 1px solid rgba(0,0,0,0.15);
            pointer-events: none; z-index: 3; border-radius: 4px;
        }

        .modal-overlay {
            position: fixed; top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(0,0,0,0.4); z-index: 1000; display: none;
            -webkit-align-items: flex-end; align-items: flex-end;
            -webkit-justify-content: center; justify-content: center;
        }
        .playlist-modal {
            background: var(--ios-card); width: 100%; max-width: 500px;
            border-radius: 24px 24px 0 0;
            padding: 20px 0 calc(20px + var(--safe-bottom)) 0;
            -webkit-animation: slideUp 0.3s ease-out; animation: slideUp 0.3s ease-out;
        }
        @-webkit-keyframes slideUp { from { -webkit-transform: translateY(100%); } to { -webkit-transform: translateY(0); } }
        @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }

        #toast {
            position: fixed; top: 25%; left: 50%;
            -webkit-transform: translateX(-50%); transform: translateX(-50%);
            background: rgba(0, 0,0,0.82); color: white;
            padding: 11px 22px; border-radius: 22px; font-size: 15px;
            z-index: 5000; display: none; white-space: nowrap;
        }
        #noSleepVideo {
            position: fixed; left: 0; top: 0; z-index: -1;
            width: 1px; height: 1px; opacity: 0.001;
            pointer-events: none;
        }

        /* ===== v2.6.0 字幕系统 ===== */
        .sub-bar {
            max-height: 0; opacity: 0; overflow: hidden;
            -webkit-transition: max-height 0.3s ease, opacity 0.25s ease;
            transition: max-height 0.3s ease, opacity 0.25s ease;
            padding: 0 14px;
        }
        .sub-bar.show { max-height: 324px; opacity: 1; }   /* v2.9.0：字幕条高度再加 50%（216→324px），双语长句完整显示 */
        .sub-bar-inner {
            display: -webkit-flex; display: flex;
            -webkit-align-items: center; align-items: center;
            background: rgba(0,122,255,0.07); border-radius: 9px;
            margin: 4px 0 2px 0; padding: 5px 10px; cursor: pointer;
            min-height: 30px;
        }
        .sub-bar-text {
            -webkit-flex: 1; flex: 1; font-size: 19.5px; line-height: 1.4;   /* v2.9.0：15→19.5px（+30%），放不下 JS 自动缩回 15px */
            color: var(--ios-text); overflow: hidden;
            max-height: 308px;   /* v2.9.0：配合字幕条 324px，双语长句完整显示 */
        }
        .sub-bar-text.sub-dim { color: var(--ios-subtext); }
        .sub-bar-text.scrollable { overflow-y: auto; -webkit-overflow-scrolling: touch; }   /* 仍放不下：区域内上下滑动 */
        .sub-bar-line { display: block; }
        .sub-bar-line + .sub-bar-line { margin-top: 2px; }
        .sub-bar-line.zh { font-size: 0.93em; color: var(--ios-subtext); }   /* 中文副行（英文为精听主体） */
        .sub-bar-line.dim { opacity: 0.55; }
        .sub-bar-badge {
            font-size: 10px; font-weight: 700; color: #fff; background: var(--ios-blue);
            border-radius: 8px; padding: 2px 6px; margin-left: 8px;
            -webkit-flex-shrink: 0; flex-shrink: 0;
        }
        /* v2.9.1：小屏机型（iPhone SE / mini 等 ≤700pt 高）字幕条封顶 220px，
           避免字幕条 + 双层按钮 + 控制栏总高超过屏幕、大半文件列表被遮挡 */
        @media (max-height: 700px) {
            .sub-bar.show { max-height: 220px; }
            .sub-bar-text { max-height: 204px; }
        }
        .sub-sheet {
            position: fixed; top: 0; left: 0; right: 0; bottom: 0;
            background: var(--ios-bg); z-index: 920; display: none;
            -webkit-flex-direction: column; flex-direction: column;
        }
        .sub-sheet.open { display: -webkit-flex; display: flex; }
        .sub-body {
            -webkit-flex: 1; flex: 1;
            overflow-y: scroll; -webkit-overflow-scrolling: touch;
            padding: 10px 14px 6px 14px;
        }
        .sub-line {
            padding: 9px 12px; border-radius: 10px; cursor: pointer;
            margin-bottom: 2px;
        }
        .sub-line:active { background-color: var(--ios-gray-btn); }
        .sub-line .sl-time {
            font-size: 11px; color: var(--ios-subtext);
            font-variant-numeric: tabular-nums; margin-bottom: 2px;
        }
        .sub-line .sl-text {
            font-size: 19.5px; line-height: 1.45; color: var(--ios-text);   /* v2.9.1：16→19.5px，与底部字幕条同大小（用户反馈列表字小了） */
        }
        .sub-line .sl-text .sl-t { display: block; }
        .sub-line .sl-text .sl-t-zh { font-size: 17px; color: var(--ios-subtext); margin-top: 2px; }   /* v2.9.1：14→17px，中文副行同步放大 */
        .sub-line.active { background: rgba(0,122,255,0.10); }
        .sub-line.active .sl-text { color: var(--ios-blue); font-weight: 600; }
        .sub-line .sl-text.sl-empty { color: var(--ios-subtext); letter-spacing: 2px; }
        .sub-foot {
            -webkit-flex-shrink: 0; flex-shrink: 0;
            border-top: 0.5px solid var(--ios-sep);
            padding: 10px 16px calc(10px + var(--safe-bottom)) 16px;
            display: -webkit-flex; display: flex; gap: 10px;
            background: var(--ios-blur);
            -webkit-backdrop-filter: blur(20px); backdrop-filter: blur(20px);
        }
        .sub-foot-btn {
            -webkit-flex: 1; flex: 1; border: none; border-radius: 10px;
            background: var(--ios-gray-btn); padding: 10px 6px;
            font-size: 13px; font-weight: 600; color: var(--ios-text); cursor: pointer;
        }
        .sub-foot-btn.on { background: var(--ios-blue); color: #fff; }
        /* v2.9.8：窄屏（≤400px，iPhone SE/mini）4 按钮同排不再折行 —— 收紧字号/内距/间距，
           配合底部按钮文案精简（"🔁 单句循环：关"→"🔁 循环：关"）保证单行居中 */
        @media (max-width: 400px) {
            .sub-foot { gap: 6px; padding: 10px 10px calc(10px + var(--safe-bottom)) 10px; }
            .sub-foot-btn { font-size: 12px; padding: 10px 4px; }
        }
        /* v2.9.1：字幕面板内播放控制条（用户反馈：看字幕列表时也要能播放/暂停/快退快进） */
        .sub-ctrl {
            -webkit-flex-shrink: 0; flex-shrink: 0;
            display: -webkit-flex; display: flex;
            -webkit-align-items: center; align-items: center;
            gap: 14px; padding: 8px 20px 2px 20px;
            border-top: 0.5px solid var(--ios-sep);
            background: var(--ios-blur);
            -webkit-backdrop-filter: blur(20px); backdrop-filter: blur(20px);
        }
        .sub-ctrl-seek {
            border: none; background: var(--ios-gray-btn); border-radius: 50%;
            width: 46px; height: 46px; font-size: 12px; font-weight: 700; color: var(--ios-text);
            cursor: pointer; padding: 0; line-height: 1.15;
            display: -webkit-flex; display: flex;
            -webkit-flex-direction: column; flex-direction: column;
            -webkit-align-items: center; align-items: center;
            -webkit-justify-content: center; justify-content: center;
        }
        .sub-ctrl-play {
            border: none; background: var(--ios-blue); color: #fff; border-radius: 50%;
            width: 58px; height: 58px; font-size: 24px; cursor: pointer; padding: 0;
            display: -webkit-flex; display: flex;
            -webkit-align-items: center; align-items: center;
            -webkit-justify-content: center; justify-content: center;
            -webkit-flex-shrink: 0; flex-shrink: 0;
        }
        .sub-ctrl-time {
            font-size: 12px; color: var(--ios-subtext);
            font-variant-numeric: tabular-nums;
            margin-left: auto; text-align: right;
        }
        .sub-track-title {
            font-size: 11px; color: var(--ios-subtext);
            max-width: 150px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        }

        .stats-sheet {
            position: fixed; top: 0; left: 0; right: 0; bottom: 0;
            background: var(--ios-bg); z-index: 900; display: none;
            -webkit-flex-direction: column; flex-direction: column;
        }
        .stats-sheet.open { display: -webkit-flex; display: flex; }

        .st-hdr {
            background: var(--ios-blur);
            -webkit-backdrop-filter: blur(20px); backdrop-filter: blur(20px);
            padding: calc(var(--safe-top) + 2px) 16px 10px 16px;
            border-bottom: 0.5px solid rgba(0,0,0,0.1);
            -webkit-flex-shrink: 0; flex-shrink: 0;
            display: -webkit-flex; display: flex;
            -webkit-align-items: center; align-items: center;
            -webkit-justify-content: space-between; justify-content: space-between;
        }
        .st-back {
            color: var(--ios-blue); font-size: 16px; font-weight: 600;
            background: none; border: none; cursor: pointer;
            display: -webkit-flex; display: flex;
            -webkit-align-items: center; align-items: center;
            -webkit-tap-highlight-color: transparent; padding: 4px 0;
        }
        .st-hdr-title { font-size: 17px; font-weight: 700; }

        .st-body {
            -webkit-flex: 1; flex: 1;
            overflow-y: scroll; -webkit-overflow-scrolling: touch;
            padding: 14px 14px calc(30px + var(--safe-bottom)) 14px;
        }

        .st-cumul {
            background: var(--ios-card); border-radius: 16px;
            padding: 16px 20px 14px 20px; margin-bottom: 12px;
            box-shadow: 0 2px 12px rgba(0,0,0,0.06);
        }
        .st-cumul-label { font-size: 14px; font-weight: 700; color: var(--ios-text); margin-bottom: 6px; }
        .st-cumul-value {
            display: -webkit-flex; display: flex;
            -webkit-align-items: flex-end; align-items: flex-end;
        }
        .st-cumul-num { font-size: 38px; font-weight: 700; color: #27ae60; letter-spacing: -1px; line-height: 1; }
        .st-cumul-unit { font-size: 15px; font-weight: 600; color: #27ae60; margin-left: 3px; margin-bottom: 4px; }
        .st-cumul-sub { font-size: 11px; color: var(--ios-subtext); margin-top: 4px; }

        /* ===== v2.9.0 每日听力目标（v2.9.2：周/月目标统一为"每天至少 N 分钟"口径）===== */
        .st-goal-card {
            background: var(--ios-card); border-radius: 16px;
            padding: 14px 16px 12px 16px; margin-bottom: 12px;
            box-shadow: 0 2px 12px rgba(0,0,0,0.06);
        }
        .st-goal-head {
            display: -webkit-flex; display: flex;
            -webkit-align-items: center; align-items: center;
            -webkit-justify-content: space-between; justify-content: space-between;
            margin-bottom: 10px;
        }
        .st-goal-title { font-size: 14px; font-weight: 700; color: var(--ios-text); }
        .st-goal-ctrl {
            display: -webkit-flex; display: flex;
            -webkit-align-items: center; align-items: center;
        }
        .st-goal-btn {
            width: 30px; height: 30px; border-radius: 15px; border: none; padding: 0;
            background: rgba(0,122,255,0.12); color: var(--ios-blue);
            font-size: 19px; font-weight: 700; line-height: 1; cursor: pointer;
            display: -webkit-flex; display: flex;
            -webkit-align-items: center; align-items: center;
            -webkit-justify-content: center; justify-content: center;
            -webkit-tap-highlight-color: transparent;
        }
        .st-goal-btn:active { opacity: 0.5; }
        .st-goal-val { font-size: 14px; font-weight: 700; color: var(--ios-text); min-width: 92px; text-align: center; }   /* v2.9.2：62→92px，容得下"每天 480 分钟" */
        .st-goal-bar { height: 10px; border-radius: 5px; overflow: hidden; background: rgba(120,120,128,0.15); }
        .st-goal-fill {
            height: 100%; border-radius: 5px; background: var(--ios-blue);
            -webkit-transition: width 0.4s ease; transition: width 0.4s ease;
        }
        .st-goal-fill.done { background: #34c759; }
        .st-goal-status { font-size: 13px; color: var(--ios-subtext); margin-top: 8px; }
        /* v2.9.1：目标周期切换标签（今日/本周/本月） */
        .st-goal-tabs {
            display: -webkit-flex; display: flex;
            background: rgba(120,120,128,0.12); border-radius: 9px; padding: 2px;
        }
        .st-goal-tab {
            border: none; background: transparent; border-radius: 7px;
            padding: 5px 12px; font-size: 12px; font-weight: 600;
            color: var(--ios-subtext); cursor: pointer;
        }
        .st-goal-tab.active { background: var(--ios-card); color: var(--ios-blue); box-shadow: 0 1px 4px rgba(0,0,0,0.12); }
        .st-goal-hint { font-size: 11px; color: var(--ios-subtext); margin-top: 6px; }

        .st-week-card {
            background: var(--ios-card); border-radius: 16px;
            padding: 14px 16px 16px 16px; margin-bottom: 12px;
            box-shadow: 0 2px 12px rgba(0,0,0,0.06);
        }
        .st-week-nav {
            display: -webkit-flex; display: flex;
            -webkit-align-items: center; align-items: center;
            -webkit-justify-content: space-between; justify-content: space-between;
            margin-bottom: 14px;
        }
        .st-week-arrow {
            background: none; border: none; cursor: pointer;
            color: var(--ios-blue); font-size: 20px; font-weight: 700;
            padding: 4px 10px; -webkit-tap-highlight-color: transparent;
        }
        .st-week-arrow:disabled { color: #ccc; }
        .st-week-label { font-size: 15px; font-weight: 700; color: var(--ios-text); }
        .st-week-range { font-size: 13px; color: var(--ios-subtext); text-align: center; }

        .st-bar-meta {
            display: -webkit-flex; display: flex;
            -webkit-justify-content: space-between; justify-content: space-between;
            -webkit-align-items: center; align-items: center;
            margin-bottom: 4px;
        }
        .st-bar-meta-l { font-size: 12px; color: var(--ios-subtext); font-weight: 600; }
        .st-bar-meta-r { font-size: 12px; color: var(--ios-subtext); }

        #stBarCanvas { display: block; width: 100%; touch-action: pan-y; }   /* v2.9.5：纵向滑动留给页面滚动，只在图表上轻点才选柱 */

        .st-week-totals {
            display: -webkit-flex; display: flex;
            border-top: 0.5px solid var(--ios-sep); margin-top: 14px; padding-top: 12px;
        }
        .st-week-total-cell {
            -webkit-flex: 1; flex: 1; text-align: center;
        }
        .st-week-total-cell:first-child {
            border-right: 0.5px solid var(--ios-sep);
        }
        .st-week-total-label { font-size: 12px; color: var(--ios-subtext); font-weight: 600; margin-bottom: 4px; }
        .st-week-total-value { font-size: 18px; font-weight: 700; color: var(--ios-blue); }
        .st-week-compare { font-size: 13px; font-weight: 600; }
        .st-compare-up   { color: #27ae60; }
        .st-compare-down { color: var(--ios-red); }
        .st-compare-same { color: var(--ios-subtext); }

        .st-share-btn {
            display: -webkit-flex; display: flex;
            -webkit-align-items: center; align-items: center;
            gap: 4px;
            background: none; border: none;
            color: var(--ios-blue); font-size: 15px;
            padding: 4px 0; cursor: pointer;
            -webkit-tap-highlight-color: transparent;
        }
        .st-backup-btn {
            display: -webkit-flex; display: flex;
            -webkit-align-items: center; align-items: center;
            gap: 4px;
            background: none; border: none;
            color: var(--ios-blue); font-size: 15px;
            padding: 4px 0; cursor: pointer;
            -webkit-tap-highlight-color: transparent;
        }

        .share-picker-overlay {
            position: fixed; inset: 0;
            background: rgba(0,0,0,0.35);
            z-index: 3000; opacity: 0;
            transition: opacity .25s;
            pointer-events: none;
        }
        .share-picker-overlay.open { opacity: 1; pointer-events: auto; }
        .share-picker-sheet {
            position: fixed; left: 0; right: 0; bottom: 0;
            background: var(--ios-bg);
            border-radius: 20px 20px 0 0;
            padding: 0 0 calc(var(--safe-bottom) + 8px) 0;
            z-index: 3001;
            transform: translateY(100%);
            transition: transform .28s cubic-bezier(.4,0,.2,1);
            max-height: 80vh; overflow-y: auto;
        }
        .share-picker-sheet.open { transform: translateY(0); }
        .sp-handle {
            width: 36px; height: 4px; border-radius: 2px;
            background: #ccc; margin: 10px auto 0;
        }
        .sp-title {
            text-align: center; font-size: 13px; color: var(--ios-subtext);
            padding: 10px 16px 4px;
        }
        .sp-row {
            display: -webkit-flex; display: flex;
            -webkit-align-items: center; align-items: center;
            padding: 16px 20px;
            font-size: 17px; color: var(--ios-text);
            border-bottom: 1px solid var(--ios-divider);
            cursor: pointer; -webkit-tap-highlight-color: transparent;
            gap: 14px;
        }
        .sp-row:last-of-type { border-bottom: none; }
        .sp-row:active { background: var(--ios-divider); }
        .sp-row-icon { font-size: 22px; width: 28px; text-align: center; }
        .sp-row-sub { font-size: 13px; color: var(--ios-subtext); margin-top: 2px; }
        .sp-cancel {
            margin: 8px 16px 4px;
            background: var(--ios-card);
            border-radius: 14px;
            padding: 16px;
            text-align: center;
            font-size: 17px; font-weight: 600;
            color: var(--ios-blue);
            cursor: pointer; -webkit-tap-highlight-color: transparent;
        }
        .sp-cancel:active { opacity: 0.6; }

        .sp-week-extra {
            display: none;
            padding: 12px 20px 4px;
            border-top: 1px solid var(--ios-divider);
            background: var(--ios-bg);
        }
        .sp-week-extra.open { display: block; }
        .sp-week-extra-title {
            font-size: 13px; color: var(--ios-subtext); margin-bottom: 10px;
        }
        .sp-coin-row {
            display: -webkit-flex; display: flex;
            -webkit-align-items: center; align-items: center;
            gap: 8px; margin-bottom: 12px;
        }
        .sp-coin-row label { font-size: 14px; color: var(--ios-subtext); white-space: nowrap; }
        .sp-coin-input {
            -webkit-flex: 1; flex: 1;
            padding: 8px 12px;
            border: 1.5px solid var(--ios-divider);
            border-radius: 10px;
            font-size: 15px;
            background: var(--ios-card);
            color: var(--ios-text);
            outline: none;
            width: 80px;
        }
        .sp-coin-hint { font-size: 12px; color: #bbb; margin-top: -6px; margin-bottom: 10px; }

        .sp-range-area {
            padding: 12px 20px 8px;
            display: none;
        }
        .sp-range-area.open { display: block; }
        .sp-range-row {
            display: -webkit-flex; display: flex;
            -webkit-align-items: center; align-items: center;
            gap: 10px; margin-bottom: 10px;
        }
        .sp-range-row label { font-size: 14px; color: var(--ios-subtext); width: 40px; }
        .sp-range-row input[type=date] {
            -webkit-flex: 1; flex: 1;
            padding: 8px 12px;
            border: 1.5px solid var(--ios-divider);
            border-radius: 10px;
            font-size: 15px;
            background: var(--ios-card);
            color: var(--ios-text);
            outline: none;
        }
        .sp-range-confirm {
            width: 100%;
            padding: 13px;
            border-radius: 12px;
            background: var(--ios-blue);
            color: #fff;
            font-size: 16px; font-weight: 600;
            border: none; cursor: pointer;
            margin-top: 4px;
            -webkit-tap-highlight-color: transparent;
        }

        .backup-sheet-overlay {
            position: fixed; inset: 0;
            background: rgba(0,0,0,0.35);
            z-index: 3000; opacity: 0;
            transition: opacity .25s; pointer-events: none;
        }
        .backup-sheet-overlay.open { opacity: 1; pointer-events: auto; }
        .backup-sheet {
            position: fixed; left: 0; right: 0; bottom: 0;
            background: var(--ios-bg);
            border-radius: 20px 20px 0 0;
            padding: 0 0 calc(var(--safe-bottom) + 8px) 0;
            z-index: 3001;
            transform: translateY(100%);
            transition: transform .28s cubic-bezier(.4,0,.2,1);
            max-height: 80vh; overflow-y: auto;
        }
        .backup-sheet.open { transform: translateY(0); }
        .bs-handle {
            width: 36px; height: 4px; border-radius: 2px;
            background: #ccc; margin: 10px auto 0;
        }
        .bs-title {
            text-align: center; font-size: 17px; font-weight: 600;
            color: var(--ios-text); padding: 14px 16px 4px;
        }
        .bs-sub {
            text-align: center; font-size: 13px; color: var(--ios-subtext);
            padding: 0 24px 12px;
        }
        .bs-row {
            display: -webkit-flex; display: flex;
            -webkit-align-items: center; align-items: center;
            padding: 18px 24px;
            font-size: 17px; color: var(--ios-text);
            border-bottom: 1px solid var(--ios-divider);
            cursor: pointer; -webkit-tap-highlight-color: transparent;
            gap: 16px;
        }
        .bs-row:active { background: var(--ios-divider); }
        .bs-row-icon { font-size: 24px; width: 32px; text-align: center; }
        .bs-row-sub { font-size: 13px; color: var(--ios-subtext); margin-top: 2px; }
        .bs-row-warn { color: #FF3B30; }
        .bs-cancel {
            margin: 8px 16px 4px;
            background: var(--ios-card);
            border-radius: 14px; padding: 16px;
            text-align: center;
            font-size: 17px; font-weight: 600;
            color: var(--ios-blue);
            cursor: pointer; -webkit-tap-highlight-color: transparent;
        }
        .bs-cancel:active { opacity: 0.6; }
        .bs-info {
            margin: 0 16px 8px;
            background: var(--ios-card);
            border-radius: 12px; padding: 14px 16px;
            font-size: 13px; color: var(--ios-subtext); line-height: 1.6;
        }
        .bs-import-preview {
            margin: 0 16px 8px;
            background: var(--ios-card);
            border-radius: 12px; padding: 14px 16px;
            font-size: 13px; color: var(--ios-subtext); line-height: 1.6;
            display: none;
        }
        .bs-import-preview.show { display: block; }
        .bs-import-preview b { color: var(--ios-blue); }

        .bs-range-section {
            padding: 12px 24px;
            border-top: 1px solid var(--ios-divider);
            background: var(--ios-bg);
        }
        .bs-range-title {
            font-size: 13px; font-weight: 600; color: var(--ios-text); margin-bottom: 12px;
        }
        .bs-range-row {
            display: -webkit-flex; display: flex;
            -webkit-align-items: center; align-items: center;
            gap: 10px; margin-bottom: 10px;
        }
        .bs-range-row label { font-size: 14px; color: var(--ios-subtext); width: 50px; }
        .bs-range-row input[type=date] {
            -webkit-flex: 1; flex: 1;
            padding: 8px 12px;
            border: 1.5px solid var(--ios-divider);
            border-radius: 10px;
            font-size: 15px;
            background: var(--ios-card);
            color: var(--ios-text);
            outline: none;
        }
        .bs-range-btn {
            width: 100%;
            padding: 13px;
            border-radius: 12px;
            background: var(--ios-blue);
            color: #fff;
            font-size: 16px; font-weight: 600;
            border: none; cursor: pointer;
            margin-top: 4px;
            -webkit-tap-highlight-color: transparent;
        }
        #peFileListSection {
            max-height: 280px;
            overflow-y: auto;
            padding: 0 24px;
        }
        #peFileList > div {
            display: -webkit-flex;
            display: flex;
            -webkit-align-items: center;
            align-items: center;
            padding: 12px 0;
            border-bottom: 0.5px solid var(--ios-sep);
        }
        #peFileList input[type=checkbox] {
            width: 18px;
            height: 18px;
            margin-right: 12px;
            cursor: pointer;
        }
        #peFileList label {
            -webkit-flex: 1;
            flex: 1;
            cursor: pointer;
        }

        .st-files-card {
            background: var(--ios-card); border-radius: 16px;
            overflow: hidden; margin-bottom: 12px;
            box-shadow: 0 2px 12px rgba(0,0,0,0.06);
        }
        .st-files-header {
            display: -webkit-flex; display: flex;
            -webkit-justify-content: space-between; justify-content: space-between;
            -webkit-align-items: center; align-items: center;
            padding: 14px 16px 10px 16px;
            border-bottom: 0.5px solid var(--ios-sep);
        }
        .st-files-title {
            display: -webkit-flex; display: flex;
            -webkit-align-items: center; align-items: center;
            font-size: 15px; font-weight: 700; color: var(--ios-text);
        }
        .st-files-date { font-size: 13px; color: var(--ios-subtext); }
        .st-file-row {
            display: -webkit-flex; display: flex;
            -webkit-align-items: center; align-items: center;
            padding: 12px 16px;
            border-bottom: 0.5px solid var(--ios-sep);
        }
        .st-file-row:last-child { border-bottom: none; }
        .st-file-icon {
            width: 42px; height: 42px; border-radius: 10px;
            background: -webkit-linear-gradient(135deg, #f5a623, #f0932b);
            background: linear-gradient(135deg, #f5a623, #f0932b);
            display: -webkit-flex; display: flex;
            -webkit-align-items: center; align-items: center;
            -webkit-justify-content: center; justify-content: center;
            font-size: 20px; margin-right: 12px;
            -webkit-flex-shrink: 0; flex-shrink: 0;
        }
        .st-file-info { -webkit-flex: 1; flex: 1; overflow: hidden; }
        .st-file-name {
            font-size: 15px; font-weight: 600; color: var(--ios-text);
            overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        }
        .st-file-dur { font-size: 12px; color: var(--ios-subtext); margin-top: 2px; }
        .st-empty-files {
            text-align: center; padding: 28px 20px;
            color: var(--ios-subtext); font-size: 14px;
        }

        .ctx-menu-overlay {
            position: fixed; inset: 0;
            background: rgba(0,0,0,0.3);
            z-index: 4000; opacity: 0;
            transition: opacity .2s;
            pointer-events: none;
        }
        .ctx-menu-overlay.open { opacity: 1; pointer-events: auto; }
        .ctx-menu {
            position: fixed;
            background: var(--ios-card);
            border-radius: 16px;
            overflow: hidden;
            min-width: 200px;
            z-index: 4001;
            box-shadow: 0 8px 32px rgba(0,0,0,0.22);
            transform: scale(0.85); opacity: 0;
            transition: transform .18s cubic-bezier(.34,1.56,.64,1), opacity .15s ease;
            pointer-events: none;
        }
        .ctx-menu.open { transform: scale(1); opacity: 1; pointer-events: auto; }
        .ctx-menu-title {
            font-size: 13px; color: var(--ios-subtext);
            text-align: center; padding: 12px 16px 6px;
            max-width: 220px; overflow: hidden;
            text-overflow: ellipsis; white-space: nowrap;
        }
        .ctx-menu-item {
            display: flex; align-items: center; gap: 12px;
            padding: 14px 18px;
            font-size: 16px; color: var(--ios-text);
            border-top: 0.5px solid var(--ios-sep);
            cursor: pointer; -webkit-tap-highlight-color: transparent;
        }
        .ctx-menu-item:active { background: var(--ios-gray-btn); }
        .ctx-menu-item.danger { color: var(--ios-red); }

        .cs-sheet-overlay {
            position: fixed; inset: 0; background: rgba(0,0,0,0.35);
            z-index: 3000; opacity: 0; transition: opacity .25s; pointer-events: none;
        }
        .cs-sheet-overlay.open { opacity: 1; pointer-events: auto; }
        .cs-sheet {
            position: fixed; left: 0; right: 0; bottom: 0;
            background: var(--ios-bg); border-radius: 20px 20px 0 0;
            padding: 0 0 calc(var(--safe-bottom) + 8px) 0;
            z-index: 3001;
            transform: translateY(100%);
            transition: transform .28s cubic-bezier(.4,0,.2,1);
            max-height: 85vh; display: flex; flex-direction: column;
        }
        .cs-sheet.open { transform: translateY(0); }
        .cs-handle { width: 36px; height: 4px; border-radius: 2px; background: #ccc; margin: 10px auto 0; flex-shrink: 0; }
        .cs-title  { text-align: center; font-size: 17px; font-weight: 700; color: var(--ios-text); padding: 12px 16px 2px; flex-shrink: 0; }
        .cs-sub    { text-align: center; font-size: 13px; color: var(--ios-subtext); padding: 0 16px 8px; flex-shrink: 0; }
        .cs-toolbar {
            display: flex; align-items: center; justify-content: space-between;
            padding: 6px 16px 8px; flex-shrink: 0;
            border-bottom: 0.5px solid var(--ios-sep);
        }
        .cs-select-all {
            font-size: 14px; font-weight: 600; color: var(--ios-blue);
            background: none; border: none; cursor: pointer; padding: 4px 0;
            -webkit-tap-highlight-color: transparent;
        }
        .cs-count { font-size: 13px; color: var(--ios-subtext); }
        .cs-list   { overflow-y: auto; -webkit-overflow-scrolling: touch; flex: 1; }
        .cs-item   {
            display: flex; align-items: center; gap: 12px;
            padding: 13px 16px; border-bottom: 0.5px solid var(--ios-sep);
            cursor: pointer; -webkit-tap-highlight-color: transparent;
        }
        .cs-item:last-child { border-bottom: none; }
        .cs-item input[type=checkbox] { width: 20px; height: 20px; flex-shrink: 0; accent-color: var(--ios-blue); cursor: pointer; }
        .cs-item-info { flex: 1; overflow: hidden; }
        .cs-item-name { font-size: 15px; color: var(--ios-text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .cs-item-sub  { font-size: 12px; color: var(--ios-subtext); margin-top: 2px; }
        .cs-item.cached .cs-item-name { color: #34c759; }
        .cs-actions { padding: 12px 16px; display: flex; gap: 10px; flex-shrink: 0; border-top: 0.5px solid var(--ios-sep); }
        .cs-btn-confirm { flex: 1; padding: 13px; border-radius: 12px; border: none; background: var(--ios-blue); color: #fff; font-size: 16px; font-weight: 600; cursor: pointer; -webkit-tap-highlight-color: transparent; }
        .cs-btn-cancel  { flex: 1; padding: 13px; border-radius: 12px; border: none; background: var(--ios-card); color: var(--ios-blue); font-size: 16px; font-weight: 600; cursor: pointer; -webkit-tap-highlight-color: transparent; }

        .dl-progress-wrap {
            margin: 0 16px 8px 16px;
            background: var(--ios-card); border-radius: 12px;
            padding: 12px 16px; box-shadow: 0 2px 8px rgba(0,0,0,0.06);
        }
        .dl-progress-header {
            display: flex; justify-content: space-between; align-items: center;
            margin-bottom: 8px;
        }
        .dl-progress-label { font-size: 13px; font-weight: 600; color: var(--ios-text); }
        .dl-progress-count { font-size: 13px; color: var(--ios-subtext); }
        .dl-progress-bar-bg {
            height: 6px; background: var(--ios-gray-btn); border-radius: 3px; overflow: hidden;
        }
        .dl-progress-bar-fill {
            height: 100%; background: var(--ios-blue); border-radius: 3px;
            width: 0%; transition: width 0.3s ease;
        }

        .cache-badge.retry {
            background: rgba(255,59,48,0.12); color: var(--ios-red);
            cursor: pointer; text-decoration: underline;
        }

        .cm-item.playable { cursor: pointer; }
        .cm-item.playable:active { background: var(--ios-gray-btn); }
        .cm-play-icon { font-size: 18px; flex-shrink: 0; opacity: 0.5; }

        .cache-badge {
            font-size: 11px; padding: 2px 7px; border-radius: 10px;
            margin-left: 6px; font-weight: 600; flex-shrink: 0;
        }
        .cache-badge.cached  { background: rgba(52,199,89,0.15);  color: #34c759; }
        .cache-badge.caching { background: rgba(0,122,255,0.12);  color: var(--ios-blue); }
        .cache-badge.error   { background: rgba(255,59,48,0.12);  color: var(--ios-red); }

        .cm-sheet-overlay {
            position: fixed; inset: 0; background: rgba(0,0,0,0.35);
            z-index: 3000; opacity: 0; transition: opacity .25s; pointer-events: none;
        }
        .cm-sheet-overlay.open { opacity: 1; pointer-events: auto; }
        .cm-sheet {
            position: fixed; left: 0; right: 0; bottom: 0;
            background: var(--ios-bg); border-radius: 20px 20px 0 0;
            padding: 0 0 calc(var(--safe-bottom) + 8px) 0;
            z-index: 3001;
            transform: translateY(100%);
            transition: transform .28s cubic-bezier(.4,0,.2,1);
            max-height: 80vh; display: flex; flex-direction: column;
        }
        .cm-sheet.open { transform: translateY(0); }
        .cm-handle { width: 36px; height: 4px; border-radius: 2px; background: #ccc; margin: 10px auto 0; flex-shrink: 0; }
        .cm-title  { text-align: center; font-size: 17px; font-weight: 700; color: var(--ios-text); padding: 14px 16px 4px; flex-shrink: 0; }
        .cm-summary { text-align: center; font-size: 13px; color: var(--ios-subtext); padding: 0 24px 10px; flex-shrink: 0; }
        /* v2.9.0：离线空间"显示所有文件"切换（字幕默认隐藏，防遗漏可手动清理） */
        .cm-showall-btn {
            display: block; margin: 0 auto 10px; padding: 6px 14px;
            background: rgba(0,122,255,0.1); color: var(--ios-blue);
            border: none; border-radius: 14px; font-size: 12px; font-weight: 600;
            cursor: pointer; flex-shrink: 0;
            -webkit-tap-highlight-color: transparent;
        }
        .cm-list   { overflow-y: auto; -webkit-overflow-scrolling: touch; flex: 1; padding: 0 16px; }
        .cm-item   {
            display: flex; align-items: center; gap: 12px;
            padding: 14px 4px; border-bottom: 0.5px solid var(--ios-sep);
        }
        .cm-item:last-child { border-bottom: none; }
        .cm-item-info { flex: 1; overflow: hidden; }
        .cm-item-name { font-size: 15px; font-weight: 600; color: var(--ios-text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .cm-item-size { font-size: 12px; color: var(--ios-subtext); margin-top: 2px; }
        .cm-del-btn {
            background: rgba(255,59,48,0.1); color: var(--ios-red);
            border: none; border-radius: 8px; padding: 6px 12px;
            font-size: 13px; font-weight: 600; cursor: pointer; flex-shrink: 0;
            -webkit-tap-highlight-color: transparent;
        }
        .cm-actions { padding: 12px 16px; display: flex; gap: 10px; flex-shrink: 0; }
        .cm-btn {
            flex: 1; padding: 13px; border-radius: 12px; border: none;
            font-size: 15px; font-weight: 600; cursor: pointer;
            -webkit-tap-highlight-color: transparent;
        }
        .cm-btn-danger  { background: var(--ios-red);  color: #fff; }
        .cm-btn-cancel  { background: var(--ios-card); color: var(--ios-blue); }
        .cm-empty { text-align: center; padding: 40px 20px; color: var(--ios-subtext); font-size: 14px; }
        .st-notice {
            font-size: 11px; color: var(--ios-subtext); text-align: center;
            padding: 0 8px 4px 8px; line-height: 1.6;
        }
        .st-del-btn {
            background: none; border: none; font-size: 18px; color: var(--ios-subtext);
            padding: 8px 0 8px 12px; cursor: pointer; -webkit-tap-highlight-color: transparent;
            display: -webkit-flex; display: flex; -webkit-align-items: center; align-items: center;
        }
        .st-del-btn:active { opacity: 0.5; }

        /* ===== v2.5.0：A-B 区间可视化 / 难点书签 / 学习状态 ===== */
        .ab-range-band {
            position: absolute; top: 0; bottom: 0; display: none;
            background: rgba(255, 149, 0, 0.38);
        }
        .bookmark-dot {
            position: absolute; top: 5px; width: 3px; height: 9px; margin-left: -1px;
            background: var(--ios-red); border-radius: 1.5px;
            pointer-events: none; z-index: 2;
        }
        .ls-done { color: #34c759; font-weight: 600; }
    </style>
</head>
<body class="player-compact">

<audio id="audioPlayer" preload="metadata" playsinline webkit-playsinline x5-playsinline></audio>
<video id="noSleepVideo" loop muted playsinline src="data:video/mp4;base64,AAAAHGZ0eXBpc29tAAACAGlzb21pc28yYXZjMQAAAAhmcmVlAAAAG21kYXQAAAGzABAHAAABthAwwgRUwu11AAIAAAFVbW9vdgAAAGxtdmhkAAAAAMw11LPMNdSzAAACWAAAAKAAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAANh0cmFrAAAAXHRraGQAAAADzDXUs8w11LMAAAABAAAAAAAoAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAQAAAAAEAAAABAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAACgAAAAAAABAAAAAAHcbWRpYQAAACBtZGhkAAAAAMw11LPMNdSzAAACWAAAAKBBVxAAAAAAAC1oZGxyAAAAAAAAAAB2aWRlAAAAAAAAAAAAAAAAVmlkZW9IYW5kbGVyAAAAAVBtaW5mAAAAFHZtaGQAAAABAAAAAAAAAAAAAAAkZGluZgAAABxkcmVmAAAAAAAAAAEAAAAMdXJsIAAAAAEAAADsc3RibAAAALhzdHNkAAAAAAAAAAEAAACoYXZjMQAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAABAAABAEgAAABIAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoAP//AAAAQmF2Y0MAAgwL//tYn/4CAwz+/v7+///+gP20P/11AABaOAAACtAAAeEAAQAAAAMAAgAAAwQAAAIAC7x+OQAEAEQAEQAAAQABAAABvWcAAAAQc3R0cwAAAAAAAAABAAAAAQAAAKAAAAAUc3RzcwAAAAAAAAABAAAAAQAAABxzdHNjAAAAAAAAAAEAAAABAAAAAQAAAAEAAAAUc3RzcwAAAAAAAAABAAAAAQAAABxzdHNjAAAAAAAAAAEAAAABAAAAAQAAAAEAAAAUc3RzejAAAAAAAAAAAAAAAQAAABIAAAAUc3RjbwAAAAAAAAABAAAAMAAAAGB1ZHRhAAAAWG1ldGEAAAAAAAAAIWhkbHIAAAAAAAAAAG1kaXJhcHBsAAAAAAAAAAAAAAAAK2lsc3QAAAAjqXRvbwAAABtkYXRhAAAAAQAAAABMYXZmNTkuMjcuMTAw"></video>

<div id="toast"></div>

<div class="modal-overlay" id="playlistModal" onclick="if(event.target===this)closePlaylistModal()">
    <div class="playlist-modal">
        <div style="font-size:18px;font-weight:700;text-align:center;margin-bottom:15px;">添加到收藏夹</div>
        <div id="playlistOptions" style="overflow-y:auto;max-height:45vh;"></div>
        <div style="padding:16px 25px;border-top:0.5px solid var(--ios-sep);color:var(--ios-blue);font-weight:600;font-size:17px;cursor:pointer;" onclick="createNewPlaylistFromModal()">➕ 新建收藏夹</div>
        <div style="padding:16px 25px;text-align:center;color:var(--ios-red);font-weight:600;cursor:pointer;" onclick="closePlaylistModal()">取消</div>
    </div>
</div>

<div class="stats-sheet" id="statsSheet">
    <div class="st-hdr">
        <button class="st-back" onclick="closeStats()" aria-label="关闭统计">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="pointer-events:none"><path d="M15 18l-6-6 6-6"/></svg>
            返回
        </button>
        <div class="st-hdr-title">学习状况</div>
        <button class="st-backup-btn" onclick="openBackupSheet()" aria-label="备份与恢复">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="pointer-events:none"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            备份
        </button>
        <button class="st-share-btn" onclick="openSharePicker()" aria-label="分享统计报告">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="pointer-events:none"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>
            分享
        </button>
    </div>
    <div class="st-body" id="stBody"></div>
</div>

<div class="sheet-overlay" id="speedOverlay" onclick="closeSpeedSheet()"></div>
<div class="speed-sheet" id="speedSheet">
    <div class="speed-sheet-header">
        <div class="speed-sheet-title">播放速度</div>
        <button class="speed-done-btn" onclick="closeSpeedSheet()" aria-label="关闭速度选择">完成</button>
    </div>
    <div class="speed-live-badge" id="speedLiveBadge">1.0x</div>
    <div class="speed-wheel-wrap">
        <div class="speed-wheel-mask top"></div>
        <div class="speed-wheel-mask bottom"></div>
        <div class="speed-wheel-selector"></div>
        <div class="speed-wheel-scroll" id="speedWheelScroll"></div>
    </div>
</div>

<div class="header">
    <div class="path-nav">
        <button class="back-btn" onclick="goBack()" aria-label="返回上级目录">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="pointer-events:none"><path d="M15 18l-6-6 6-6"/></svg>
            返回
        </button>
        <div class="current-folder" id="currentFolder">/</div>
        <button class="header-stats-btn" onclick="openStats()" aria-label="听力统计">📊</button>
    </div>
    <div class="search-bar">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8e8e93" stroke-width="2" style="-webkit-flex-shrink:0;flex-shrink:0;"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
        <input type="text" class="search-input" id="searchInput" placeholder="搜索" oninput="onSearchInput()">
    </div>
</div>

<div class="content" id="scrollContent">
    <div class="list-group" id="fileList"></div>
</div>

<div class="player-bar" id="playerBar">
    <div class="sub-bar" id="subBar">
        <div class="sub-bar-inner" onclick="_openSubPanel()">
            <span class="sub-bar-text sub-dim" id="subBarText">字幕</span>
            <span class="sub-bar-badge" id="subBarBadge" style="display:none">循环×2</span>
        </div>
    </div>
    <div class="slider-container">
        <div class="slider-wrapper">
            <div class="slider-track-bg"><div class="ab-range-band" id="abRangeBand"></div><div class="slider-track-fill" id="sliderFill"></div></div>
            <input type="range" class="ios-slider" id="progressSlider" value="0" min="0" max="100" step="0.1">
        </div>
    </div>

    <div class="track-display">
        <div class="track-name"><span class="marquee-inner" id="trackNameInner">未播放</span></div>
        <div class="track-time" id="trackTime">--:-- / --:--</div>
        <div class="audio-info" id="audioInfo"></div>
    </div>

    <div class="pf pf-learning">
        <div class="learning-controls">
            <button class="learn-btn" id="seekBackBtn" onclick="seekRelative(-_seekStep)" aria-label="快退（长按切换步长）">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="pointer-events:none"><path d="M9 14l-4-4 4-4"/><path d="M5 10h11a4 4 0 1 1 0 8h-1"/></svg>
                <span id="seekBackLabel">15s</span>
            </button>
            <button class="learn-btn" id="abBtn" onclick="handleABRepeat()" aria-label="A-B重复（长按切换跟读停顿）">
                <svg viewBox="0 0 24 24" fill="currentColor" style="pointer-events:none"><path d="M7 7h10v2H7zM7 11h10v2H7zM7 15h10v2H7z"/></svg>
                <span id="abText">A-B重复</span>
            </button>
            <button class="learn-btn" id="bmBtn" onclick="addBookmarkAtCurrent()" aria-label="书签当前时间（长按管理书签）">
                <svg viewBox="0 0 24 24" fill="currentColor" style="pointer-events:none"><path d="M17 3H7a2 2 0 0 0-2 2v16l7-3 7 3V5a2 2 0 0 0-2-2z"/></svg>
                <span>书签</span>
            </button>
            <button class="learn-btn" id="seekFwdBtn" onclick="seekRelative(_seekStep)" aria-label="快进（长按切换步长）">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="pointer-events:none"><path d="M15 14l4-4-4-4"/><path d="M19 10H8a4 4 0 1 0 0 8h1"/></svg>
                <span id="seekFwdLabel">15s</span>
            </button>
        </div>
    </div>

    <div class="basic-controls" id="basicControls">
        <button class="cycle-wrap" id="cycleBtn" onclick="cyclPlayMode()" data-mode="list" aria-label="切换循环模式">
            <svg id="cycleIconList" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/>
            </svg>
            <svg id="cycleIconSingle" viewBox="0 0 24 24" fill="currentColor" style="display:none">
                <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/>
            </svg>
            <svg id="cycleIconShuffle" viewBox="0 0 24 24" fill="currentColor" style="display:none">
                <path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/>
            </svg>
            <div class="cycle-badge" id="cycleBadge">1</div>
        </button>
        <button class="icon-btn side-btn" onclick="playPrev()" aria-label="上一首">
            <svg viewBox="0 0 24 24" fill="currentColor" style="pointer-events:none"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg>
        </button>
        <button class="icon-btn play-btn" onclick="togglePlay()" aria-label="播放/暂停">
            <svg id="iconPlay" viewBox="0 0 24 24" fill="currentColor" style="pointer-events:none"><path d="M8 5v14l11-7z"/></svg>
            <svg id="iconPause" viewBox="0 0 24 24" fill="currentColor" style="display:none;pointer-events:none"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
        </button>
        <button class="icon-btn side-btn" onclick="playNext()" aria-label="下一首">
            <svg viewBox="0 0 24 24" fill="currentColor" style="pointer-events:none"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
        </button>
        <button class="fav-btn" id="mainFavBtn" onclick="openPlaylistModal()" aria-label="收藏">🤍</button>
    </div>

    <div class="pf pf-features">
        <div class="feature-grid">
            <button class="pill-btn" id="speedBtn" onclick="openSpeedSheet()" aria-label="播放速度">
                <span>⚡️</span><span id="speedLabel">1.0x</span>
            </button>
            <button class="pill-btn" id="wakeLockBtn" onclick="toggleWakeLock()" aria-label="屏幕常亮">
                <span>💡</span><span id="wakeLockLabel">常亮关</span>
            </button>
            <button class="pill-btn" id="timerBtn" onclick="setTimer()" aria-label="定时停止（长按：播完即停）">
                <span>🌙</span><span id="timerLabel">定时</span>
            </button>
            <button class="pill-btn" onclick="fetchDirectory('virtual:folders')" aria-label="我的收藏">
                <span>📂</span><span>收藏</span>
            </button>
            <button class="pill-btn" id="subToggleBtn" onclick="toggleSubBarUI()" aria-label="字幕开关">
                <span>💬</span><span id="subToggleLabel">字幕</span>
            </button>
            <button class="pill-btn" id="cacheManagerBtn" onclick="openCacheManager()" aria-label="离线空间管理">
                <span>💾</span><span>空间</span>
            </button>
        </div>
        <div class="version-tag">Build v2.9.16</div>
    </div>
</div>

<div class="share-picker-overlay" id="sharePickerOverlay" onclick="closeSharePicker()"></div>
<div class="share-picker-sheet" id="sharePickerSheet">
    <div class="sp-handle"></div>
    <div class="sp-title">选择分享范围</div>
    <div class="sp-row" onclick="doShareDay()">
        <span class="sp-row-icon">📅</span>
        <div><div>当日分享</div><div class="sp-row-sub" id="spDayLabel">今天</div></div>
    </div>
    <div class="sp-row" onclick="toggleWeekExtra()">
        <span class="sp-row-icon">📊</span>
        <div><div>本周分享</div><div class="sp-row-sub" id="spWeekLabel">本周</div></div>
        <span style="margin-left:auto;font-size:13px;color:#ccc" id="spWeekArrow">▶</span>
    </div>
    <div class="sp-week-extra" id="spWeekExtra">
        <div class="sp-week-extra-title">填写额外信息（选填）</div>
        <div class="sp-coin-row">
            <label>💰 累计金币</label>
            <input type="number" id="spCoinInput" class="sp-coin-input" placeholder="如：14" min="0" inputmode="numeric">
        </div>
        <div class="sp-coin-hint">不填则隐藏金币</div>
        <button class="sp-range-confirm" onclick="doShareWeek()">生成本周分享长图</button>
    </div>
    <div class="sp-row" onclick="toggleRangePicker()">
        <span class="sp-row-icon">🗓️</span>
        <div><div>自定义区间</div><div class="sp-row-sub">选择任意起止日期</div></div>
    </div>
    <div class="sp-range-area" id="spRangeArea">
        <div class="sp-range-row"><label>开始</label><input type="date" id="spRangeStart"></div>
        <div class="sp-range-row"><label>结束</label><input type="date" id="spRangeEnd"></div>
        <button class="sp-range-confirm" onclick="doShareRange()">生成分享长图</button>
    </div>
    <div class="sp-cancel" onclick="closeSharePicker()">取消</div>
</div>

<div class="sub-sheet" id="subSheet">
    <div class="st-hdr">
        <button class="st-back" onclick="closeSubSheet()" aria-label="关闭字幕">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="pointer-events:none"><path d="M15 18l-6-6 6-6"/></svg>
            返回
        </button>
        <div style="text-align:center">
            <div class="st-hdr-title">字幕</div>
            <div class="sub-track-title" id="subTrackTitle"></div>
        </div>
        <button class="st-back" onclick="cycleSubLoop()" aria-label="切换单句循环" style="font-size:15px" id="subLoopHdrBtn">单句循环</button>
    </div>
    <div class="sub-body" id="subBody"></div>
    <div class="sub-ctrl">
        <button class="sub-ctrl-seek" onclick="seekRelative(-_seekStep)" aria-label="快退"><span>⏪</span><span id="subSeekBackLabel">15s</span></button>
        <button class="sub-ctrl-play" id="subCtrlPlay" onclick="togglePlay()" aria-label="播放/暂停">▶</button>
        <button class="sub-ctrl-seek" onclick="seekRelative(_seekStep)" aria-label="快进"><span id="subSeekFwdLabel">15s</span><span>⏩</span></button>
        <div class="sub-ctrl-time" id="subCtrlTime">--:-- / --:--</div>
    </div>
    <div class="sub-foot">
        <button class="sub-foot-btn" id="subLoopFootBtn" onclick="cycleSubLoop()">🔁 循环：关</button>
        <button class="sub-foot-btn" id="subSwitchBtn" onclick="openSubSwitchSheet()" style="display:none">🔀 字幕</button>
        <button class="sub-foot-btn" id="subRefreshBtn" onclick="refreshCurrentSubtitle()">🔄 刷新</button>
        <button class="sub-foot-btn" onclick="toggleSubBarUI()">隐藏字幕条</button>
    </div>
</div>

<!-- 【v2.9.14】字幕选择器：当前曲目全部同名字幕点选切换 + 默认字幕类型设置（复用底部弹层样式） -->
<div class="backup-sheet-overlay" id="subSwitchOverlay" onclick="closeSubSwitchSheet()" style="z-index:4200"></div>
<div class="backup-sheet" id="subSwitchSheet" style="z-index:4201">
    <div class="bs-handle"></div>
    <div class="bs-title">切换字幕</div>
    <div class="bs-sub" id="subSwitchInfo">点选要在字幕条与面板显示的字幕</div>
    <div id="subSwitchList"></div>
    <div class="bs-title" style="font-size:15px;padding-bottom:6px">默认字幕类型</div>
    <div class="bs-sub" style="padding-bottom:6px">新曲目自动选用；曲目没有该类型时按同名原文优先</div>
    <div id="subDefaultList"></div>
    <div class="bs-cancel" onclick="closeSubSwitchSheet()">关闭</div>
</div>

<div class="backup-sheet-overlay" id="backupOverlay" onclick="closeBackupSheet()"></div>
<div class="backup-sheet" id="backupSheet">
    <div class="bs-handle"></div>
    <div class="bs-title">📦 数据备份与恢复</div>
    <div class="bs-sub">导出 JSON 文件可保存到本地，换设备可导入恢复</div>
    <div class="bs-row" onclick="doExportStats()">
        <span class="bs-row-icon">⬇️</span>
        <div><div>导出全部数据</div><div class="bs-row-sub" id="bsExportSub">下载完整 stats_backup.json</div></div>
    </div>
    <div class="bs-row" onclick="openPartialExport()">
        <span class="bs-row-icon">📋</span>
        <div><div>按日期/文件导出</div><div class="bs-row-sub">灵活选择特定日期和文件</div></div>
    </div>
    <div class="bs-row" onclick="doImportStats()">
        <span class="bs-row-icon">⬆️</span>
        <div><div>导入备份</div><div class="bs-row-sub bs-row-warn">将与现有数据合并（不覆盖记录）</div></div>
    </div>
    <div class="bs-import-preview" id="bsImportPreview"></div>
    <div class="bs-info" id="bsInfo">正在读取数据</div>
    <div class="bs-cancel" onclick="closeBackupSheet()">取消</div>
</div>

<div class="backup-sheet-overlay" id="partialExportOverlay" onclick="closePartialExport()"></div>
<div class="backup-sheet" id="partialExportSheet">
    <div class="bs-handle"></div>
    <div class="bs-title">按日期/文件导出</div>
    <div class="bs-sub">灵活选择特定日期和文件记录</div>
    <div class="bs-range-section">
        <div class="bs-range-title">📅 选择日期范围</div>
        <div class="bs-range-row"><label>从</label><input type="date" id="peRangeStart"></div>
        <div class="bs-range-row"><label>至</label><input type="date" id="peRangeEnd"></div>
        <button class="bs-range-btn" onclick="loadFilesForDateRange()">查看文件列表</button>
    </div>
    <div class="bs-range-section" id="peFileListSection" style="display:none;">
        <div class="bs-range-title">🎵 选择文件 <span id="peFileCount" style="font-size:12px;color:var(--ios-subtext);margin-left:4px;"></span></div>
        <div id="peFileList"></div>
        <button class="bs-range-btn" style="margin-top:12px;" onclick="doPartialExport()">导出选中的记录</button>
    </div>
    <div class="bs-cancel" onclick="closePartialExport()">返回</div>
</div>

<div class="ctx-menu-overlay" id="ctxOverlay" onclick="closeCtxMenu()"></div>
<div class="ctx-menu" id="ctxMenu">
    <div class="ctx-menu-title" id="ctxMenuTitle"></div>
    <div class="ctx-menu-item" id="ctxRename" onclick="ctxDoRename()"><span>✏️</span><span>重命名</span></div>
    <div class="ctx-menu-item danger" id="ctxDelete" onclick="ctxDoDelete()"><span>🗑️</span><span>删除收藏夹</span></div>
</div>

<div class="cs-sheet-overlay" id="csOverlay" onclick="closeCacheSelector()"></div>
<div class="cs-sheet" id="csSheet">
    <div class="cs-handle"></div>
    <div class="cs-title">⬇️ 选择要缓存的音频</div>
    <div class="cs-sub" id="csSub">全选后点确认开始下载</div>
    <div id="csStorageHint" style="font-size:12px;color:var(--ios-subtext);text-align:center;padding:0 16px 6px;"></div>
    <div class="cs-toolbar">
        <button class="cs-select-all" id="csSelectAllBtn" onclick="csToggleAll()">取消全选</button>
        <span class="cs-count" id="csCountLabel">已选 0 / 0</span>
    </div>
    <div class="cs-list" id="csList"></div>
    <div class="cs-actions">
        <button class="cs-btn-confirm" onclick="csConfirm()">开始缓存</button>
        <button class="cs-btn-cancel" onclick="closeCacheSelector()">取消</button>
    </div>
</div>

<div class="cm-sheet-overlay" id="cmOverlay" onclick="closeCacheManager()"></div>
<div class="cm-sheet" id="cmSheet">
    <div class="cm-handle"></div>
    <div class="cm-title">💾 离线空间管理</div>
    <div class="cm-summary" id="cmSummary">计算中…</div>
    <button class="cm-showall-btn" id="cmShowAllBtn" onclick="cmToggleShowAll()" style="display:none" aria-label="切换显示字幕文件">显示所有文件</button>
    <div class="cm-list" id="cmList"></div>
    <div class="cm-actions">
        <button class="cm-btn cm-btn-danger" onclick="clearAllCache()">🗑️ 清空所有缓存</button>
        <button class="cm-btn cm-btn-cancel" onclick="closeCacheManager()">关闭</button>
    </div>
</div>

<div class="backup-sheet-overlay" id="debugLogOverlay" onclick="closeDebugLogViewer()"></div>
<div class="backup-sheet" id="debugLogSheet" style="max-height:85vh;">
    <div class="bs-handle"></div>
    <div class="bs-title">🐞 调试日志</div>
    <div class="bs-sub">锁屏播放排查专用，仅保存在本机</div>
    <div style="margin:0 16px 12px;background:var(--ios-card);border-radius:12px;padding:12px;max-height:50vh;overflow-y:auto;">
        <pre id="debugLogText" style="font-size:11px;line-height:1.6;white-space:pre-wrap;word-break:break-all;color:var(--ios-text);margin:0;font-family:monospace;"></pre>
    </div>
    <div class="bs-row" onclick="copyDebugLog()">
        <span class="bs-row-icon">📋</span>
        <div><div>复制日志</div><div class="bs-row-sub">粘贴发给我分析即可</div></div>
    </div>
    <div class="bs-row bs-row-warn" onclick="clearDebugLog()">
        <span class="bs-row-icon">🗑️</span>
        <div><div>清空日志</div></div>
    </div>
    <div class="bs-cancel" onclick="closeDebugLogViewer()">关闭</div>
</div>

<div class="backup-sheet-overlay" id="bmOverlay" onclick="closeBookmarkSheet()"></div>
<div class="backup-sheet" id="bmSheet">
    <div class="bs-handle"></div>
    <div class="bs-title">🔖 难点书签</div>
    <div class="bs-sub" id="bmSub">点击时间跳转到对应位置</div>
    <div id="bmList" style="max-height:50vh;overflow-y:auto;"></div>
    <div class="bs-cancel" onclick="closeBookmarkSheet()">关闭</div>
</div>

<input type="file" id="bsFileInput" accept=".json" style="display:none" onchange="onImportFileChosen(event)">

<script>
// ============ 集中配置（个人定制项只需改这里） ============
var APP_CONFIG = {
    API_ROOT:        'https://res.evanyin.dpdns.org',   // 目录列表 API 域名
    SITE_ROOT:       'https://cdn.evanyin.dpdns.org/',  // 音频静态资源域名
    FICTION_DIR:     '/泛听虚构/',                       // 虚构类目录关键词（统计提醒用）
    SHARE_TITLE:     '📊 Evan Yin的英语听力学习报告',     // 分享长图标题
    SHARE_FOOTER:    'Evan Yin 英语精听播放器',           // 分享长图页脚
    PROGRAMME_EPOCH: '2026-03-09',                      // 开营日期（周数计算基准）
    SEEK_STEPS:      [3, 5, 10, 15],                    // 精听快退/快进步长（长按切换）
    SHADOW_PAUSES:   [0, 1, 2, 3, 5],                   // 跟读停顿秒数（0=关闭）
    VERSION:         'v2.9.16'
};
var API_ROOT = APP_CONFIG.API_ROOT;
var SITE_ROOT = APP_CONFIG.SITE_ROOT;
var AUDIO_EXTS   = ['.mp3','.wav','.flac','.m4a','.aac','.ogg','.opus'];
var SUBTITLE_EXTS = ['lrc', 'srt', 'ass'];   // v2.6.0：支持的字幕格式（按探测优先级）
var SPEED_OPTIONS = [
    0.5, 0.6, 0.7, 0.8, 0.9,
    1.0, 1.1, 1.2, 1.25, 1.3, 1.4, 1.5,
    1.6, 1.75, 2.0, 2.25, 2.5, 2.75, 3.0
];
var WHEEL_ITEM_H = 44;

var currentPath        = SITE_ROOT;
var fileList           = [];
var playList           = [];
var currentTrackIndex  = -1;
var playMode           = 'list';
var shuffleOrder       = [];
var playbackRate       = 1.0;
var sleepTimer         = null;
var abA                = null, abB = null;
var isDraggingSlider   = false;
var isWakeLockEnabled  = false;
var wakeLockObj        = null;
var _speedScrollTimer  = null;
var _fileSizeCache     = {};

// ===== v2.5.0 新增全局状态 =====
var _seekStep          = 15;    // 精听快退/快进步长（长按按钮在 3/5/10/15 间切换）
try { var _ssInit = parseInt(localStorage.getItem('seek_step_v1') || '', 10); if (_ssInit > 0) _seekStep = _ssInit; } catch(e) {}
var _shadowPauseSec    = 0;     // 跟读（Shadowing）停顿秒数：A-B 循环到 B 点先停再回 A
try { var _spInit = parseInt(localStorage.getItem('ab_shadow_v1') || '0', 10); if (_spInit >= 0) _shadowPauseSec = _spInit; } catch(e) {}
var _abShadowWaiting   = false;
var bookmarksDB        = {};    // 难点书签：{ trackUrl: [秒, ...] }
try { bookmarksDB = JSON.parse(localStorage.getItem('ab_bookmarks_v1') || '{}'); } catch(e) {}
// ===== v2.6.0 字幕系统状态 =====
var browseSubtitleMap  = {};    // 当前目录字幕索引：{ 文件名去扩展名(含小写副本): [{url,ext},...] }（v2.8.0 数组化，同名多字幕共存）
var _subTextCache      = {};    // 内存缓存：{ 字幕url: {fmt, cues} }，会话级
var _trackSub          = null;  // 当前曲目字幕 { url, fmt, cues:[{start,end,text}] }
var _subActiveIdx      = -1;    // 当前句索引
var _subBarState       = 'idle';// idle=未播放 | none=无字幕 | loading | ok | off（用户隐藏）
var _subEnabled        = true;  // 字幕总开关（关闭后不再探测）
try { _subEnabled = localStorage.getItem('subtitles_on_v1') !== '0'; } catch(e) {}
var _subLoopMax        = 0;     // 单句循环遍数：0=关 1/2/3/5=固定遍数 -1=无限
var _trackSubCandidates = [];   // v2.8.0：当前曲目全部可用字幕 URL（多字幕切换用）
var _trackSubIdx       = -1;    // v2.8.0：当前字幕在候选中的下标
var _dlProgress        = {};    // v2.8.0：单文件下载进度 { url: 0~1 }
var _dlBadgeTs         = {};    // v2.8.0：进度 badge 节流刷新时间戳
try { var _slInit = parseInt(localStorage.getItem('sub_loop_v1') || '0', 10); if (_slInit === -1 || _slInit > 0) _subLoopMax = _slInit; } catch(e) {}
var _subLoopCount      = 0;     // 当前句已播遍数
var _subShadowWaiting  = false; // 单句循环跟读停顿中
var _subAbortSeq       = 0;     // 探测异步竞态序号（快速切歌时丢弃过期结果）
var _subUserScrollTs   = 0;     // 用户手动滚动字幕面板的时间戳（3 秒内不自动滚动）
// ===== v2.9.14 默认字幕类型 =====
var _subDefaultType    = 'auto';// 'auto'=同名原文优先 | 'exact'=无后缀原文 | 任意标签（eng/chs/engchs/双语…）：候选排序时命中的标签提到最前
try { var _sdtInit = localStorage.getItem('sub_default_type_v1'); if (_sdtInit) _subDefaultType = String(_sdtInit); } catch(e) {}
var _trackSubCandBase  = '';     // 当前曲目主名（无扩展名）：字幕类型标签提取基准（_loadSubtitleForTrack 赋值）

var dirStack           = [];    // 目录导航历史栈（返回上一级优先弹栈）
var _suppressDirStackPush = false;
var browseAudioList    = [];    // 当前浏览目录/收藏夹的音频列表（与播放队列 playList 解耦）
var _queueLabel        = '听力材料'; // 当前播放队列来源名称（锁屏 album 用）
var _onlyCachedFilter  = false; // “仅看已缓存”过滤开关
var _lockVerifyPending = false; // 锁屏“防假播验证”进行中（期间 playing 不更新锁屏状态）
var _pausedWhileHidden = false; // 后台被电话/其他 App 中断造成的暂停
var _bigFileInFlight   = false; // （v2.7.0 已由事件驱动调度器取代，保留兼容旧引用）
// ===== v2.7.0 新增全局状态 =====
var _batchSeq         = 0;      // 批量下载批次令牌：新批次启动即令旧批次停止派发（防“切出再切回旧任务复活”）
var _batchWakeLockOn  = false;  // 批量下载临时开启的 WakeLock（跨批次正确回收）
var _bigFileActive    = 0;      // 进行中的大文件下载数（事件驱动互斥，替代 800ms 轮询）
var _bigWaitQueue     = [];     // 等待大文件槽位的排队任务
var _abShadowTimer    = null;   // A-B 跟读停顿定时器句柄（可取消）
var _subShadowTimer   = null;   // 单句循环跟读停顿定时器句柄（可取消）
var _subLoopJumpTs    = 0;      // 单句循环跳转时间戳：500ms 内的句切换视为循环触发，不归零计数
var _dirReqSeq        = 0;      // 目录请求序列号（快速切换目录的竞态防护）
var _dirAbortCtl      = null;   // 当前目录请求 AbortController
var _dirMemCache      = {};     // 目录列表会话内存缓存（SWR 秒开，免反复解析 localStorage）
var _nameCollator     = (typeof Intl !== 'undefined' && Intl.Collator)
    ? new Intl.Collator('zh-CN', { numeric: true, sensitivity: 'base' }) : null;

var _latestPlayRequestUrl = null;
/* 【v2.9.6】<audio> 元素当前真正装载的曲目 URL（仅在 doPlay / doRestorePlay 赋值
 * audio.src 时更新；_settleCurrentTrack 切歌结算期间保持旧值，锁屏换源重启等
 * "同一曲目换 Blob/重挂"场景不覆盖）。用途：切歌时 playTrack 同步把
 * _currentTrackOrigUrl 指向新曲 B，但浏览器对"播放中换 src"会异步补发 'pause'
 * 事件 —— 彼时 <audio> 里装的还是旧曲 A 的进度。saveProgress / saveSession 以
 * _activeAudioOrigUrl 为写入键，彻底隔离"会话指针已切新曲、audio 事件还拿着
 * 旧曲进度"的跨曲污染窗口（旧版会把 A 的断点写进 progressDB[B]） */
var _activeAudioOrigUrl = '';
/* 【v2.9.5】播放令牌（单调递增）：切歌 / 会话恢复 / 离线点播各为一次新播放请求。
 * 异步链（_idbGet 回调、锁屏四层抢救、后台防假播兑底、倍速信息轮询）全部持有
 * 请求令牌，令牌变了立即作废 —— 比“逐处比对 URL”更彻底：同一首连点两次、
 * A→B→A 快速切回这类同 URL 场景也能正确拦截旧回调 */
var _playSeq = 0;
var _autoNextTimer = null;
var _consecutiveErrors = 0;
var _drawChartTimer = null;
var _lockPlayWatchdogTimer = null; // 【新增】锁屏"假播放"看门狗
var _bgGuardTimer = null;          // 【v2.9.6】后台自动下一首的防假播看门狗（切歌结算时统一清理）
/* 【v2.9.7】后台自动下一首被"系统中断"（高德/百度导航播报、来电、其它 App 临时抢占
 * 音频焦点）卡住后的节流重试参数。Chrome 对被系统挂起的媒体会话不放行程序化
 * play()，且焦点归还后只自动恢复"挂起前正在出声"的元素 —— 自动切到的新曲目从未
 * 开播，只能由页面自己择机重试，等播报间隙/通话结束焦点归还后第一时间恢复播放。 */
var _bgRetryStartTs = 0;              // 本轮守护（含系统中断重试）的起始时间戳
var _bgRetryLastTs  = 0;              // 上次重试 play() 的时间戳（0 = 首个 paused tick 立即允许重试一次）
var _BG_RETRY_EVERY_MS = 6  * 1000;   // 重试间隔：导航单次播报约 2~15s，播报间隙内即可恢复
var _BG_RETRY_MAX_MS   = 90 * 1000;   // 重试总时长上限：超过放弃（防与其它音乐 App 长期抢焦点）
var _MID_FIRST_RETRY_MS = 12 * 1000;  // 【v2.9.10】中断后首次重试门槛：微信按住说话典型 2~10s、导航播报 2~15s —— 立即重试 play() 会把前台 App 的麦克风会话顶掉（"播放中微信语音发不出去"实测反馈），先按兵不动给对方留出录音窗口
var _lockNudgeActive = false; // 标记当前 Now Playing 标题是否被替换成了"请解锁"提示
/* 【v2.9.9】曲中系统中断守护（微信语音输入/来电/导航播报在曲目播放【途中】抢占音频焦点）：
 * v2.9.7 的 _bgGuardTimer 只覆盖"曲尾自动切歌瞬间被拦"；曲中被微信语音这类录音/
 * 通话级焦点抢占时 Chrome 会直接暂停元素，焦点归还后也不代为恢复（导航播报曲中能
 * 自愈是因为元素被 transient 挂起前正在出声，微信语音不是）→ 曲目停在半路无人救。
 * 守护在 hidden 态每 6s 节流静默重试 play()：微信松手/通话挂断后 6s 内自动恢复；
 * 90s 上限防与用户此时主动打开的其它媒体长期抢焦点（与 _bgGuard 同参数）。 */
var _midTrackGuardTimer = null;   // 曲中守护句柄（setInterval）
var _midRetryStartTs    = 0;     // 本轮曲中守护起始时间戳（90s 上限计时）
var _midRetryLastTs     = 0;     // 上次重试 play() 时间戳（0 = 首个 paused tick 立即重试一次）
var _lockLadderSeq      = 0;     // 【v2.9.9】锁屏播放阶梯令牌：每次 _lockPlay / 用户锁屏暂停递增，旧阶梯迟到回调作废（锁屏连按播放不再多阶梯并发换 src 打架）
var _lockLadderActive   = false; // 【v2.9.9】锁屏播放阶梯进行中（含换源 pause 事件窗口）：曲中守护/前台续播让位
/* 【v2.9.11】锁屏阶梯"内部预期暂停"一次性标记（取代 v2.9.10 的 _lockSwappingSrc 计数器）：
 * 仅在 _lockLoadAndPlay 真要调用 audio.pause()（且 !audio.paused、必派发 pause 事件）的前一刻
 * 置位；'pause' 监听消费一次即清，另设 200ms 兜底定时器 —— 只罩住这一次程序性事件，
 * 不再覆盖整个加载等待期（旧计数器直到 canplay/2500ms 超时才归零：期间用户真按暂停
 * 被误当成程序性暂停，playbackState/看门狗/保活的全套状态同步被屏蔽，锁屏状态失真） */
var _lockInternalPause      = false;
var _lockInternalPauseTimer = null;
function _expectInternalPause() {
    _lockInternalPause = true;
    clearTimeout(_lockInternalPauseTimer);
    _lockInternalPauseTimer = setTimeout(function() {
        _lockInternalPause = false; _lockInternalPauseTimer = null;   // 兜底：pause 事件异常缺席也不长留
    }, 200);
}
function _consumeInternalPause() {
    if (!_lockInternalPause) return false;
    _lockInternalPause = false;
    if (_lockInternalPauseTimer) { clearTimeout(_lockInternalPauseTimer); _lockInternalPauseTimer = null; }
    return true;
}
var _lockTriedSrc    = '';    // 【v2.9.11】本轮阶梯最近一次换源尝试的最终 src：阶段2 对同一 URL 不再重挂
var _lockTriedLadder = -1;   // 【v2.9.11】与 _lockTriedSrc 配套的阶梯令牌（跨阶梯作废）

var playlists   = {};
var progressDB  = {};
try { playlists  = JSON.parse(localStorage.getItem('my_playlists_v3') || '{}'); } catch(e) {}
try { progressDB = JSON.parse(localStorage.getItem('audio_progress_v2') || '{}'); } catch(e) {}

// ============ 锁屏播放调试日志（排查专用，可随时删除） ============
function pad3(n) { if (n < 10) return '00' + n; if (n < 100) return '0' + n; return '' + n; }
var DEBUG_LOG_KEY = 'debug_lock_log_v1';
var _dbgLog = [];
try { _dbgLog = JSON.parse(localStorage.getItem(DEBUG_LOG_KEY) || '[]'); } catch(e) {}

function dbg(tag, extra) {
    var now = new Date();
    var entry = {
        t: pad2(now.getHours()) + ':' + pad2(now.getMinutes()) + ':' + pad2(now.getSeconds()) + '.' + pad3(now.getMilliseconds()),
        vis: document.visibilityState,
        ct: (typeof audio !== 'undefined' && audio && !isNaN(audio.currentTime)) ? audio.currentTime.toFixed(2) : '-',
        paused: (typeof audio !== 'undefined' && audio) ? audio.paused : '-',
        tag: tag,
        extra: extra || ''
    };
    _dbgLog.push(entry);
    if (_dbgLog.length > 300) _dbgLog = _dbgLog.slice(-300);
    try { localStorage.setItem(DEBUG_LOG_KEY, JSON.stringify(_dbgLog)); } catch(e) {}
}

function openDebugLogViewer() {
    var lines = _dbgLog.map(function(e) {
        return e.t + ' | ' + e.tag + ' | vis=' + e.vis + ' paused=' + e.paused + ' ct=' + e.ct + (e.extra ? ' | ' + e.extra : '');
    });
    document.getElementById('debugLogText').textContent = lines.length ? lines.join('\n') : '（暂无日志，先按流程测试一次）';
    document.getElementById('debugLogOverlay').classList.add('open');
    document.getElementById('debugLogSheet').classList.add('open');
}
function closeDebugLogViewer() {
    document.getElementById('debugLogOverlay').classList.remove('open');
    document.getElementById('debugLogSheet').classList.remove('open');
}
function copyDebugLog() {
    var text = document.getElementById('debugLogText').textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function() { showToast('已复制，粘贴发给我即可'); })
            .catch(function() { showToast('复制失败，请长按文本手动选择'); });
    } else {
        showToast('请长按文本手动复制');
    }
}
function clearDebugLog() {
    _dbgLog = [];
    try { localStorage.removeItem(DEBUG_LOG_KEY); } catch(e) {}
    openDebugLogViewer();
    showToast('日志已清空');
}
// ============ 调试日志结束 ============

var _SESSION_KEY = 'player_last_session_v1';
var _pendingSession = null;

function saveSession() {
    if (currentTrackIndex < 0 || !playList[currentTrackIndex]) return;
    var track = playList[currentTrackIndex];
    // 【v2.9.6】跨曲污染防护：会话指针已切到新曲 B，而 <audio> 里装的还是旧曲 A
    //（_settleCurrentTrack 触发的 pause 事件异步派发进来时）—— 若照存会把
    // B 的 URL 配上 A 的 trackTime，重开 App 恢复出错位的进度。此时直接跳过，
    // 新曲自己的会话由它起播后的正常 saveProgress 链路建立
    if (_activeAudioOrigUrl && _activeAudioOrigUrl !== track.url) return;
    try {
        localStorage.setItem(_SESSION_KEY, JSON.stringify({
            path:      currentPath,
            trackUrl:  track.url,
            trackName: track.name,
            trackTime: audio.currentTime || 0,
            speed:     playbackRate,
            mode:      playMode,   // v2.9.4：重开时恢复上次播放模式（列表/单曲/随机）
            ts:        Date.now()
        }));
    } catch(e) {}
}

function restoreSession() {
    try {
        var raw = localStorage.getItem(_SESSION_KEY);
        if (!raw) return false;
        var s = JSON.parse(raw);
        if (!s || !s.trackUrl || !s.path) return false;
        if (Date.now() - (s.ts || 0) > 30 * 86400000) return false;
        _pendingSession = { trackUrl: s.trackUrl, trackTime: s.trackTime || 0, trackName: s.trackName || '', speed: s.speed || 1.0, mode: s.mode || '' };
        // 【v2.9.4·根因修复】先取局部引用再 fetchDirectory：SWR 瞬开路径下
        // fetchDirectory 会同步命中 localStorage 目录缓存 → _applyPendingSession
        // 在其内部同步执行并清空全局 _pendingSession。若实参写 _pendingSession，
        // 求值时机在 fetchDirectory 返回之后 → 传进去的已是 null → 恢复失效
        //（目录缓存 14 天有效，老用户每次重开必中，即"重开不恢复"反馈的根因）。
        var _psRef = _pendingSession;
        fetchDirectory(s.path);
        _quickRestoreUI(_psRef);
        return true;
    } catch(e) { return false; }
}

function _quickRestoreUI(ps) {
    // 【v2.9.4】改为参数传入：不再依赖全局 _pendingSession（会被 _applyPendingSession 消费）
    if (!ps) return;
    _playSeq++;   // 【v2.9.5】本次恢复也是一次播放请求：后续异步回调凭令牌作废
    var seq = _playSeq;
    _latestPlayRequestUrl = ps.trackUrl;

    setCompact(false);

    // 【v2.9.4】恢复上次播放模式（列表/单曲/随机）；shuffleOrder 等队列接好后由
    // _applyPendingSession 统一重建（此时 playList 可能还是空的）
    if (ps.mode === 'list' || ps.mode === 'single' || ps.mode === 'shuffle') {
        playMode = ps.mode;
        updateCycleBtn();
        _savePlayMode();
    }

    var inner = document.getElementById('trackNameInner');
    if (inner) {
        inner.textContent = ps.trackName || '恢复中';
        applyMarquee(inner);
    }
    document.getElementById('trackTime').textContent = fmtTime(ps.trackTime) + ' / --:--';

    if (ps.speed && ps.speed !== playbackRate) {
        playbackRate = ps.speed;
        audio.playbackRate = playbackRate;
        document.getElementById('speedLabel').textContent = fmtSpeed(playbackRate);
        // 【v2.9.5】同步速度按钮高亮态：旧版只改了文字，按钮 active 样式丢失
        var _spBtn = document.getElementById('speedBtn');
        if (_spBtn) _spBtn.className = 'pill-btn' + (playbackRate !== 1.0 ? ' active' : '');
    }

    var targetTime = ps.trackTime > 2 ? ps.trackTime : (progressDB[ps.trackUrl] || 0);
    _currentTrackOrigUrl = ps.trackUrl;
    _revokeCurrentObjectUrl();

    var doRestorePlay = function(srcUrl) {
        if (_latestPlayRequestUrl !== ps.trackUrl) return;
        _loadSubtitleForTrack(ps.trackUrl, ps.trackName || '');   // v2.6.0
        // 【v2.7.0】特殊字符文件名：非 blob 源统一按段编码后再交给 <audio>，防 ? # 截断 404
        audio.src = (srcUrl.indexOf('blob:') === 0) ? srcUrl : _toNetworkUrl(srcUrl);
        _activeAudioOrigUrl = ps.trackUrl;   // 【v2.9.6】audio.src 真正装载的曲目（saveProgress/saveSession 写入键）
        // 【v2.7.0·P1-2.1】HEAD 测比特率延后 300ms：冷启动先保障 /_api/list 与音频本体
        setTimeout(function() {
            if (_latestPlayRequestUrl === ps.trackUrl) {
                try { startAudioInfoLoad(ps.trackUrl); } catch(e) {}
            }
        }, 300);

        // 【v2.7.0·P0-1.2】只在 loadedmetadata / canplay 且 readyState>=1 时恢复进度：
        // loadstart 阶段 Safari 会静默忽略 currentTime，且提前置位 seekApplied 会
        // 让后续所有恢复逻辑跳过 → 冷启动进度回零（本 bug 已修复）
        var seekApplied = false;
        var cpHandler = function() {
            if (_latestPlayRequestUrl !== ps.trackUrl) {
                audio.removeEventListener('canplay', cpHandler);
                audio.removeEventListener('loadedmetadata', cpHandler);
                return;
            }
            if (audio.readyState < 1) return;   // 元数据未就绪：等下一次事件
            audio.removeEventListener('canplay', cpHandler);
            audio.removeEventListener('loadedmetadata', cpHandler);
            // 【v2.9.5】load() 后补设倍速：iOS 重挂 src 后 playbackRate 可能被重置回 1x
            try { audio.playbackRate = playbackRate; } catch(e2) {}
            if (targetTime > 2 && !seekApplied) {
                try { audio.currentTime = targetTime; } catch(e) {}
                seekApplied = true;
                // 【v2.9.5】iOS 首次开播前以暂停态设 currentTime 不保证触发 timeupdate：
                // 主动同步进度条 / 时间显示 / 锁屏进度，断点不再“看不见”
                try {
                    if (audio.duration && !isNaN(audio.duration)) {
                        var _rp = Math.max(0, Math.min(100, (audio.currentTime / audio.duration) * 100));
                        document.getElementById('progressSlider').value = _rp;
                        document.getElementById('sliderFill').style.width = _rp + '%';
                    }
                    document.getElementById('trackTime').textContent =
                        fmtTime(audio.currentTime) + ' / ' + fmtTime(audio.duration);
                    updateMediaPositionState();
                } catch(e3) {}
            }
            updateAudioInfo();
        };
        audio.addEventListener('canplay', cpHandler);
        audio.addEventListener('loadedmetadata', cpHandler);
        audio.load();
    };

    // 同样，恢复时判断缓存，用 Blob 绕过网络层
    _idbGet(ps.trackUrl, function(buffer) {
        if (seq !== _playSeq) return;   // 【v2.9.5】期间用户已手动点播其他曲目：
        // 不再创建 Blob、不覆盖正在使用的 _currentObjectUrl（旧版还会泄漏两个 URL）
        if (buffer && (buffer.size || buffer.byteLength) > 0) {   // v2.8.0：兼容 Blob 缓存
            var blob = new Blob([buffer], { type: _guessMime(ps.trackUrl) });
            _currentObjectUrl = URL.createObjectURL(blob);
            doRestorePlay(_currentObjectUrl);
        } else if (navigator.onLine === false) {
            // 【新增】离线且该曲目未缓存，不发起网络请求，直接提示
            document.getElementById('trackTime').textContent = fmtTime(ps.trackTime) + ' / --:--';
            document.getElementById('audioInfo').textContent = '⚠️ 未离线缓存，请联网后播放';
            showToast('📶 离线状态：该曲目未缓存');
        } else {
            doRestorePlay(ps.trackUrl);
        }
    });
}

function _applyPendingSession() {
    if (!_pendingSession) return;
    var ps = _pendingSession;

    // 【v2.9.5】异步目录/收藏夹加载回来前，用户可能已手动点播了另一首：
    // 旧版会把 currentTrackIndex 和高亮列表拉回旧会话，覆盖用户的新选择
    if (_latestPlayRequestUrl && _latestPlayRequestUrl !== ps.trackUrl) {
        _pendingSession = null;
        return;
    }

    var idx = -1;

    // 【v2.9.4】优先恢复上次的真实播放队列（含收藏夹队列及其顺序）：
    // 旧版先在"当前目录列表"里找，找到就拿目录当队列 —— 上次若是收藏夹/其他
    // 目录在播，重开后"下一首"的顺序就全变了。队列缓存存的就是退出时的队列。
    try {
        var raw = localStorage.getItem(_PLAYLIST_CACHE_KEY);
        if (raw) {
            var qd = JSON.parse(raw);
            if (qd && qd.list && qd.list.length) {
                for (var q = 0; q < qd.list.length; q++) {
                    if (qd.list[q].url === ps.trackUrl) {
                        playList = qd.list.slice();
                        _queueLabel = qd.label || '听力材料';
                        idx = q;
                        break;
                    }
                }
            }
        }
    } catch(e) {}

    if (idx < 0) {
        for (var i = 0; i < playList.length; i++) {
            if (playList[i].url === ps.trackUrl) { idx = i; break; }
        }
    }

    if (idx < 0 && browseAudioList.length > 0) {
        // 恢复会话时浏览目录尚未接入播放队列 → 接入后再定位
        playList = browseAudioList.slice();
        _queueLabel = _currentBrowseLabel();
        for (var j = 0; j < playList.length; j++) {
            if (playList[j].url === ps.trackUrl) { idx = j; break; }
        }
    }

    if (idx >= 0) {
        currentTrackIndex = idx;
        renderListHighlight();
        updateFavHeart();
        // 【v2.9.4】随机模式恢复：队列已接好，重建随机序
        //（shuffleOrder 为空时 playNext 会取到 undefined → playTrack 崩）
        if (playMode === 'shuffle' && playList.length && !shuffleOrder.length) genShuffle();
    }

    _pendingSession = null;
}

var audio     = document.getElementById('audioPlayer');
var slider    = document.getElementById('progressSlider');
var fillEl    = document.getElementById('sliderFill');
var noSleepV  = document.getElementById('noSleepVideo');

function init() {
    // v2.9.1：各初始化步骤互相隔离 —— 任何一步抛异常（如老旧 iOS 缺 API）都不再
    // 阻断后续步骤；此前一旦中途中断，setCompact(false) 不执行，底部按钮格
    // 一直收起，必须播放一个音频才出现（用户实际反馈的 Bug）
    function _safeInit(name, fn) {
        try { fn(); } catch(e) { console.error('[init:' + name + ']', e); }
    }
    _safeInit('audioEvents',  setupAudioEvents);
    _safeInit('slider',       setupSlider);
    _safeInit('speedWheel',   buildSpeedWheel);
    setCompact(true);
    _safeInit('statsTicker',  startStatsTicker);
    _safeInit('mediaSession', setupMediaSession);
    _safeInit('trackSummary', _buildTrackSummary);       // 需求2：学习档案内存索引
    _safeInit('seekStep',     _setupSeekStepButtons);    // 升级：精听步长长按切换
    _safeInit('abLongPress',  _setupABLongPress);        // 升级：A-B 长按切换跟读停顿
    _safeInit('bookmarkBtn',  _setupBookmarkButton);     // 升级：书签按钮（长按管理）
    _safeInit('seekLabels',   _updateSeekStepLabels);
    _safeInit('subtitleUI',   _setupSubtitleUI);         // v2.6.0：字幕系统初始化
    _safeInit('keyboard',     _setupKeyboardShortcuts);  // v2.6.0：键盘快捷键（桌面端）
    var _sc = document.getElementById('scrollContent');
    if (_sc) {
        var _vlistRaf = false;
        _sc.addEventListener('scroll', function() {
            if (_vlistRaf) return;
            _vlistRaf = true;
            window.requestAnimationFrame(function() { _vlistRaf = false; _vlistOnScroll(); });
        }, { passive: true });
    }

    // [新增] 旁路 iOS 16.4+ 硬件静音开关
    if (typeof window !== 'undefined' && 'audioSession' in navigator) {
        try {
            navigator.audioSession.type = 'playback';
        } catch (e) {
            console.warn('Failed to set audio session type to playback:', e);
        }
    }

    _safeInit('playModeRestore', function() {
        // v2.9.4：无会话存档时也恢复上次的循环/随机设置（有会话时由会话 mode 覆盖）
        try {
            var pm = localStorage.getItem(_PLAY_MODE_KEY);
            if (pm === 'list' || pm === 'single' || pm === 'shuffle') {
                playMode = pm;
                updateCycleBtn();
            }
        } catch(e) {}
    });
    _safeInit('restoreSession', function() {
        if (!restoreSession()) {
            fetchDirectory(currentPath);
            setCompact(false);
        }
    });
    _safeInit('cacheStatus', _initCacheStatus);

    // v2.9.1 兜底：1.5s 后若仍停留在收起态且未播放过，强制展开
    //（防止任何未预见的异常路径把界面锁死在"按钮不显示"状态）
    setTimeout(function() {
        if (document.body.className.indexOf('player-compact') > -1 &&
            (!audio.src || audio.src === window.location.href)) {
            setCompact(false);
        }
    }, 1500);

    window.addEventListener('resize', function() {
        clearTimeout(window._resizeMarqueeTimer);
        window._resizeMarqueeTimer = setTimeout(function() {
            applyMarquee(document.getElementById('trackNameInner'));
            _syncContentPadding();   // v2.9.1：旋转屏/分屏后留白重算
        }, 200);
    });

    try {
        var canvasIcon = document.createElement('canvas');
        canvasIcon.width = 180;
        canvasIcon.height = 180;
        var ctxIcon = canvasIcon.getContext('2d');
        ctxIcon.fillStyle = '#007aff';
        ctxIcon.beginPath();
        ctxIcon.arc(90, 90, 90, 0, Math.PI * 2);
        ctxIcon.fill();
        ctxIcon.font = '100px sans-serif';
        ctxIcon.textAlign = 'center';
        ctxIcon.textBaseline = 'middle';
        ctxIcon.fillText('🎧', 90, 85);
        ctxIcon.fillStyle = '#ffffff';
        ctxIcon.font = 'bold 22px -apple-system, sans-serif';
        ctxIcon.fillText('Evan Yin', 90, 150);
        
        var pngIconUrl = canvasIcon.toDataURL('image/png');
        var iconLink = document.querySelector('link[rel="apple-touch-icon"]');
        if (iconLink) iconLink.href = pngIconUrl;
    } catch(e) { console.warn('Dynamic apple-touch-icon generation failed', e); }

    var vTag = document.querySelector('.version-tag');
    if (vTag) {
        var vPressTimer = null;
        vTag.addEventListener('touchstart', function() {
            vPressTimer = setTimeout(function() { openDebugLogViewer(); }, 600);
        }, { passive: true });
        vTag.addEventListener('touchend', function() { clearTimeout(vPressTimer); });
        vTag.addEventListener('touchmove', function() { clearTimeout(vPressTimer); });
    }

    // 【新增】长按"定时"按钮，切换"播完当前曲目后停止"
    setupTimerLongPress(document.getElementById('timerBtn'));
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else { init(); }

function setCompact(c) {
    document.body.className = c ? 'player-compact' : '';
    _syncContentPadding();   // v2.9.1：收起/展开后留白跟随实际高度
}

// 【v2.9.1】内容区底部留白跟随播放栏实际高度：字幕条展开（最高 324px）后
// 播放栏可达 ~700px，固定 340px 留白会遮住列表底部；改为实测高度 + 过渡跟进。
// 字幕逐句刷新会高频调用 → 值未变化时直接跳过，过渡期间只挂一个跟进定时器
var _padSyncRaf = false;
var _padSyncLast = -1;
var _padSyncFollowup = false;
function _syncContentPadding() {
    if (_padSyncRaf) return;
    _padSyncRaf = true;
    window.requestAnimationFrame(function() {
        _padSyncRaf = false;
        var bar = document.getElementById('playerBar');
        var sc  = document.getElementById('scrollContent');
        if (!bar || !sc) return;
        var v = Math.ceil(bar.getBoundingClientRect().height) + 20;
        if (v !== _padSyncLast) {
            _padSyncLast = v;
            sc.style.paddingBottom = v + 'px';
        }
        // 播放栏高度变化有 0.3~0.35s CSS 过渡：过渡结束后再校准一次
        if (!_padSyncFollowup) {
            _padSyncFollowup = true;
            setTimeout(function() {
                _padSyncFollowup = false;
                try {
                    var v2 = Math.ceil(bar.getBoundingClientRect().height) + 20;
                    if (v2 !== _padSyncLast) {
                        _padSyncLast = v2;
                        sc.style.paddingBottom = v2 + 'px';
                    }
                } catch(e) {}
            }, 450);
        }
    });
}

function applyMarquee(el) {
    if (!el) return;
    var parent = el.parentNode;
    el.classList.remove('marquee-active');
    el.style.removeProperty('--marquee-offset');
    
    void parent.offsetWidth;
    
    if (parent.scrollWidth > parent.clientWidth + 5) {
        var offset = parent.clientWidth - parent.scrollWidth - 20; 
        el.style.setProperty('--marquee-offset', offset + 'px');
        el.classList.add('marquee-active');
    }
}

function setupSlider() {
    var _sliderDragWasPlaying = false;

    var _dragResetTimer = null;
    var _lastTouchTs = 0;        // 【v2.9.11】最近一次滑杆 touchstart 时间戳：识别浏览器补发的兼容 mouse 事件
    var _sliderDown = false;     // 【v2.9.11】"指针正按在滑杆上"。与 isDraggingSlider 分离：后者在松手后还要
                                 // 再保持 650ms 防回弹（防 timeupdate 抢刷进度条），但那只是保护态 ——
                                 // 期间点其他按钮引发的 window mouseup 不再被当成本次拖动的松手
    function onDragStart(e) {
        // 【v2.9.11】触摸后 800ms 内忽略浏览器补发的兼容 mousedown：touchend 已结算完本次
        // 拖动并挂上 650ms 复位定时器，迟到的兼容 mousedown 会在旧版把复位定时器清掉
        //（它自己再无对应的松手事件来重新挂上）→ isDraggingSlider 永久卡死 true，
        // 进度条从此不再随播放刷新（移动端回归）
        if (e && e.type === 'mousedown' && Date.now() - _lastTouchTs < 800) return;
        if (e && e.type === 'touchstart') _lastTouchTs = Date.now();
        isDraggingSlider = true;
        _sliderDown = true;
        // 【v2.9.10】新一次拖动先清上一轮的复位定时器：旧版 650ms 定时器无句柄，
        // 松手后 650ms 内再次按下滑杆，旧定时器会把拖动中的 isDraggingSlider
        // 误清成 false（timeupdate 中途抢刷进度条）
        if (_dragResetTimer) { clearTimeout(_dragResetTimer); _dragResetTimer = null; }
        _sliderDragWasPlaying = !audio.paused;
    }
    slider.addEventListener('touchstart',   onDragStart, { passive: true });
    slider.addEventListener('mousedown',    onDragStart);
    slider.addEventListener('pointerdown',  onDragStart);

    function onSliderMove() {
        // 【v2.9.11】只置防回弹标志，不动 _sliderDown：移动端 input/change 在 touchend
        // 之后还会补发（change 尤其晚于 touchend），若在此置 _sliderDown 会把 commitSeek
        // 刚清掉的"按住"标志又立回来 —— 之后点其他按钮的 window mouseup 又会被误当
        // 成滑杆松手。指针按下只由 onDragStart 认定（mousedown/touchstart/pointerdown）
        isDraggingSlider = true;
        setFill(slider.value);
        if (audio.duration) {
            var t = (slider.value / 100) * audio.duration;
            document.getElementById('trackTime').textContent = fmtTime(t) + ' / ' + fmtTime(audio.duration);
        }
    }
    slider.addEventListener('input',  onSliderMove);
    slider.addEventListener('change', onSliderMove);

    var _lastCommitTs = 0;
    function commitSeek() {
        // 【修复A3】touchend/mouseup/pointerup 单次松手会连触发多次，300ms 内去重
        var nowTs = Date.now();
        if (nowTs - _lastCommitTs < 300) {
            // 【v2.9.11】去重早退也必须收尾：手指确实已离开滑杆（_sliderDown 清掉），
            // 且防回弹定时器必须挂上 —— 本次"松手"可能正是本轮唯一一次真结算
            //（前一轮定时器已被新 onDragStart 清掉），旧版直接 return 会让
            // isDraggingSlider 卡死 true，进度条从此不再随播放刷新（移动端回归）
            _sliderDown = false;
            if (!_dragResetTimer) {
                _dragResetTimer = setTimeout(function() { isDraggingSlider = false; _dragResetTimer = null; }, 650);
            }
            return;
        }
        _lastCommitTs = nowTs;
        _sliderDown = false;
        var dur = audio.duration;
        if (audio.src && audio.src !== window.location.href && dur && !isNaN(dur) && isFinite(dur)) {
            _doSeek((slider.value / 100) * dur, _sliderDragWasPlaying);
            saveProgress();
        }
        _dragResetTimer = setTimeout(function() { isDraggingSlider = false; _dragResetTimer = null; }, 650);
    }
    slider.addEventListener('touchend',    commitSeek, false);
    slider.addEventListener('mouseup',     commitSeek);
    slider.addEventListener('pointerup',   commitSeek);
    // 【v2.9.12】touchend 也刷新 _lastTouchTs：onDragStart 只记 touchstart，拖动
    // 超过 800ms 再松手时，兼容 mousedown 距 touchstart 已超阈值、800ms 过滤
    // 失效（清复位定时器 + 多结算一次 seek 双双回归）—— 松手时刻才是浏览器补发
    // 兼容鼠标事件序列的基准点
    slider.addEventListener('touchend', function() { _lastTouchTs = Date.now(); }, false);

    // 【v2.9.10】全局兜底释放：手指/指针滑出滑杆本体再松开（mouseup 目标已不是
    // 滑杆）、或 iOS 系统手势/来电只派发 touchcancel/pointercancel 时，滑杆自身
    // 收不到任何 up —— 旧版 isDraggingSlider 卡死 true，进度条从此不再随播放
    // 刷新。全局捕获兜底提交（commitSeek 自带 300ms 去重，滑杆本体先收到的
    // 事件不会重复结算）
    // 【v2.9.11】仅在指针确实按在滑杆上（_sliderDown）时才兜底结算：松手后 650ms
    // 防回弹保护期内 isDraggingSlider 仍为 true，但那不是拖动态 —— 期间点到别的
    // 按钮触发的 window mouseup，旧版会误当成滑杆松手又 seek 一次（saveProgress
    // 跟着空跑，用户侧偶发"点了下按钮进度条闪一下又弹回"）
    function onGlobalRelease(e) {
        // 【v2.9.12】touchend/touchcancel 同步刷新 _lastTouchTs：兜底松手多发生在
        // 手指滑出滑杆本体 / iOS 系统手势打断，触摸时长常超 800ms —— 不刷新的话
        // 松手后补发的兼容 mousedown 会穿透 800ms 过滤（原因同上）
        if (e && (e.type === 'touchend' || e.type === 'touchcancel')) _lastTouchTs = Date.now();
        if (_sliderDown) commitSeek();
    }
    window.addEventListener('mouseup',      onGlobalRelease, true);
    window.addEventListener('pointerup',    onGlobalRelease, true);
    window.addEventListener('touchend',      onGlobalRelease, true);
    window.addEventListener('touchcancel',    onGlobalRelease, true);
    window.addEventListener('pointercancel',  onGlobalRelease, true);
}
function setFill(pct) { fillEl.style.width = pct + '%'; }

function setupAudioEvents() {
        audio.addEventListener('play',   function() {
        _pausedWhileHidden = false;
        document.getElementById('iconPlay').style.display  = 'none';
        document.getElementById('iconPause').style.display = 'block';
        setCompact(false);
        // 【v2.9.1】跟读停顿期间用户手动恢复播放 → 用户接管，取消待执行的自动跳回
        //（计划内的跟读自动续播在触发前已清空 waiting 标志，不受影响）
        // 【v2.9.3 修复】接管后回到循环起点再播：旧版只取消定时器、进度仍停在
        // B 点/句尾，下一个 timeupdate 立刻再次触发停顿（“手动按播放马上又暂停”）
        if (_subShadowWaiting || _abShadowWaiting) {
            var _wasAbW  = _abShadowWaiting;
            var _wasSubW = _subShadowWaiting;
            _clearShadowTimers();
            try {
                if (_wasAbW && abA !== null && abB !== null && (audio.currentTime || 0) >= abB) {
                    audio.currentTime = abA;                        // 回 A 点续播
                } else if (_wasSubW && _trackSub && _trackSub.cues[_subActiveIdx]) {
                    var _wc = _trackSub.cues[_subActiveIdx];
                    if ((audio.currentTime || 0) >= _wc.end - 0.05) audio.currentTime = _wc.start;   // 回句首续播
                }
            } catch(e) {}
        }
        _updateSubCtrlUI();   // v2.9.1：字幕面板控制条同步
        // 【必删】绝对不要在这里设置 playbackState = 'playing'，防止底层没出声时锁屏时钟假跑。
        // 【必删】也不要在这里调用 updateMediaPositionState()
    });
    audio.addEventListener('pause',  function() {
        // 【v2.9.11】一次性消费"内部预期暂停"标记（取代 v2.9.10 的 _lockSwappingSrc
        // 计数窗口）：只有 _lockLoadAndPlay 调 audio.pause() 前置标记的那一次 pause
        // 事件被当作程序性暂停 —— 既不是用户暂停也不是系统中断：
        //   · 不杀阶梯看门狗 / 不清验证标志（阶梯双采样正在计时）
        //   · 不把锁屏状态打成 paused/0:00（成功时 playing 分支自会接管）
        //   · 绝不重启静音保活抢会话（保活与主音频 play() 的交接已在阶段0 完成，
        //     这里重启会把主音频 play() 顶成假播）
        // 之后（加载等待期内）任何新到的 pause 都按真实事件正常走全套状态同步 ——
        // 旧计数器罩住整个等待期，用户真按暂停会被误屏蔽（锁屏状态与实际相反）
        var _ladderSwap = _consumeInternalPause();
        dbg('event:pause' + (_ladderSwap ? ' (ladderSwap)' : ''));
        // 【v2.9.5】任意来源的暂停都终止锁屏“假播验证”看门狗：锁屏点播放触发
        // _lockVerify 的 500ms 内用户解锁并手动点了暂停时，旧版看门狗 900ms 后
        // 仍误判假播，_lockStepPlay(1) 会把用户刚暂停的歌重新放出来
        if (!_ladderSwap) {
            clearTimeout(_lockPlayWatchdogTimer);
            _lockVerifyPending = false;
            _pausedWhileHidden = (document.visibilityState === 'hidden');
        }
        document.getElementById('iconPlay').style.display  = 'block';
        document.getElementById('iconPause').style.display = 'none';
        _updateSubCtrlUI();   // v2.9.1：字幕面板控制条同步
        saveProgress();
        flushStats();          // 【v2.7.0·P2-4.3】暂停立即落盘：上划杀 App 不丢最后几秒统计
        // 【v2.9.4】隐藏态被暂停（来电/微信电话等系统打断，不走 MediaSession
        // pause handler）也要保活，把音频会话续住，挂断后锁屏点播放才能救回
        // 【v2.9.10】只对"非中断类"暂停起保活：_wasPlayingBeforeHide 仍为 true =
        // 我们本来在播、被微信语音/来电/导航播报抢走了会话 —— 此时起静音保活
        // 会从前台 App 嘴里把会话（麦克风）再抢回来（"播放中微信语音发不出去"）。
        // 这类中断交给曲中守护延迟重试；用户主动暂停（锁屏/耳机/通知栏）由
        // MediaSession pause handler 先行置 false，保活照旧不受影响
        if (document.visibilityState === 'hidden' && !_wasPlayingBeforeHide && !_ladderSwap) _startLockKeepAlive();
        // 【v2.9.9】曲中系统中断守护：hidden 态被微信语音输入/来电/导航播报抢占焦点造成的
        // 暂停（不经 MediaSession pause handler，_wasPlayingBeforeHide 仍为 true）→ 启动节流
        // 重试，焦点归还后自动恢复。用户经锁屏/通知栏的手动暂停已在上面 handler 先把
        // _wasPlayingBeforeHide 置 false，不会误启动；自然播完（ended）、跟读停顿（计划内
        // 暂停）、切歌守护、锁屏阶梯、硬重启各有标志，一律让位不插手
        if (document.visibilityState === 'hidden' && _wasPlayingBeforeHide && !audio.ended && !audio.error &&
            !_subShadowWaiting && !_abShadowWaiting && !_bgGuardTimer &&
            !_lockVerifyPending && !_lastLockPlayFailed && !_lockLadderActive && !_isResumingFromLock) {
            _startMidTrackGuard();
        }
        // 【v2.7.0·P2-4.1】用户手动暂停：取消一切待执行的跟读自动跳回/续播
        //（计划内的跟读停顿 waiting 标志为 true，不受影响）
        if (!_subShadowWaiting && !_abShadowWaiting) _clearShadowTimers();
        if (isWakeLockEnabled && !('wakeLock' in navigator)) {
            noSleepV.play().catch(function(){}); // 仅老 iOS（无原生 WakeLock）用无声视频兜底
        }
        if (!_ladderSwap) {
            try { navigator.mediaSession.playbackState = 'paused'; } catch(e) {}
            updateMediaPositionState(0); // 【关键修复】暂停时把锁屏时钟钉死为 0
        }
    });
        audio.addEventListener('playing', function() {
        _consecutiveErrors = 0;
        _audioRetryCount = 0;
        clearTimeout(_audioRetryTimer);
        _stopLockKeepAlive();   // 【v2.9.4】主音频已真实出声，静音保活功成身退

        if (document.visibilityState === 'hidden') {
            dbg('event:playing', 'hidden-branch');
            // 【v2.9.15】后台分支同样回写倍速：iOS 切歌/系统中断恢复（微信语音、
            // 导航播报结束自动续播）后 playbackRate 可能被重置，旧版只有前台分支
            // 有这行，后台恢复的歌悄悄变回 1.0x
            try { audio.playbackRate = playbackRate; } catch(e) {}
            if (_lockVerifyPending) {
                // 【v2.9.9】playing 已到达 = 元素真实开始渲染：先恢复锁屏状态与时钟走动，
                // 给用户"已按上"的即时反馈（旧版验证期间锁屏纹丝不动，用户以为没按上又连按，
                // 反复重入打断阶梯 —— "锁屏要按好几次播放才出声"的诱因之一）。假播结论仍由
                // 双采样兜底，万一判假继续降级时 playbackState 会被阶梯改回 paused
                try { navigator.mediaSession.playbackState = 'playing'; } catch(e) {}
                updateMediaPositionState();
                return;
            }
            // 【修复A5】后台自动下一首/线控切歌时也要同步锁屏播放状态与进度条
            try { navigator.mediaSession.playbackState = 'playing'; } catch(e) {}
            updateMediaPositionState();
            return;
        }

        dbg('event:playing', 'foreground-confirmed');
        clearTimeout(_lockPlayWatchdogTimer);
        _isResumingFromLock = false;
        _lastLockPlayFailed = false;
        _lockVerifyPending = false;
        _lockLadderActive = false;   // 【v2.9.9】前台已真实出声：锁屏阶梯使命结束
        _clearLockNudge();
        try { audio.playbackRate = playbackRate; } catch(e) {} // 【修复A2】iOS 切歌后倍速可能被重置
        try { navigator.mediaSession.playbackState = 'playing'; } catch(e) {}
        updateMediaPositionState();
    });
    audio.addEventListener('ended',  function() {
        // v2.6.0：单句循环 ended 兑底（末句 end 与 duration 贴合时，最后几次 timeupdate 可能落在触发窗口外）
        if (_subLoopMax !== 0 && _trackSub && _trackSub.cues.length && _subActiveIdx >= 0 && _subActiveIdx < _trackSub.cues.length &&
            (abA === null || abB === null) && !_subShadowWaiting) {
            var _endCue = _trackSub.cues[_subActiveIdx];
            // 【v2.9.6】末句贴尾校验：只有末句 end 贴近 duration 时 ended 兜底才有意义
            //（timeupdate 粒度可能错过句尾触发窗口）。末句之后还有片尾音乐/留白
            //（如 cue.end=113s、duration=123s）时，用户拖到片尾后 seeked 已把
            // _subLoopCount 清零、_subLoopTick 也放行到了曲尾 —— 旧版兜底不看
            // cue.end 是否贴尾，看到计数为 0 就把播放拉回最后一句开头，永远播不完
            var _nearTrackEnd = !audio.duration || isNaN(audio.duration) || !isFinite(audio.duration) ||
                                (_endCue.end >= audio.duration - 0.5);
            if (_nearTrackEnd && (_subLoopMax < 0 || _subLoopCount + 1 < _subLoopMax)) {
                _subLoopCount++;
                _subLoopJumpTs = Date.now();   // 【v2.7.0】标记循环跳转，seeked 不误清计数
                _shadowJumpTo(_endCue.start, true);
                return;
            } else {
                _subLoopCount = 0;
            }
        }
        clearMediaSession();
        var _endedKey = _currentTrackOrigUrl || audio.src;
        // 【需求2】播完保留“已听完”：写入 completed 标记，目录里不再退回“未听过”
        _markTrackCompleted(_endedKey);
        try { delete progressDB[_endedKey]; localStorage.setItem('audio_progress_v2', JSON.stringify(progressDB)); } catch(e) {}
        // 【v2.9.1】会话里的 trackTime 一并归零："播完即停"后重开 App 不再从结尾恢复
        //（旧版 pause 先把近末尾的 currentTime 存进会话，ended 只清了 progressDB）
        try {
            var _sesRaw = localStorage.getItem(_SESSION_KEY);
            if (_sesRaw) {
                var _ses = JSON.parse(_sesRaw);
                if (_ses && _ses.trackUrl === _endedKey) {
                    _ses.trackTime = 0; _ses.ts = Date.now();
                    localStorage.setItem(_SESSION_KEY, JSON.stringify(_ses));
                }
            }
        } catch(e) {}
        _updateLearningBadges();

        // 【新增】"播完即停"：本曲结束后不再继续播放（忽略单曲/列表循环）
        if (_stopAfterTrack) {
            _stopAfterTrack = false;
            _updateTimerBtnUI();
            document.getElementById('iconPlay').style.display  = 'block';
            document.getElementById('iconPause').style.display = 'none';
            showToast('🌙 已播完，自动停止');
            return;
        }

        if (currentTrackIndex < 0) {
            if (_currentTrackOrigUrl) {
                audio.currentTime = 0;
                safePlay();
            } else {
                document.getElementById('iconPlay').style.display  = 'block';
                document.getElementById('iconPause').style.display = 'none';
            }
            return;
        }
        if (playMode === 'single') { playTrack(currentTrackIndex); }
        else { playNext(); }
    });
    audio.addEventListener('timeupdate', onTU);
    audio.addEventListener('durationchange', function() {
        if (audio.duration && !isNaN(audio.duration) && isFinite(audio.duration)) {
            document.getElementById('trackTime').textContent = fmtTime(audio.currentTime) + ' / ' + fmtTime(audio.duration);
            updateAudioInfo();
            updateMediaPositionState(); // 立即同步锁屏进度
        }
    });
    audio.addEventListener('loadedmetadata', function() {
        if (audio.duration && !isNaN(audio.duration) && isFinite(audio.duration)) {
            document.getElementById('trackTime').textContent = fmtTime(audio.currentTime) + ' / ' + fmtTime(audio.duration);
            updateAudioInfo();
            updateMediaPositionState(); // 立即同步锁屏进度
            _renderBookmarkDots();      // v2.5.0：难点书签可视化
            _updateABBand();            // v2.5.0：A-B 区间可视化
            _updateSubTimeline(true);   // v2.6.0：元数据就绪后立即定位当前句
        }
    });
    // v2.6.0：拖动进度条/点击字幕跳句后，重新计算当前字幕句
    audio.addEventListener('seeked', function() {
        // 【v2.7.0·P2-4.2】用户拖动/点击跳句 → 归零单句循环计数（循环跳转触发的 seek 除外）
        if (Date.now() - _subLoopJumpTs > 500) _subLoopCount = 0;
        _updateSubTimeline(true);
    });

    // 【修复D4】已删除与 timeupdate 重复的 200ms 轮询定时器，减少后台耗电
}

var _lastPosStateUpdate = 0;
function onTU() {
    if (!audio.duration || isNaN(audio.duration)) return;
    if (document.visibilityState === 'hidden') {
        var _dbgNow = Date.now();
        if (!onTU._lastDbg || _dbgNow - onTU._lastDbg > 1000) {
            onTU._lastDbg = _dbgNow;
            dbg('timeupdate');
        }
    }
    if (!isDraggingSlider) {
        var pct = (audio.currentTime / audio.duration) * 100;
        slider.value = pct;
        setFill(pct);
        document.getElementById('trackTime').textContent = fmtTime(audio.currentTime) + ' / ' + fmtTime(audio.duration);
    }
    _updateABBand();
    if (abA !== null && abB !== null && audio.currentTime >= abB) {
        if (_shadowPauseSec > 0 && !_abShadowWaiting) {
            // 跟读（Shadowing）模式：到 B 点先停顿几秒供跟读，再回 A 点继续
            _abShadowWaiting = true;
            audio.pause();
            // 【v2.7.0·P2-4.1】句柄统一管理：手动暂停/跳转时可取消，杜绝“幽灵续播”
            clearTimeout(_abShadowTimer);
            _abShadowTimer = setTimeout(function() {
                _abShadowTimer = null;
                if (!_abShadowWaiting) return;
                _abShadowWaiting = false;
                if (abA === null) return; // 等待期间 A-B 已被重置
                try { audio.currentTime = abA; } catch(e) {}
                safePlay();
            }, _shadowPauseSec * 1000);
        } else if (!_abShadowWaiting) {
            audio.currentTime = abA;
        }
    }

    _subLoopTick();          // v2.6.0：单句循环（A-B 完整激活时自动让位）
    _updateSubTimeline();    // v2.6.0：字幕时间轴同步
    if (_isSubSheetOpen()) _updateSubCtrlUI();   // v2.9.1：字幕面板时间显示随播放刷新

    var now = Date.now();
    if (now - _lastPosStateUpdate > 5000) {
        _lastPosStateUpdate = now;
        if (!audio.paused) {
            updateMediaPositionState();
        }
    }
}

/* ==================================================================
 * v2.6.0 键盘快捷键（桌面端）：
 *   空格 = 播放/暂停        ←/→ = 快退/快进（用当前精听步长）
 *   ↑/↓  = 上一曲/下一曲     A = 设A点   B = 设B点   R = 清除A-B
 *   L = 开关字幕面板         S = 切换单句循环
 *   Esc = 逐层关闭弹窗
 * 输入框聚焦时全部失效，避免打字误触
 * ================================================================== */
function _setupKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        var ae = document.activeElement;
        var tag = (ae && ae.tagName) || '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (ae && ae.isContentEditable)) return;

        var k = e.key;
        if (k === 'Escape') {
            if (_closeTopLayer()) e.preventDefault();
            return;
        }
        // 全屏弹窗打开时（字幕面板除外）不响应播放类快捷键
        if (_anyBlockingSheetOpen() && !_isSubSheetOpen()) return;

        switch (k) {
            case ' ':
                e.preventDefault();
                togglePlay();
                break;
            case 'ArrowLeft':
                e.preventDefault();
                seekRelative(-_seekStep);
                break;
            case 'ArrowRight':
                e.preventDefault();
                seekRelative(_seekStep);
                break;
            case 'ArrowUp':
                e.preventDefault();
                playPrev();
                break;
            case 'ArrowDown':
                e.preventDefault();
                playNext();
                break;
            case 'a': case 'A':
                if (abA === null) { abA = audio.currentTime || 0; _updateABBtnUI(); _updateABBand(); showToast('A点已设置 ' + fmtTime(abA)); }
                else showToast('A点已存在，按 B 设终点 / R 清除');
                break;
            case 'b': case 'B':
                if (abA === null) { showToast('请先按 A 设起点'); }
                else if (abB === null) {
                    abB = audio.currentTime || 0;
                    if (abB <= abA + 1) { abB = null; showToast('B点须在A点1秒之后'); return; }
                    try { audio.currentTime = abA; } catch(e2) {}
                    _updateABBtnUI(); _updateABBand();
                    showToast('B点已设置，开始循环');
                } else showToast('A-B 循环中，按 R 清除');
                break;
            case 'r': case 'R':
                if (abA !== null || abB !== null) { resetAB(); showToast('已清除 A-B'); }
                break;
            case 'l': case 'L':
                if (_isSubSheetOpen()) closeSubSheet();
                else _openSubPanel();
                break;
            case 's': case 'S':
                cycleSubLoop();
                break;
        }
    });
}

// 当前是否有遮罩型弹窗打开（快捷键让位，Esc 除外）
function _anyBlockingSheetOpen() {
    var ids = ['speedSheet', 'sharePickerSheet', 'backupSheet', 'partialExportSheet',
               'playlistModal', 'bmSheet', 'cmSheet', 'statsSheet', 'subSheet'];
    for (var i = 0; i < ids.length; i++) {
        var el = document.getElementById(ids[i]);
        if (!el) continue;
        if (el.style.display === 'flex' || el.style.display === 'block' ||
            el.className.indexOf('open') > -1) return true;
    }
    return false;
}

// Esc 逐层关闭（小弹窗优先）
function _closeTopLayer() {
    var chain = [
        { id: 'partialExportSheet', fn: function() { closePartialExport(); } },
        { id: 'backupSheet',        fn: function() { closeBackupSheet(); } },
        { id: 'sharePickerSheet',   fn: function() { closeSharePicker(); } },
        { id: 'speedSheet',         fn: function() { closeSpeedSheet(); } },
        { id: 'playlistModal',      fn: function() { closePlaylistModal(); } },
        { id: 'bmSheet',            fn: function() { closeBookmarkSheet(); } },
        { id: 'cmSheet',            fn: function() { closeCacheManager(); } },
        { id: 'subSheet',           fn: function() { closeSubSheet(); } },
        { id: 'statsSheet',         fn: function() { closeStats(); } }
    ];
    for (var i = 0; i < chain.length; i++) {
        var el = document.getElementById(chain[i].id);
        if (!el) continue;
        if (el.style.display === 'flex' || el.style.display === 'block' || el.className.indexOf('open') > -1) {
            chain[i].fn();
            return true;
        }
    }
    if (typeof closeCtxMenu === 'function') { closeCtxMenu(); return true; }
    return false;
}

/* ==================================================================
 * v2.6.0 字幕系统
 * 支持 LRC / SRT / ASS 三种格式；同名文件自动匹配（目录索引优先，
 * 惯例探测兜底）；文本经 SW 自动落入 IDB subtitles store 实现离线；
 * 底部字幕条 + 全屏面板滚动高亮 + 单句循环×N（含跟读停顿联动）。
 * ================================================================== */

// ---- 工具：统一字幕 key（与 SW 端解码 key 对齐，杜绝编码/未编码双份存储） ----
function _subKey(url) {
    try { return decodeURIComponent(url); } catch(e) { return url; }
}

// ---- 编码探测：BOM → 严格 UTF-8 → GBK → 容错 UTF-8 ----
function _decodeSubBuffer(buf) {
    try {
        if (buf.length >= 3 && buf[0] === 0xEF && buf[1] === 0xBB && buf[2] === 0xBF) {
            return new TextDecoder('utf-8').decode(buf.slice(3));
        }
        if (buf.length >= 2 && buf[0] === 0xFF && buf[1] === 0xFE) {
            return new TextDecoder('utf-16le').decode(buf.slice(2));
        }
        if (buf.length >= 2 && buf[0] === 0xFE && buf[1] === 0xFF) {
            return new TextDecoder('utf-16be').decode(buf.slice(2));
        }
    } catch(e) {}
    try { return new TextDecoder('utf-8', { fatal: true }).decode(buf); } catch(e) {}
    try { return new TextDecoder('gbk').decode(buf); } catch(e) {}
    try { return new TextDecoder('utf-8').decode(buf); } catch(e) { return ''; }
}

// ---- LRC 解析：[mm:ss.xx]文本，支持一行多时间标签 / [offset:±ms] / <>增强标签 ----
function _parseLRC(text) {
    var cues = [], offsetMs = 0;
    var lines = String(text).split(/\r?\n/);
    var tagRe = /\[(\d{1,3}):(\d{1,2})(?:[.:](\d{1,3}))?\]/g;   // v2.7.0：分钟放宽至 3 位，支持 >99 分钟长音频
    for (var i = 0; i < lines.length; i++) {
        var line = lines[i].trim();   // 【v2.9.5】行首缩进的 LRC 行（如 "  [00:01.00]hello"）
        // 不再被“标签必须连续前置”检查整行丢弃
        var om = /^\s*\[offset:\s*([+-]?\d+)\s*\]/i.exec(line);
        if (om) { offsetMs = parseInt(om[1], 10); continue; }
        tagRe.lastIndex = 0;
        var times = [], m, lastEnd = 0;
        while ((m = tagRe.exec(line)) !== null) {
            if (m.index !== lastEnd) break;   // 标签必须连续前置
            var min  = parseInt(m[1], 10);
            var sec  = parseInt(m[2], 10);
            var frac = 0;
            if (m[3]) {
                var fs = m[3];
                frac = parseInt(fs.length === 1 ? fs + '00' : (fs.length === 2 ? fs + '0' : fs), 10) / 1000;
            }
            times.push(min * 60 + sec + frac);
            lastEnd = tagRe.lastIndex;
        }
        if (!times.length) continue;
        var raw = line.slice(lastEnd);
        // 剥离 <> 增强标签（如 <00:12.34>）
        raw = raw.replace(/<[^>]*>/g, '').trim();
        for (var k = 0; k < times.length; k++) {
            cues.push({ start: times[k], end: -1, text: raw });
        }
    }
    if (cues.length < 1) return null;
    cues.sort(function(a, b) { return a.start - b.start; });
    // offset：正值=整体提前（LRC 通行实现）
    if (offsetMs) {
        var off = offsetMs / 1000;
        // 【v2.9.5】减完偏移钳制 >= 0：大偏移会把前几句 start 拖成负数，
        // 末句 end 逐层传染后 A-B / 进度条 / 句循环窗口全部错乱
        for (var j = 0; j < cues.length; j++) cues[j].start = Math.max(0, cues[j].start - off);
    }
    // 【v2.8.0·双语】相同时间标签的多行（英/中各一行）合并为一个 cue：
    // 一个 cue 的 lines 含中英两行，字幕条与面板均"一行英文、一行中文"分行显示
    var merged = [];
    for (var mi = 0; mi < cues.length; mi++) {
        var mc = cues[mi];
        var lastM = merged[merged.length - 1];
        if (lastM && Math.abs(lastM.start - mc.start) < 0.03 && lastM.text !== mc.text) {
            lastM.text += '\n' + mc.text;
        } else {
            merged.push({ start: mc.start, end: -1, text: mc.text });
        }
    }
    cues = merged;
    // 无结束时间：end = 下一句 start；末句给 5 秒
    for (var n = 0; n < cues.length; n++) {
        cues[n].end = (n + 1 < cues.length) ? cues[n + 1].start : cues[n].start + 5;
        if (cues[n].end <= cues[n].start) cues[n].end = cues[n].start + 0.5;
    }
    if (cues[0].start > 0 && cues[0].start < 0.25) cues[0].start = 0;
    return { fmt: 'lrc', cues: _postProcessCues(cues) };
}

// 【v2.9.5】SRT/ASS 同时间戳双语合并（对齐 _parseLRC 的合并语义）：
// 双语字幕的常见形态是英/中各一块、时间戳相同；旧版只按 start 排序，
// 二分查找永远只命中后一块，前一块语言被整句吞掉。起止都在容差内才合并
//（容差外的紧密相邻句，如逐词字幕，不误合）；文本完全相同则去重。
function _mergeSameStartCues(cues) {
    if (!cues || cues.length < 2) return cues;
    var merged = [];
    for (var i = 0; i < cues.length; i++) {
        var c = cues[i];
        var last = merged[merged.length - 1];
        if (last && Math.abs(last.start - c.start) < 0.03 && Math.abs(last.end - c.end) < 0.5) {
            if (last.text !== c.text) {
                last.text += '\n' + c.text;
                if (c.end > last.end) last.end = c.end;
            }
        } else {
            merged.push(c);
        }
    }
    return merged;
}

// ---- SRT 解析：序号行(可省) + 时间行 + 多行文本 ----
function _parseSRT(text) {
    var cues = [];
    var blocks = String(text).split(/\r?\n\s*\r?\n/);
    var tRe = /(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})\s*-->\s*(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})/;
    for (var i = 0; i < blocks.length; i++) {
        var lines = blocks[i].split(/\r?\n/).filter(function(l) { return l.trim() !== ''; });
        if (!lines.length) continue;
        var ti = 0;
        if (!tRe.test(lines[0])) {              // 第一行是序号
            ti = 1;
            if (ti >= lines.length || !tRe.test(lines[ti])) continue;
        }
        var m = tRe.exec(lines[ti]);
        if (!m) continue;
        var start = (+m[1]) * 3600 + (+m[2]) * 60 + (+m[3]) + (+m[4]) / (m[4].length === 2 ? 100 : (m[4].length === 1 ? 10 : 1000));
        var end   = (+m[5]) * 3600 + (+m[6]) * 60 + (+m[7]) + (+m[8]) / (m[8].length === 2 ? 100 : (m[8].length === 1 ? 10 : 1000));
        var txtLines = [];
        for (var k = ti + 1; k < lines.length; k++) {
            var t = lines[k].replace(/<[^>]+>/g, '').replace(/\{[^}]*\}/g, '').trim();
            if (t) txtLines.push(t);
        }
        if (!txtLines.length) continue;
        if (end <= start) end = start + 1;
        cues.push({ start: start, end: end, text: txtLines.join('\n') });   // v2.8.0：保留多行（双语 cue 逐行渲染）
    }
    if (!cues.length) return null;
    cues.sort(function(a, b) { return a.start - b.start; });
    cues = _mergeSameStartCues(cues);   // 【v2.9.5】同时间戳双语块合并，防前一块被二分查找吞掉
    return { fmt: 'srt', cues: _postProcessCues(cues) };
}

// ---- ASS/SSA 解析：[Events] 段 Format 行定义字段序，Dialogue 行取文本 ----
function _parseASS(text) {
    var cues = [];
    var lines = String(text).split(/\r?\n/);
    var fmtFields = null, inEvents = false;
    var tRe = /(\d+):(\d{2}):(\d{2})[.,](\d{1,2})/;
    for (var i = 0; i < lines.length; i++) {
        var line = lines[i].trim();
        if (line.charAt(0) === '[') {
            inEvents = /^\[events\]$/i.test(line);
            continue;
        }
        if (!inEvents) continue;
        var fm = /^format\s*:\s*(.+)$/i.exec(line);
        if (fm) {
            fmtFields = fm[1].split(',').map(function(s) { return s.trim().toLowerCase(); });
            continue;
        }
        if (fmtFields === null) continue;
        var dm = /^dialogue\s*:\s*(.*)$/i.exec(line);
        if (!dm) continue;
        var parts = dm[1].split(',');
        if (parts.length < fmtFields.length) continue;
        var textIdx = fmtFields.indexOf('text');
        if (textIdx < 0) textIdx = fmtFields.length - 1;
        // Text 之后的内容（可能含逗号）全部还原
        var txt = parts.slice(textIdx).join(',');
        var sIdx = fmtFields.indexOf('start');
        var eIdx = fmtFields.indexOf('end');
        if (sIdx < 0 || eIdx < 0) continue;
        var sm = tRe.exec(parts[sIdx]);
        var em = tRe.exec(parts[eIdx]);
        if (!sm || !em) continue;
        var start = (+sm[1]) * 3600 + (+sm[2]) * 60 + (+sm[3]) + (+sm[4]) / (sm[4].length === 1 ? 10 : 100);
        var end   = (+em[1]) * 3600 + (+em[2]) * 60 + (+em[3]) + (+em[4]) / (em[4].length === 1 ? 10 : 100);
        // 剥特效标签 {\...}；\N 保留为换行（v2.8.0：双语逐行渲染），空白清洗交给 _postProcessCues
        txt = txt.replace(/\{[^}]*\}/g, '').replace(/\\[Nn]/g, '\n');
        if (!txt.replace(/\s/g, '')) continue;
        if (end <= start) end = start + 1;
        cues.push({ start: start, end: end, text: txt });
    }
    if (!cues.length) return null;
    cues.sort(function(a, b) { return a.start - b.start; });
    cues = _mergeSameStartCues(cues);   // 【v2.9.5】同时间戳 Dialogue 双语行合并
    return { fmt: 'ass', cues: _postProcessCues(cues) };
}

// ===== v2.8.0 双语字幕支持 =====
// 判断一行是否中文行（含汉字即视为中文）
function _isZhLine(s) {
    return /[\u4e00-\u9fff\u3400-\u4dbf]/.test(String(s || ''));
}
// 单行内中英分隔拆分：仅当分隔符两侧一侧含中文、另一侧不含时才拆（防误拆英文句内 " / "）
function _splitBilingualLine(s) {
    var m = /^(.+?)\s*(?:\/|／|\||｜|——)\s*(.+)$/.exec(String(s));
    if (m) {
        var aZh = _isZhLine(m[1]), bZh = _isZhLine(m[2]);
        if (aZh !== bZh) return [m[1].trim(), m[2].trim()];
    }
    return [s];
}
// 行序统一：非中文行在上（英文为精听主体），中文行在下
function _orderCueLines(lines) {
    var main = [], zh = [];
    for (var i = 0; i < lines.length; i++) {
        if (_isZhLine(lines[i])) zh.push(lines[i]); else main.push(lines[i]);
    }
    return main.concat(zh);
}
// cue 统一后处理：text 按 \n 拆行 → 逐行清洗 → 单行中英分隔再拆 → 行序 → 生成 cue.lines
function _postProcessCues(cues) {
    for (var i = 0; i < cues.length; i++) {
        var raws = String(cues[i].text || '').split(/\n/);
        var lines = [];
        for (var k = 0; k < raws.length; k++) {
            var r = raws[k].replace(/\s+/g, ' ').trim();
            if (!r) continue;
            var sp = _splitBilingualLine(r);
            for (var j = 0; j < sp.length; j++) lines.push(sp[j]);
        }
        cues[i].lines = _orderCueLines(lines);
        cues[i].text  = lines.join('\n');
        if (!cues[i].lines.length) { cues[i].lines = ['· · ·']; cues[i].text = '· · ·'; }
    }
    return cues;
}

// ---- 格式自动识别 ----
function _parseSubtitle(text) {
    if (!text) return null;
    var t = String(text);
    if (/\[events\]/i.test(t) || /^dialogue\s*:/im.test(t)) return _parseASS(t);
    if (t.indexOf('-->') > -1) return _parseSRT(t);
    if (/\[\d{1,3}:\d{1,2}(?:[.:]\d{1,3})?\]/.test(t)) return _parseLRC(t);
    return null;
}

// ---- 同名字幕候选：目录索引优先 → lrc/srt/ass 惯例探测 ----
function _subtitleCandidates(trackUrl, trackName) {
    var cands = [];
    var dirUrl = trackUrl.slice(0, trackUrl.lastIndexOf('/') + 1);
    var base = '';
    if (trackName) {
        base = trackName.replace(/\.[^.]+$/, '');
    } else {
        try { base = decodeURIComponent(trackUrl.split('/').pop() || '').replace(/\.[^.]+$/, ''); }
        catch(e) { base = (trackUrl.split('/').pop() || '').replace(/\.[^.]+$/, ''); }
    }
    if (base) {
        // v2.8.0：目录索引可能是多字幕数组（含 .zh / .en 等语言后缀变体），
        // 与 parseDirectoryJSON 同源同序（无后缀优先，lrc > srt > ass），全部收进候选（去重），猜词探测殿后
        // 【v2.9.15】目录索引只代表“正在浏览的目录”：跨目录播放（播 A 目录、
        // 浏览切到 B 目录）时会串配 B 目录的同名字幕 —— 先按解码后目录前缀
        // 过滤，只保留与 trackUrl 同目录的条目，其余交给下方同目录猜词候选
        var knownList = _matchSubUrlsForBase(base);
        var dirDec = '';
        try { dirDec = decodeURIComponent(dirUrl); } catch(e) { dirDec = dirUrl; }
        for (var q = 0; q < knownList.length; q++) {
            var ku = knownList[q];
            if (cands.indexOf(ku) >= 0) continue;
            var kuSlash = String(ku).lastIndexOf('/');
            var kuDec = '';
            try { kuDec = decodeURIComponent(String(ku).slice(0, kuSlash + 1)); } catch(e) { kuDec = String(ku).slice(0, kuSlash + 1); }
            if (dirDec && kuDec !== dirDec) continue;
            cands.push(ku);
        }
        for (var i = 0; i < SUBTITLE_EXTS.length; i++) {
            var u = dirUrl + base + '.' + SUBTITLE_EXTS[i];
            if (cands.indexOf(u) < 0) cands.push(u);
        }
    }
    return cands;
}

// ---- v2.7.0：按 URL 找当前浏览目录里已索引的音频条目（含 dirIndexed/subUrl 元数据） ----
function _findTrackItemByUrl(url, browseOnly) {
    for (var i = 0; i < browseAudioList.length; i++) {
        if (browseAudioList[i].url === url && browseAudioList[i].dirIndexed) return browseAudioList[i];
    }
    // 【v2.9.15】跨目录播放兑底（browseOnly 时跳过）：播放目录 A、浏览切到 B 后，
    // 播放队列 playList 里仍持有 A 的条目对象（slice 浅拷贝，带着 dirIndexed 与
    // subUrls 元数据）—— 旧版查无此曲即退回猜词候选，可能把 B 目录的同名字幕
    // 错配给 A 的音频；恢复会话的队列条目同样因此拿到正确 subUrls
    if (!browseOnly) {
        for (var j = 0; j < playList.length; j++) {
            if (playList[j] && playList[j].url === url && playList[j].dirIndexed) return playList[j];
        }
    }
    return null;
}

/* 【v2.9.15】无字幕状态统一收尾：底部字幕条收起之外，全屏面板的标题与句子
   列表也要同步清空 —— 字幕面板开着时切到无字幕曲目，旧版只收起字幕条，
   面板里仍显示上一首歌的标题与全部句子 */
function _setSubStateNone() {
    _subBarState = 'none';
    _renderSubBarText();
    var tt = document.getElementById('subTrackTitle');
    if (tt) tt.textContent = '';
    if (_isSubSheetOpen()) _renderSubSheetList();
}

// ---- 播放切歌入口：重置状态并开始探测 ----
function _loadSubtitleForTrack(trackUrl, trackName, forceProbe) {
    _subAbortSeq++;
    _trackSub = null;
    _subActiveIdx = -1;
    _subLoopCount = 0;
    _trackSubCandidates = [];   // v2.8.0：切歌清空候选（下方按目录索引重新收集）
    _trackSubIdx = -1;
    _trackSubCandBase = _subTagBaseOf(trackName, trackUrl);   // 【v2.9.14】字幕类型标签提取基准
    _updateSubSwitchUI();
    _clearSubShadowTimer();   // 【v2.7.0·P2-4.1】切歌清掉待执行的跟读停顿
    if (!_subEnabled) {
        _subBarState = 'off';
        _renderSubBarText();
        return;
    }
    // 【v2.7.0·P1-3.1】目录索引可靠且非手动重试时：
    //   · 有同名字幕 → 只请求这 1 个确定存在的 URL
    //   · 目录无字幕 → 直接置无字幕状态（0 次 404 探测，批量缓存 N 首省下 3N 次无效请求）
    // 仅 forceProbe（v2.9.0 起由 💬 字幕开关重新打开触发）或未索引曲目（收藏夹/恢复会话）才全量猜词
    var cands;
    var it = _findTrackItemByUrl(trackUrl);
    if (!forceProbe && it && it.dirIndexed) {
        // v2.8.0：目录索引的多个同名字幕全部进候选（默认取优先级最高的 1 个，面板内可随时切换）
        var subList = (it.subUrls && it.subUrls.length) ? it.subUrls : (it.subUrl ? [it.subUrl] : []);
        if (!subList.length) {
            _setSubStateNone();   // 【v2.9.15】无字幕收尾：面板标题/列表同步清空
            return;
        }
        cands = subList.slice();
    } else {
        cands = _subtitleCandidates(trackUrl, trackName);
    }
    cands = _applySubDefaultOrder(cands, trackName, trackUrl);   // 【v2.9.14】"默认字幕类型"命中的候选提到最前
    _trackSubCandidates = cands.slice();   // v2.8.0：记录全部候选（切换字幕用）
    _trackSubIdx = -1;
    // 内存缓存快速路径：上一首播过的字幕直接复用
    for (var i = 0; i < cands.length; i++) {
        if (_subTextCache[cands[i]]) {
            _applySubtitle(cands[i], _subTextCache[cands[i]]);
            return;
        }
    }
    _subBarState = 'loading';
    _renderSubBarText();
    if (!cands.length) { _setSubStateNone(); return; }   // 【v2.9.15】无字幕收尾
    _probeNextSubtitle(cands, 0, _subAbortSeq);
}

// ---- 逐候选探测：fetch（SW 自动查/写 IDB 字幕库）→ 解析 → 应用 ----
function _probeNextSubtitle(cands, idx, seq) {
    if (seq !== _subAbortSeq) return;   // 已切歌，丢弃过期结果
    if (idx >= cands.length) {
        _setSubStateNone();   // 【v2.9.15】全部候选探测失败：面板同样要清干净
        return;
    }
    var url = cands[idx];
    fetch(_toNetworkUrl(url), { mode: 'cors', credentials: 'omit' })   // v2.7.0：按段编码防 ? # 截断
        .then(function(res) {
            if (!res.ok) return Promise.reject(new Error('HTTP ' + res.status));
            var len = parseInt(res.headers.get('Content-Length') || '0', 10);
            if (len > 524288) return Promise.reject(new Error('too large'));   // >512KB 不当作字幕
            return res.arrayBuffer().then(function(buf) {
                if (buf.byteLength > 524288) return Promise.reject(new Error('too large'));
                _noteSubSize(url, buf.byteLength);
                var decoded = _decodeSubBuffer(buf);
                var parsed = _parseSubtitle(decoded);
                if (!parsed || !parsed.cues.length) return Promise.reject(new Error('parse fail'));
                return parsed;
            });
        })
        .then(function(parsed) {
            if (seq !== _subAbortSeq) return;
            _subTextCache[url] = parsed;
            _applySubtitle(url, parsed);
        })
        .catch(function() {
            _probeNextSubtitle(cands, idx + 1, seq);
        });
}

function _applySubtitle(url, parsed) {
    _trackSub = { url: url, fmt: parsed.fmt, cues: parsed.cues };
    _subBarState = 'ok';
    _subActiveIdx = -1;
    _subLoopCount = 0;
    _trackSubIdx = _trackSubCandidates.indexOf(url);   // v2.8.0：记录当前字幕下标
    _renderSubBarText();
    var tt = document.getElementById('subTrackTitle');
    if (tt) {
        var nm = '';
        try { nm = decodeURIComponent(_trackSub.url.split('/').pop() || ''); } catch(e) { nm = _trackSub.url.split('/').pop() || ''; }
        var multi = _trackSubCandidates.length > 1 ? ('（' + (_trackSubIdx + 1) + '/' + _trackSubCandidates.length + '）') : '';
        tt.textContent = nm + ' · ' + parsed.cues.length + ' 句' + multi;
    }
    _updateSubSwitchUI();
    var _ssEl = document.getElementById('subSwitchSheet');   // 【v2.9.14】选择器开着：✓/序号重刷（setSubDefaultType 异步切换落地后保持同步）
    if (_ssEl && _ssEl.className.indexOf('open') > -1) _renderSubSwitchSheet();
    if (_isSubSheetOpen()) _renderSubSheetList();
    _updateSubTimeline(true);
}

// v2.8.0：字幕面板"切换字幕"按钮（多候选时才显示）
// 【v2.9.6】emoji 改为 🔀：与新增的"🔄 刷新"按钮区分
// 【v2.9.14】①有字幕即可见（≥1，入口直达选择器，不再只在多候选时出现）；
//           ②文案带类型标签（原文 / eng / chs / engchs …），不再只有盲序号
function _updateSubSwitchUI() {
    var b = document.getElementById('subSwitchBtn');
    if (!b) return;
    if (_trackSubCandidates.length >= 1 && _subBarState === 'ok') {
        b.style.display = '';
        var cur = (_trackSubIdx >= 0 && _trackSubCandidates[_trackSubIdx]) ? _trackSubCandidates[_trackSubIdx] : _trackSubCandidates[0];
        var tag = _subTagForUrl(cur, _trackSubCandBase) || '原文';
        if (tag.length > 8) tag = tag.slice(0, 8) + '…';
        b.textContent = '🔀 ' + tag + (_trackSubCandidates.length > 1 ? (' ' + (_trackSubIdx < 0 ? 1 : _trackSubIdx + 1) + '/' + _trackSubCandidates.length) : '');
    } else {
        b.style.display = 'none';
    }
}

// v2.8.0：切换到当前曲目的其他字幕文件（循环切换；内存缓存命中秒切，未缓存才走网络）
function switchSubTrack(delta) {
    if (!_trackSubCandidates.length) return;
    if (_trackSubCandidates.length < 2) { showToast('该曲目只找到 1 个字幕文件'); return; }
    var ni = ((_trackSubIdx < 0 ? 0 : _trackSubIdx) + (delta || 1) + _trackSubCandidates.length) % _trackSubCandidates.length;
    switchSubTrackTo(_trackSubCandidates[ni]);
}

// 【v2.9.14】按 URL 直达切换（字幕选择器点选用）：内存缓存命中秒切，未缓存走网络；
// 失败保持现有字幕不清空，但前移 _trackSubIdx（下轮循环不再卡死在坏候选上）。
// keepSheet=true：切换完成后不关闭选择器（setSubDefaultType 内部重选用；点行切换默认关闭）
function switchSubTrackTo(url, keepSheet) {
    if (!url) return;
    var nm = '';
    try { nm = decodeURIComponent(url.split('/').pop() || ''); } catch(e) { nm = url.split('/').pop() || ''; }
    if (_trackSub && _subBarState === 'ok' && _subKey(_trackSub.url) === _subKey(url)) {
        showToast('当前正是：' + nm);
        if (!keepSheet) closeSubSwitchSheet();
        return;
    }
    // 【v2.9.15】竞态序号：本次切换起，此前在途的探测/刷新/切换请求全部作废
    //（旧版慢请求回来会把切歌前/用户已放弃的字幕覆盖到新状态上）。
    // 同步缓存分支也必须递增：内存秒切后，初始探测的在途请求同样不得再回写
    var seq = ++_subAbortSeq;
    var cached = _subTextCache[url];
    if (cached) {
        _applySubtitle(url, cached);
        showToast('已切换：' + nm);
        if (!keepSheet) closeSubSwitchSheet();
        return;
    }
    _subBarState = 'loading';
    _renderSubBarText();
    _fetchParseSub(url)
        .then(function(parsed) {
            if (seq !== _subAbortSeq) return;   // 【v2.9.15】期间切歌/再切换：丢弃，不覆盖新状态
            _subTextCache[url] = parsed;
            _applySubtitle(url, parsed);
            showToast('已切换：' + nm);
            if (!keepSheet) closeSubSwitchSheet();
        })
        .catch(function() {
            if (seq !== _subAbortSeq) return;   // 【v2.9.15】过期失败不提示不回写状态
            // 【v2.9.16】_trackSubIdx 对齐“仍在显示”的字幕而非失败项：旧版这段是
            // 盲循环时代的“失败也前移”（v2.9.10 防下次切换仍选中坏候选卡死），
            // v2.9.14 起 🔀 为点选直达、每次点击都明确指定 URL，该顾虑不复存在；
            // 反而失败时把下标拨到失败项会让 🔀 按钮标签显示成失败字幕的类型/序号，
            // 与面板实际显示的字幕不一致（选择器 ✓ 因比对 _trackSub.url 本就准确）
            _trackSubIdx = _trackSub ? _trackSubCandidates.indexOf(_trackSub.url) : -1;
            // 【v2.9.16】状态回滚补齐：无 _trackSub（正常路径进不来）时退回 'none'，
            // 不再滞留在 'loading' 让底部字幕条永远转圈
            _subBarState = _trackSub ? 'ok' : 'none';
            _renderSubBarText();
            _updateSubSwitchUI();   // 【v2.9.11】切换按钮序号同步：旧版漏掉，按钮仍显示旧序号
            showToast('该字幕加载失败：' + nm);
        });
}

// 【v2.9.14】字幕拉取+解码+解析统一入口（切换 / 强制刷新共用）：
// forceReload → fetch({cache:'reload'})，SW 会绕过本地缓存直连服务器并覆写 IDB；
// SW 网络不可用回退缓存时带 X-Sub-Cache:fallback 头，据此 reject 由上层提示
function _fetchParseSub(url, forceReload) {
    var init = { mode: 'cors', credentials: 'omit' };
    if (forceReload) init.cache = 'reload';
    return fetch(_toNetworkUrl(url), init)
        .then(function(res) {
            if (!res.ok) return Promise.reject(new Error('HTTP ' + res.status));
            if (forceReload && res.headers && res.headers.get('X-Sub-Cache') === 'fallback') {
                return Promise.reject(new Error('offline-fallback'));
            }
            var len = parseInt(res.headers.get('Content-Length') || '0', 10);
            if (len > 524288) return Promise.reject(new Error('too large'));   // >512KB 不当作字幕
            return res.arrayBuffer();
        })
        .then(function(buf) {
            if (buf.byteLength > 524288) return Promise.reject(new Error('too large'));
            _noteSubSize(url, buf.byteLength);
            var parsed = _parseSubtitle(_decodeSubBuffer(buf));
            if (!parsed || !parsed.cues.length) return Promise.reject(new Error('parse fail'));
            return parsed;
        });
}

/* 【v2.9.14】字幕选择器（底部弹层）：
   · 上半区：当前曲目全部同名字幕（含 .eng / .chs / .engchs / 自定义后缀变体），
     点选直达切换（替代旧版只能盲循环的 🔀 按钮）
   · 下半区：默认字幕类型设置 —— 自动 / 原文（无后缀）/ 各变体标签，
     持久化到 localStorage(sub_default_type_v1)，新曲目自动选用 */
function openSubSwitchSheet() {
    var el = document.getElementById('subSwitchSheet');
    if (!el) return;
    if (!_trackSubCandidates.length) { showToast('当前曲目暂无字幕文件'); return; }
    _renderSubSwitchSheet();
    var ov = document.getElementById('subSwitchOverlay');
    if (ov) ov.classList.add('open');
    el.classList.add('open');
}
function closeSubSwitchSheet() {
    var el = document.getElementById('subSwitchSheet');
    if (!el) return;
    el.classList.remove('open');
    var ov = document.getElementById('subSwitchOverlay');
    if (ov) ov.classList.remove('open');
}
function _renderSubSwitchSheet() {
    var list = document.getElementById('subSwitchList');
    var dlist = document.getElementById('subDefaultList');
    var info = document.getElementById('subSwitchInfo');
    if (!list || !dlist) return;
    list.innerHTML = '';
    dlist.innerHTML = '';
    if (info) {
        var tn = (currentTrackIndex >= 0 && playList[currentTrackIndex]) ? playList[currentTrackIndex].name : '';
        info.textContent = (tn ? ('曲目：' + tn + ' · ') : '') + '共 ' + _trackSubCandidates.length + ' 个字幕文件';
    }
    var frag = document.createDocumentFragment();
    for (var i = 0; i < _trackSubCandidates.length; i++) {
        (function(idx) {
            var u = _trackSubCandidates[idx];
            var nm = '';
            try { nm = decodeURIComponent(u.split('/').pop() || ''); } catch(e) { nm = u.split('/').pop() || ''; }
            var tag = _subTagForUrl(u, _trackSubCandBase);
            var active = !!(_trackSub && _subKey(_trackSub.url) === _subKey(u));
            var row = document.createElement('div');
            row.className = 'bs-row';
            var mark = document.createElement('span');
            mark.className = 'bs-row-icon';
            mark.textContent = active ? '✓' : '·';
            row.appendChild(mark);
            var box = document.createElement('div');
            var l1 = document.createElement('div');
            l1.textContent = tag ? ('类型：' + tag) : '原文（无后缀）';
            var l2 = document.createElement('div');
            l2.className = 'bs-row-sub';
            l2.textContent = nm;
            box.appendChild(l1);
            box.appendChild(l2);
            row.appendChild(box);
            row.onclick = function() { switchSubTrackTo(u); };
            frag.appendChild(row);
        })(i);
    }
    list.appendChild(frag);
    // ---- 默认字幕类型选项：自动 / 原文（无后缀）/ 当前曲目出现的全部标签 ----
    var tags = [];
    for (var t = 0; t < _trackSubCandidates.length; t++) {
        var tg = _subTagForUrl(_trackSubCandidates[t], _trackSubCandBase);
        if (tags.indexOf(tg) < 0) tags.push(tg);
    }
    var dfrag = document.createDocumentFragment();
    var mkRow = function(key, label, sub) {
        var r = document.createElement('div');
        r.className = 'bs-row';
        var m = document.createElement('span');
        m.className = 'bs-row-icon';
        m.textContent = (_subDefaultType === key) ? '✓' : '○';
        r.appendChild(m);
        var bx = document.createElement('div');
        var a1 = document.createElement('div');
        a1.textContent = label;
        var a2 = document.createElement('div');
        a2.className = 'bs-row-sub';
        a2.textContent = sub;
        bx.appendChild(a1);
        bx.appendChild(a2);
        r.appendChild(bx);
        r.onclick = function() { setSubDefaultType(key); };
        dfrag.appendChild(r);
    };
    mkRow('auto',  '自动', '同名无后缀原文优先，其次按类型名排序');
    mkRow('exact', '原文（无后缀）', '主文件名.srt / .lrc / .ass');
    for (var k = 0; k < tags.length; k++) {
        if (tags[k] === '') continue;   // 无后缀已由"原文"档覆盖
        mkRow(tags[k], '类型：' + tags[k], '主文件名.' + tags[k] + '.srt 等同标签文件');
    }
    dlist.appendChild(dfrag);
}
// 【v2.9.14】设置默认字幕类型（选择器下半区）：持久化 + 切换列表按新默认重排；
// 当前曲目仍停在"默认档"时立即重选，用户已手动循环切换过则尊重当前选择（只影响后续新曲目）
function setSubDefaultType(t) {
    var v = String(t || 'auto');
    if (v !== 'auto' && v !== 'exact') v = v.toLowerCase();
    _subDefaultType = v;
    try { localStorage.setItem('sub_default_type_v1', v); } catch(e) {}
    var tu = _currentTrackOrigUrl || _latestPlayRequestUrl;
    if (tu && _subEnabled) {
        var tn = (currentTrackIndex >= 0 && playList[currentTrackIndex]) ? playList[currentTrackIndex].name : '';
        var it = _findTrackItemByUrl(tu);
        var cands = (it && it.dirIndexed && it.subUrls && it.subUrls.length) ? it.subUrls.slice() : _subtitleCandidates(tu, tn);
        cands = _applySubDefaultOrder(cands, tn, tu);
        if (cands.length) {
            var wasOnDefault = (_trackSubIdx <= 0);   // 重排前：用户是否停在"默认档"上
            _trackSubCandidates = cands.slice();      // 切换列表同步按新默认重排
            if (_trackSub) _trackSubIdx = _trackSubCandidates.indexOf(_trackSub.url);
            // 停在默认档 → 立即按新默认重选（不关闭选择器，✓ 标记随 _applySubtitle 自动重刷）；
            // 已手动循环切换过则尊重当前选择
            if (wasOnDefault && (!_trackSub || _subKey(cands[0]) !== _subKey(_trackSub.url))) switchSubTrackTo(cands[0], true);
        }
    }
    _renderSubSwitchSheet();
    _updateSubSwitchUI();
    showToast('默认字幕类型：' + (v === 'auto' ? '自动' : (v === 'exact' ? '原文（无后缀）' : v)));
}

// ---- 字幕大小记账（进 idb_size_map_v1，空间管理/删除联动用） ----
function _noteSubSize(url, bytes) {
    var k = _subKey(url);
    if (_idbSizeMap[k] && _idbSizeMap[k] >= bytes) return;   // 不覆盖更大值（防止 SW 回写前后的竞态）
    _idbSizeMap[k] = bytes;
    _scheduleSizeMapSave();   // v2.7.0：防抖落盘
}

// ---- 音频离线缓存成功后：静默预取同名字幕（SW 会存入 IDB，离线可用） ----
function _prefetchSubtitle(audioUrl) {
    if (!_subEnabled) return;
    // 【v2.8.0】目录索引的多个同名字幕全部预取（字幕都是小文件，离线后切换字幕也有数据）
    var it = _findTrackItemByUrl(audioUrl);
    var cands;
    if (it && it.dirIndexed) {
        if (!it.subUrls || !it.subUrls.length) return;
        cands = it.subUrls.slice();
    } else {
        cands = _subtitleCandidates(audioUrl, '');
    }
    cands = _applySubDefaultOrder(cands, it ? (it.name || '') : '', audioUrl);   // 【v2.9.14】默认类型命中者优先预取/挂载
    if (!cands.length) return;
    var tryOne = function(i) {
        if (i >= cands.length) return;
        fetch(_toNetworkUrl(cands[i]), { mode: 'cors', credentials: 'omit' })
            .then(function(res) {
                if (!res.ok) return Promise.reject(new Error('HTTP ' + res.status));
                return res.arrayBuffer().then(function(buf) {
                    if (buf.byteLength > 524288) return Promise.reject(new Error('too large'));
                    _noteSubSize(cands[i], buf.byteLength);
                    var parsed = _parseSubtitle(_decodeSubBuffer(buf));
                    if (parsed) {
                        _subTextCache[cands[i]] = parsed;
                        // 正在播放的正是这首 → 立即挂上字幕
                        if (_trackSub === null && _latestPlayRequestUrl === audioUrl && _subBarState !== 'off') {
                            _applySubtitle(cands[i], parsed);
                        }
                    }
                });
            })
            .catch(function() { tryOne(i + 1); });
    };
    tryOne(0);
}

/* ==================================================================
 * 【v2.9.6】已缓存字幕自动更新（配合 sw.js 的 SWR 后台校验）
 * SW 在字幕请求命中缓存后：缓存秒回 → 后台拉最新 → 逐字节比对 →
 * 内容确实变化才落盘并广播 subtitle-updated。页面端收到广播后：
 *   · 清 _subTextCache 对应条目（编码/未编码 key 双口径匹配）
 *   · msg.size 更新 _idbSizeMap 并防抖保存（空间管理口径一致）
 *   · 正在播放的曲目用的就是该字幕 → 静默热重载（不中断播放、
 *     不重置循环状态、保持当前句高亮与滚动），轻提示告知用户
 * 注意：不通过给 URL 拼 ?t=时间戳 绕过缓存（会产出重复垃圾 key），
 * 一律走 SW 的 SWR / cache:'reload' 强制刷新。
 * ================================================================== */

// SW 广播入口（由文件底部 SW 注册脚本区的 message 监听转发进来）
function _handleSWMessage(msg) {
    if (!msg || msg.type !== 'subtitle-updated' || !msg.url) return;
    var k = _subKey(msg.url);
    // 清内存缓存（兼容编码/未编码 key：SW 侧存的是解码 key，历史缓存可能两种形态）
    var ck = Object.keys(_subTextCache);
    for (var i = 0; i < ck.length; i++) {
        if (ck[i] === msg.url || _subKey(ck[i]) === k) delete _subTextCache[ck[i]];
    }
    // 大小表同步（离线空间列表 / 删除联动用）
    if (msg.size > 0) { _idbSizeMap[k] = msg.size; _scheduleSizeMapSave(); }
    // 正在加载/播放的曲目正在用这份字幕 → 立即静默热重载
    if (_trackSub && _subKey(_trackSub.url) === k) {
        _reloadCurrentSubtitle(true);
    }
}

// 字幕句集逐条比对（起止时间 + 文本）："已是最新 / 已更新"提示口径
function _cuesEqual(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) {
        var ca = a[i], cb = b[i];
        if (!ca || !cb) return false;
        if (Math.abs((ca.start || 0) - (cb.start || 0)) > 0.001) return false;
        if (Math.abs((ca.end   || 0) - (cb.end   || 0)) > 0.001) return false;
        if ((ca.text || '') !== (cb.text || '')) return false;
    }
    return true;
}

// 热替换当前字幕：保持当前句高亮与自动居中滚动、句子未漂移时保留单句循环已播遍数
function _hotSwapSubtitle(url, parsed) {
    var prevIdx = _subActiveIdx, prevLoopCount = _subLoopCount;
    _applySubtitle(url, parsed);   // 内部会重置 idx/循环计数并重绘面板，且按 currentTime 重定位 + 滚动
    if (prevIdx >= 0 && _subActiveIdx === prevIdx) _subLoopCount = prevLoopCount;   // 句子未漂移：不重置循环状态
}

// 静默重拉当前字幕（SW 此刻已返回最新缓存）→ 解析 → 与当前逐句比对，变化才热替换
function _reloadCurrentSubtitle(showTip) {
    if (!_trackSub || !_trackSub.url) return;
    var url = _trackSub.url;
    fetch(_toNetworkUrl(url), { mode: 'cors', credentials: 'omit' })
        .then(function(res) {
            if (!res.ok) return Promise.reject(new Error('HTTP ' + res.status));
            return res.arrayBuffer();
        })
        .then(function(buf) {
            var parsed = _parseSubtitle(_decodeSubBuffer(buf));
            if (!parsed || !parsed.cues.length) return Promise.reject(new Error('parse fail'));
            _noteSubSize(url, buf.byteLength);
            _subTextCache[url] = parsed;
            if (!_trackSub || _subKey(_trackSub.url) !== _subKey(url)) return;   // 期间已切歌/切字幕：只更新缓存
            if (!_subEnabled) return;   // 【v2.9.6】字幕总开关关闭：缓存已换新，重新开启时用新数据，不弹回字幕条
            if (_cuesEqual(_trackSub.cues, parsed.cues)) return;   // 内容与当前一致（如首次拉取的广播回环）：无需热替换
            _hotSwapSubtitle(url, parsed);
            if (showTip) showToast('字幕已更新');
        })
        .catch(function() {});   // 热更新失败静默（当前字幕继续用）
}

/* 【v2.9.14】"🔄 刷新"升级为一键全量更新（字幕在服务器端被替换/增删后）：
   ① 清空全部字幕内存缓存（当前候选不再吃旧解析；其他曲目下次播放必走网络/SW 最新缓存）
   ② 静默重扫播放曲目所在目录的文件清单（不重绘浏览列表）→ 新增/改名/删除的字幕立即可见
   ③ 当前曲目【全部】候选带 cache:'reload' 重新拉取（切换字幕即刻用新内容，SW 的 IDB 缓存同步覆写）
   ④ 正在使用的字幕内容有变化 → 无缝热替换（保持当前句高亮与循环状态）；
     服务器已删除的候选从切换列表剔除
   离线/网络不可用：保留现有字幕不清空，轻提示。 */
var _subRefreshBusy = false;
function refreshCurrentSubtitle() {
    if (_subRefreshBusy) return;
    if (navigator.onLine === false) { showToast('📶 当前离线，字幕为本地缓存'); return; }
    var trackUrl = _currentTrackOrigUrl || _latestPlayRequestUrl;
    if (!trackUrl) { showToast('请先播放音频'); return; }
    var trackName = (currentTrackIndex >= 0 && playList[currentTrackIndex]) ? playList[currentTrackIndex].name : '';
    _subRefreshBusy = true;
    var btn = document.getElementById('subRefreshBtn');
    if (btn) btn.textContent = '⏳ 刷新中';
    var seqStart = _subAbortSeq;   // 刷新期间切歌：整链作废，不再回写
    // ① 全清内存缓存（"一次更新"口径：当前候选 + 其他曲目全部作废，后续一律拉新）
    _subTextCache = {};
    // ② 静默重扫播放曲目所在目录（字幕口径，不重绘浏览列表）
    _rescanSubIndexForTrack(trackUrl).then(function(dirFiles) {
        if (seqStart !== _subAbortSeq) { _subRefreshBusy = false; if (btn) btn.textContent = '🔄 刷新'; return; }
        // 【v2.9.15】空目录（files=[]）是合法扫描结果（字幕被全删）：旧版当失败
        // 回退旧清单，删光的字幕永远清不掉。仅扫描失败/超时为 null
        var freshCands = (dirFiles) ? _subUrlsFromDirFiles(dirFiles, trackUrl, trackName) : null;
        var cands;
        if (freshCands) {
            cands = freshCands;
        } else {
            var it0 = _findTrackItemByUrl(trackUrl);
            cands = (it0 && it0.dirIndexed && it0.subUrls && it0.subUrls.length) ? it0.subUrls.slice()
                  : _subtitleCandidates(trackUrl, trackName);
        }
        cands = _applySubDefaultOrder(cands, trackName, trackUrl);
        var prevList = _trackSubCandidates.slice();
        _trackSubCandidates = cands.slice();   // 新清单先落位：热替换里的 indexOf 才能对上
        _trackSubCandBase = _subTagBaseOf(trackName, trackUrl);
        var okList = [], badList = [], goneList = [];   // 【v2.9.16】goneList＝服务器确认已删（HTTP 404/410）的候选，与网络抖动失败区分
        var changedActive = false;
        var chain = Promise.resolve();
        // ③ 全候选依次强制刷新（cache:'reload'：SW 绕过本地缓存直连服务器并覆写 IDB）
        cands.forEach(function(u) {
            chain = chain.then(function() {
                if (seqStart !== _subAbortSeq) return;
                return _fetchParseSub(u, true).then(function(parsed) {
                    _subTextCache[u] = parsed;
                    okList.push(u);
                    // ④ 正在用的字幕内容有变化 → 无缝热替换
                    if (_trackSub && _subKey(_trackSub.url) === _subKey(u) && !_cuesEqual(_trackSub.cues, parsed.cues)) {
                        _hotSwapSubtitle(u, parsed);
                        changedActive = true;
                    }
                }).catch(function(err) {
                    badList.push(u);
                    // 【v2.9.16】确认删除（404/410）与网络抖动/离线回退分流：
                    // 只有前者允许把目录条目的 subUrls 清空（见下方 it2 写回），
                    // 后者保留旧清单，网络恢复后仍可探测
                    var em = String((err && err.message) || '');
                    if (em === 'HTTP 404' || em === 'HTTP 410') goneList.push(u);
                });
            });
        });
        chain.then(function() {
            if (seqStart !== _subAbortSeq) { _subRefreshBusy = false; if (btn) btn.textContent = '🔄 刷新'; return; }
            _subRefreshBusy = false;
            if (btn) btn.textContent = '🔄 刷新';
            // 服务器上已删除的候选从切换列表剔除；正在用的字幕被删只提示（现有内容继续显示）
            if (badList.length) {
                var alive = [];
                for (var ai = 0; ai < _trackSubCandidates.length; ai++) {
                    if (badList.indexOf(_trackSubCandidates[ai]) < 0) alive.push(_trackSubCandidates[ai]);
                }
                _trackSubCandidates = alive;
            }
            if (_trackSub) _trackSubIdx = _trackSubCandidates.indexOf(_trackSub.url);
            // 目录条目同步新清单（后续切回该曲目直接用，不再含已删文件）
            // 【v2.9.16】空清单也如实写回：字幕在服务器端被删光（重扫成功得 []，
            // 或全部候选确认 404/410）时，旧版 && _trackSubCandidates.length 把
            // 清空挡住，it2.subUrls 残留旧值，切走再切回仍会请求已删除的字幕。
            // 反向防御：重扫失败且失败候选并非确认删除（网络抖动/离线回退/5xx）
            // 时不动 it2 —— 网络恢复后重载仍能按旧清单探测，不误判成“无字幕”
            var it2 = _findTrackItemByUrl(trackUrl);
            if (it2) {
                var _allBadGone = badList.length > 0 && goneList.length === badList.length;
                if (_trackSubCandidates.length || freshCands !== null || _allBadGone) {
                    it2.subUrls = _trackSubCandidates.slice();
                    it2.subUrl = _trackSubCandidates[0] || null;
                }
            }
            // 此前无字幕 & 重扫发现了字幕 → 直接挂上首选
            var newlyFound = 0;
            for (var ni = 0; ni < okList.length; ni++) { if (prevList.indexOf(okList[ni]) < 0) newlyFound++; }
            if (!_trackSub && okList.length && _subEnabled) {
                _applySubtitle(okList[0], _subTextCache[okList[0]]);
            }
            _updateSubSwitchUI();
            if (_isSubSheetOpen()) _renderSubSheetList();
            var _hasUrlIn = function(list, u) {
                for (var hi = 0; hi < list.length; hi++) { if (_subKey(list[hi]) === _subKey(u)) return true; }
                return false;
            };
            var activeBad = false;
            if (_trackSub && badList.length) {
                for (var bi = 0; bi < badList.length; bi++) {
                    if (_subKey(badList[bi]) === _subKey(_trackSub.url)) { activeBad = true; break; }
                }
            }
            // 重扫后正在用的字幕从目录里消失（已删/改名）：保留显示内容，但如实提示
            var activeGone = !!(_trackSub && _hasUrlIn(prevList, _trackSub.url) && !_hasUrlIn(_trackSubCandidates, _trackSub.url));
            if (!cands.length) showToast('当前曲目暂无字幕文件');
            else if (!okList.length) showToast(_trackSub ? '字幕刷新失败，已保留现有字幕' : '未发现可用字幕文件');
            else if (changedActive) showToast('字幕已更新');
            else if (!_trackSub) showToast('已发现 ' + okList.length + ' 个字幕文件');
            else if (newlyFound > 0) showToast('已新增 ' + newlyFound + ' 个字幕文件' + ((activeBad || activeGone) ? '；当前字幕已在服务器删除' : ''));
            else if (activeBad || activeGone) showToast('当前字幕已在服务器删除（已移出切换列表，显示内容继续可用）');
            else showToast('字幕已是最新');
        });
    });
}

/* 【v2.9.14】静默重扫播放曲目所在目录的文件清单（仅字幕口径，不重绘浏览列表）：
   成功 → 返回 data.files（后续按最新清单算候选，新增/改名/删除即时生效）；
   失败/超时 → null（退回旧清单刷新，不强求）。
   【v2.9.15】新发现/改名的字幕仅当重扫目录 = 当前浏览目录时才合并进
   browseSubtitleMap（同目录其他曲目后续也能看见）；跨目录播放时不再
   污染正在浏览目录的索引（删除由候选级 404 剔除兜底） */
function _rescanSubIndexForTrack(trackUrl) {
    return new Promise(function(resolve) {
        try {
            var t = String(trackUrl || '');
            var slash = t.lastIndexOf('/');
            if (slash < 1) { resolve(null); return; }   // 非法 URL 防御
            var dirUrl = t.slice(0, slash + 1);
            var prefix = _normPathPrefix(dirUrl);
            // 【v2.9.15】空 prefix 完全合法（音频直接放在站点根目录）：与
            // fetchDirectory(SITE_ROOT) 的编码口径一致（list?prefix=）。旧版
            // !prefix 把根目录音频的刷新短路成 null，新增/改名字幕永远刷不出来
            // 【v2.9.15】扫描结果只并入“正在浏览的同一目录”的字幕索引：播 A 目录的
            // 歌、浏览 B 目录时点刷新，旧版会把 A 目录的字幕键混进 B 目录的
            // browseSubtitleMap（B 目录同曲目被串配）
            var _mergeBrowse = false;
            try { _mergeBrowse = (prefix === _normPathPrefix(currentPath)); } catch(e2) {}
            var apiUrl = API_ROOT + '/_api/list?prefix=' + encodeURIComponent(prefix);
            var timer = setTimeout(function() { resolve(null); }, 6000);
            fetch(apiUrl).then(function(res) {
                if (!res.ok) throw new Error('HTTP ' + res.status);
                return res.json();
            }).then(function(data) {
                clearTimeout(timer);
                var files = (data && data.files) || null;
                if (files && files.length && _mergeBrowse) {
                    for (var s = 0; s < files.length; s++) {
                        var sf = files[s];
                        if (/^.+\.(lrc|srt|ass)$/i.test(sf.name || '')) {
                            var subUrl = SITE_ROOT.replace(/\/$/, '') + '/' + _safeDecodePath(sf.key || '').replace(/^\//, '');
                            var subExt = ((sf.name || '').split('.').pop() || '').toLowerCase();
                            var subBase = (sf.name || '').replace(/\.[^.]+$/, '');
                            _pushSubIndex(subBase, subUrl, subExt);
                            _pushSubIndex(subBase.toLowerCase(), subUrl, subExt);
                        }
                    }
                }
                resolve(files);
            }).catch(function() { clearTimeout(timer); resolve(null); });
        } catch(e) { resolve(null); }
    });
}

/* 【v2.9.14】从目录文件清单直接算某曲目全部同名字幕 URL（含任意后缀变体）：
   重扫后的"新增 / 改名 / 删除"即时生效 —— 旧 browseSubtitleMap 里已删文件的幽灵键不再掺进来 */
function _subUrlsFromDirFiles(files, trackUrl, trackName) {
    var out = [];
    try {
        var base = _subTagBaseOf(trackName, trackUrl);
        if (!base) return out;
        var low = base.toLowerCase();
        var root = SITE_ROOT.replace(/\/$/, '') + '/';
        var exact = [], variant = [];
        for (var i = 0; i < files.length; i++) {
            var nm = files[i] && files[i].name;
            if (!nm || !/^.+\.(lrc|srt|ass)$/i.test(nm)) continue;
            var stemL = nm.replace(/\.[^.]+$/, '').toLowerCase();
            var fullUrl = root + _safeDecodePath(files[i].key || '').replace(/^\//, '');
            var ext = (nm.split('.').pop() || '').toLowerCase();
            if (stemL === low) { exact.push({ url: fullUrl, ext: ext }); continue; }
            if (_subVarTagOfKey(stemL, low)) variant.push({ url: fullUrl, ext: ext });
        }
        exact.sort(_subByPrio);
        variant.sort(function(a, b) {
            var d = _subByPrio(a, b);
            if (d) return d;
            var ta = _subTagForUrl(a.url, base), tb = _subTagForUrl(b.url, base);
            if (ta !== tb) return ta < tb ? -1 : 1;
            return a.url.length - b.url.length;
        });
        var seen = {};
        var all = exact.concat(variant);
        for (var k = 0; k < all.length; k++) {
            if (!seen[all[k].url]) { seen[all[k].url] = 1; out.push(all[k].url); }
        }
    } catch(e) {}
    return out;
}

/* 【v2.9.6】批量缓存时对"已缓存跳过"的曲目逐个静默校验同名字幕（限流队列）：
   借 SW 的 SWR 机制顺带把服务器上更新过的字幕同步到本地 —— 未变化零落盘，
   有变化落盘 + 广播热更新。首个延迟 1.5s 让音频下载先起跑，之后 400ms 一个，
   不占主下载进度计数；掉线整队放弃 */
var _subPrefetchQueue = [];
var _subPrefetchTimer = null;
function _queueSubPrefetch(url) {
    if (!url) return;
    _subPrefetchQueue.push(url);
    if (_subPrefetchTimer) return;
    _subPrefetchTimer = setTimeout(_pumpSubPrefetch, 1500);
}
function _pumpSubPrefetch() {
    _subPrefetchTimer = null;
    if (!_subPrefetchQueue.length) return;
    if (navigator.onLine === false) { _subPrefetchQueue = []; return; }   // 掉线：整队放弃
    var u = _subPrefetchQueue.shift();
    try { _prefetchSubtitle(u); } catch (e) {}
    if (_subPrefetchQueue.length) _subPrefetchTimer = setTimeout(_pumpSubPrefetch, 400);
}

/* 【v2.9.6】目录后台刷新联动字幕（覆盖"目录里后补字幕 / 换更高优先级格式"）：
   只对"正在播放的曲目属于刚刷新的目录"生效，不打扰其他播放状态；
   用户手动切换过字幕（_trackSubIdx > 0）时不抢用户的显式选择 */
function _syncSubAfterDirRefresh() {
    try {
        if (!_subEnabled) return;
        var url = _currentTrackOrigUrl || _latestPlayRequestUrl;
        if (!url) return;
        var it = _findTrackItemByUrl(url, true);   // 【v2.9.15】严格限定“刚刷新的浏览目录”：playList 兑底会让跨目录播放误入
        if (!it || !it.dirIndexed) return;   // 正在播放的曲目不属于刚刷新的目录
        var newCands = (it.subUrls && it.subUrls.length) ? it.subUrls : [];
        newCands = _applySubDefaultOrder(newCands, it.name || '', url);   // 【v2.9.14】默认类型口径下判断"默认首选"是否变化
        // 情形1：此前无字幕，目录里后补了字幕 → 重新匹配加载
        if (!_trackSub && (_subBarState === 'none' || _subBarState === 'loading')) {
            if (newCands.length) {
                _loadSubtitleForTrack(url, it.name || '');
                showToast('发现新字幕');
            }
            return;
        }
        // 情形2：目录出现更高优先级的新字幕（默认首选变化）→ 静默重新匹配
        if (_trackSub && newCands.length && newCands[0] &&
            _subKey(newCands[0]) !== _subKey(_trackSub.url) && _trackSubIdx <= 0) {
            _loadSubtitleForTrack(url, it.name || '');
            showToast('已切换到更高优先级字幕');
        }
    } catch (e) {}
}

// ---- 删除音频缓存时顺带删同名字幕 ----
// v2.9.0 重写：不再按"猜词候选"删（目录索引不在场时会漏 .zh / .en 等语言后缀变体），
// 改为扫描 subtitles store 全部 Key：同目录 + 文件主名相同（或主名 + 语言后缀，
// 如 track.zh.srt / track.en.srt）即视为该音频的字幕，一并删除并同步失效 SW 缓存
// 【v2.9.14】判定抽取为纯函数 _isSiblingSubKey，口径与 _matchSubUrlsForBase 的
// "任意后缀变体"对齐：engchs / 自定义标签一并删，不再残留幽灵缓存
function _isSiblingSubKey(key, audioUrl) {
    var dec = function(s) { try { return decodeURIComponent(s); } catch(e) { return s; } };
    key = String(key);
    var au = String(audioUrl || '');
    if (dec(key.slice(0, key.lastIndexOf('/') + 1)) !== dec(au.slice(0, au.lastIndexOf('/') + 1))) return false;   // 仅同目录（解码后比较）
    var fn = dec(key.split('/').pop() || '');
    var ext = (fn.indexOf('.') > -1 ? fn.split('.').pop() : '').toLowerCase();
    if (SUBTITLE_EXTS.indexOf(ext) < 0) return false;                   // 必须是字幕扩展名
    var baseLo = dec(au.split('/').pop() || '').replace(/\.[^.]+$/, '').toLowerCase();
    var stem = fn.replace(/\.[^.]+$/, '').toLowerCase();
    if (stem === baseLo) return true;
    return !!_subVarTagOfKey(stem, baseLo);   // 主名 + 一个分隔符 + 任意非空标签
}
function _deleteSiblingSubtitles(audioUrl, cb) {
    _openIDB(function(db) {
        if (!db || !db.objectStoreNames || !db.objectStoreNames.contains(IDB_SUB_STORE)) { if (cb) cb(0); return; }
        var dec = function(s) { try { return decodeURIComponent(s); } catch(e) { return s; } };
        var aFn = dec(String(audioUrl).split('/').pop() || '');
        var baseLo = aFn.replace(/\.[^.]+$/, '').toLowerCase();
        // 【v2.9.1】目录统一解码后比较：旧版拿原始编码串比，audioUrl 含编码字符时永远匹配不上
        var dir = dec(String(audioUrl).slice(0, String(audioUrl).lastIndexOf('/') + 1));
        // 【v2.9.14】口径对齐 _isSiblingSubKey（任意后缀变体）：engchs / 自定义标签 /
        // 双语等旧猜词表外的后缀不再漏删，删音频缓存时不再残留幽灵字幕
        function isSibling(key) { return _isSiblingSubKey(key, audioUrl); }
        try {
            var keys = [];
            var tx = db.transaction(IDB_SUB_STORE, 'readonly');
            tx.objectStore(IDB_SUB_STORE).getAllKeys().onsuccess = function(e) { keys = e.target.result || []; };
            tx.oncomplete = function() {
                var sibs = [];
                for (var i = 0; i < keys.length; i++) {
                    if (isSibling(keys[i])) sibs.push(keys[i]);
                }
                if (!sibs.length) { if (cb) cb(0); return; }
                // 【v2.9.5】删除并入单个 readwrite 事务、oncomplete 后才回调：
                // 旧版每键各开一个事务、同步 cb(removed) —— 列表重绘可能抢在删除
                // 提交前执行，幽灵字幕条目复活；中途失败也会部分残留
                var wtx = db.transaction(IDB_SUB_STORE, 'readwrite');
                for (var w = 0; w < sibs.length; w++) {
                    try { wtx.objectStore(IDB_SUB_STORE).delete(sibs[w]); } catch(e3) {}
                    delete _idbSizeMap[sibs[w]];
                    delete _subTextCache[sibs[w]];
                    _notifySWCacheChange2(sibs[w], true);   // v2.9.0：同步失效 SW 字幕缓存
                }
                _scheduleSizeMapSave();                     // v2.7.0：防抖落盘
                wtx.oncomplete = function() { if (cb) cb(sibs.length); };   // 【v2.9.1】删完再回调
                wtx.onerror    = function() { if (cb) cb(0); };
                wtx.onabort    = function() { if (cb) cb(0); };
            };
            tx.onerror = function() { if (cb) cb(0); };
        } catch(e) { if (cb) cb(0); }
    });
}

// ---- 二分查找：start <= t 的最大句（gap 时返回最近一句） ----
function _findSubIdx(t) {
    if (!_trackSub || !_trackSub.cues.length) return -1;
    var cues = _trackSub.cues;
    var lo = 0, hi = cues.length - 1, ans = -1;
    while (lo <= hi) {
        var mid = (lo + hi) >> 1;
        if (cues[mid].start <= t) { ans = mid; lo = mid + 1; }
        else { hi = mid - 1; }
    }
    return ans;
}

// ---- 时间轴同步：当前句变化时更新字幕条与面板高亮 ----
function _updateSubTimeline(forceScroll) {
    if (!_trackSub || !_trackSub.cues.length) return;
    // 【v2.9.10】跟读停顿等待期不前移高亮：句尾触发停顿时 currentTime 已越过本句
    // end，旧版下一个 timeupdate 会把字幕条短暂切到下一句（停顿期间闪烁一下又
    // 跳回来）。跳回句首的 seeked 到来时 waiting 已清空，不受影响
    if (_subShadowWaiting) return;
    var idx = _findSubIdx(audio.currentTime || 0);
    if (idx === _subActiveIdx && !forceScroll) return;
    // 【v2.7.0·P2-4.2】句索引自然变化 → 归零单句循环计数（500ms 内的循环跳转除外）
    if (idx !== _subActiveIdx && Date.now() - _subLoopJumpTs > 500) _subLoopCount = 0;
    _subActiveIdx = idx;
    _renderSubBarText();
    _highlightSubLine(forceScroll);
}

// ---- 底部字幕条文案 ----
// v2.9.0：仅"确有字幕"（ok）时才展开字幕栏 —— 无字幕（none）、探测中（loading）、
// 手动关闭（off）、未播放（idle）一律完全收起，没有字幕不再占用任何空间；
// 探测命中后展开（0.3s 过渡自然弹入）。手动重试入口移至 💬 字幕开关（重新打开即全量重探）
function _renderSubBarText() {
    var bar = document.getElementById('subBar');
    var el  = document.getElementById('subBarText');
    if (!bar || !el) return;
    if (_subBarState !== 'ok' || !_trackSub) {
        bar.className = 'sub-bar';
        _updateSubBarBadge();
        _updateSubToggleLabel();
        _syncContentPadding();   // v2.9.1：字幕条收起后留白回缩
        return;
    }
    bar.className = 'sub-bar show';
    if (_subActiveIdx >= 0 && _trackSub.cues[_subActiveIdx]) {
        var cue = _trackSub.cues[_subActiveIdx];
        var inCue = (audio.currentTime || 0) >= cue.start && (audio.currentTime || 0) < cue.end;
        // v2.8.0：双语逐行渲染（英文一行在上、中文一行在下），字号尽量大，放不下自动缩，仍放不下可滑动
        var lines = (cue.lines && cue.lines.length) ? cue.lines : [(cue.text || '· · ·')];
        el.className = 'sub-bar-text';
        el.style.fontSize = '';
        el.innerHTML = '';
        for (var li = 0; li < lines.length; li++) {
            var d = document.createElement('div');
            d.className = 'sub-bar-line' + (_isZhLine(lines[li]) ? ' zh' : '') + (inCue ? '' : ' dim');
            d.textContent = lines[li];
            el.appendChild(d);
        }
        _fitSubBarText(el);
    } else {
        el.style.fontSize = '';
        el.textContent = '♪';
        el.className = 'sub-bar-text sub-dim';
    }
    _updateSubBarBadge();
    _updateSubToggleLabel();
    _syncContentPadding();   // v2.9.1：字幕条展开后留白加大，列表底部不被遮挡
}

// v2.9.0：字幕条自适应字号 —— 19.5px 起（v2.8.0 的 15px 再 +30%），溢出则每次
// -0.5px 直到 15px（v2.8.0 字号，即用户认可的"当前大小"）；仍放不下不再截断，
// 改为区域内上下滑动查看
function _fitSubBarText(el) {
    el.classList.remove('scrollable');
    var fs = 19.5;
    el.style.fontSize = fs + 'px';
    var guard = 0;
    while (fs > 15 && el.scrollHeight > el.clientHeight + 1 && guard++ < 10) {
        fs -= 0.5;
        el.style.fontSize = fs + 'px';
    }
    if (el.scrollHeight > el.clientHeight + 1) el.classList.add('scrollable');
}

function _updateSubBarBadge() {
    var b = document.getElementById('subBarBadge');
    if (!b) return;
    if (_subLoopMax !== 0 && _subBarState === 'ok') {
        b.style.display = '';
        b.textContent = _subLoopMax < 0 ? '循环∞' : ('循环×' + _subLoopMax);
    } else {
        b.style.display = 'none';
    }
}

// ---- 单句循环核心：A-B 完整激活时让位；支持跟读停顿 ----
function _subLoopTick() {
    if (_subLoopMax === 0 || !_trackSub || !_trackSub.cues.length) return;
    if (_subActiveIdx < 0 || _subActiveIdx >= _trackSub.cues.length) return;
    if (abA !== null && abB !== null) return;   // A-B 循环优先
    if (_subShadowWaiting) return;
    if (isDraggingSlider) return;   // v2.9.1：用户拖动进度条期间不抢跳
    var cue = _trackSub.cues[_subActiveIdx];
    var cueEnd = cue.end;
    if (audio.duration && isFinite(audio.duration) && cueEnd > audio.duration - 0.06) {
        cueEnd = audio.duration - 0.06;   // 钳制点留 60ms 余量，避开浮点边界与 timeupdate 粒度
    }
    var cur = audio.currentTime || 0;
    if (cur + 0.05 < cueEnd) return;   // 提前 50ms 触发，避开末尾浮点/帧间隔窗口
    // v2.9.1：SRT/ASS 句间静音间隙 —— 已越过本句结尾 0.45s 以上（多半是用户把进度
    // 拖进了两句之间的空白），不再倒拉回已播完的上一句；让播放自然走到下一句，
    // 句索引更新后循环自动接管下一句（正常循环回跳只发生在句尾 0.45s 窗口内）。
    // 【v2.9.3 修复】去掉“下一句存在”条件：拖进最后一句之后的片尾留白同样不倒拉
    //（旧版对末句无效，拖进片尾仍被拉回重播最后一句）
    // 【v2.9.10】容差按倍速缩放：2~3x 精听时 0.45s 折合实际听觉间隔不足 0.2s，
    // timeupdate 一跳就跨出触发窗口，单句循环永远不触发
    if (cur >= cueEnd + Math.max(0.45, 0.45 * (audio.playbackRate || 1))) return;
    if (_subLoopMax < 0 || _subLoopCount + 1 < _subLoopMax) {
        _subLoopCount++;
        _subLoopJumpTs = Date.now();             // 【v2.7.0】标记循环跳转，句切换不误清计数
        _shadowJumpTo(cue.start, true);          // 回句首（允许跟读停顿）
    } else {
        var nxt = _subActiveIdx + 1;
        if (nxt < _trackSub.cues.length) {
            _subLoopCount = 0;
            _subLoopJumpTs = Date.now();
            _shadowJumpTo(_trackSub.cues[nxt].start, false);   // 跳下一句（不停顿）
        } else {
            // 【v2.9.5 修复】已是最后一句：遍数打满后封顶计数、不再归零。
            // 旧版无条件 _subLoopCount = 0，随后到达的 timeupdate / ended 兑底
            // 看到 0 + 1 < _subLoopMax 又成立，把曲目永远拉回最后一句开头
            // —— 单句循环有限遍数（×2/×3/×5）在最后一句上死循环，
            // 永远播不完、进不了下一首。封顶后后续 tick/ended 走正常结束流程
            _subLoopCount = _subLoopMax;
        }
    }
}

// ---- v2.7.0·P2-4.1 跟读定时器统一管理：任何手动干预都可立即取消自动跳回 ----
function _clearSubShadowTimer() {
    clearTimeout(_subShadowTimer);
    _subShadowTimer = null;
    _subShadowWaiting = false;
}
function _clearShadowTimers() {
    clearTimeout(_abShadowTimer);
    _abShadowTimer = null;
    _abShadowWaiting = false;
    _clearSubShadowTimer();
}

// ---- 跳转（跟读停顿联动：A-B 用 _abShadowWaiting，句循环用 _subShadowWaiting） ----
function _shadowJumpTo(t, allowPause) {
    if (allowPause && _shadowPauseSec > 0 && !_subShadowWaiting) {
        _subShadowWaiting = true;
        var wasPaused = audio.paused;
        if (!wasPaused) audio.pause();
        clearTimeout(_subShadowTimer);
        _subShadowTimer = setTimeout(function() {
            _subShadowTimer = null;
            if (!_subShadowWaiting) return;
            _subShadowWaiting = false;
            // 【v2.9.10】延迟 seek 紧贴刷新循环时间戳：停顿 1~5s 才落地 seek，seeked
            // 里 Date.now()-_subLoopJumpTs>500 必然成立 → 每圈都把 _subLoopCount 清零，
            // 有限遍数（×2/×3/×5）永远数不满，句句死循环播不完
            _subLoopJumpTs = Date.now();
            try { audio.currentTime = t; } catch(e) {}
            if (!wasPaused) safePlay();
        }, _shadowPauseSec * 1000);
    } else {
        try { audio.currentTime = t; } catch(e) {}
    }
}

// ---- 单句循环遍数循环切换：关 → 1 → 2 → 3 → 5 → ∞ → 关 ----
function cycleSubLoop() {
    var seq = [0, 2, 3, 5, -1];   // 【v2.7.0·P2-4.2】去掉 ×1：与关闭态难以区分且徒增一次句首跳回
    var idx = seq.indexOf(_subLoopMax);
    _subLoopMax = seq[(idx + 1) % seq.length];
    _subLoopCount = 0;
    try { localStorage.setItem('sub_loop_v1', String(_subLoopMax)); } catch(e) {}
    _renderSubLoopUI();
    if (_subLoopMax !== 0) showToast('单句循环：' + (_subLoopMax < 0 ? '无限遍' : '每句 ' + _subLoopMax + ' 遍'));
}
function _renderSubLoopUI() {
    var label = _subLoopMax === 0 ? '关' : (_subLoopMax < 0 ? '无限' : ('×' + _subLoopMax));
    var fb = document.getElementById('subLoopFootBtn');
    if (fb) {
        // v2.9.8：底部按钮文案精简（"单句循环"→"循环"，无限遍用 ∞）—— .sub-foot 四按钮
        // 同排在 375px 机型上每颗仅约 78px，长文案必折行；面板顶部按钮仍有空间用全称
        var flabel = _subLoopMax === 0 ? '关' : (_subLoopMax < 0 ? '∞' : ('×' + _subLoopMax));
        fb.textContent = '🔁 循环：' + flabel;
        fb.className = 'sub-foot-btn' + (_subLoopMax !== 0 ? ' on' : '');
    }
    var hb = document.getElementById('subLoopHdrBtn');
    if (hb) hb.textContent = _subLoopMax === 0 ? '单句循环' : '循环' + label;
    _updateSubBarBadge();
}

// ---- 字幕面板 ----
function _isSubSheetOpen() {
    var el = document.getElementById('subSheet');
    return !!(el && el.className.indexOf('open') > -1);
}
// v2.9.1：字幕面板控制条（播放/暂停/快退快进/时间）与主播放器状态同步
function _updateSubCtrlUI() {
    var pb = document.getElementById('subCtrlPlay');
    if (pb) pb.textContent = audio.paused ? '▶' : '⏸';
    var te = document.getElementById('subCtrlTime');
    if (te) {
        var d = (audio.duration && !isNaN(audio.duration) && isFinite(audio.duration)) ? fmtTime(audio.duration) : '--:--';
        te.textContent = fmtTime(audio.currentTime || 0) + ' / ' + d;
    }
}
function _openSubPanel() {
    if (_subBarState === 'none') {   // 无字幕：点击 = 手动重试（绕过目录索引结论，全量探测）
        // 【v2.9.5】先判"还没播过"再发起探测：旧版顺序颠倒，空曲也要白跑一次
        // 全量 404 盲探（_loadSubtitleForTrack），提示还被探测日志盖住
        if (!_currentTrackOrigUrl) { showToast('请先播放音频'); return; }
        _loadSubtitleForTrack(_currentTrackOrigUrl, '', true);
        return;
    }
    var el = document.getElementById('subSheet');
    if (!el) return;
    // 【v2.9.15】打开面板前按当前进度强制校准当前句：后台播放期间 timeupdate
    // 被系统挂起时 _subActiveIdx 停在切出前的旧句子，面板首屏会高亮/定位到旧句
    _updateSubTimeline(true);
    el.className = 'sub-sheet open';
    _renderSubSheetList();
    _renderSubLoopUI();
    _updateSubCtrlUI();   // v2.9.1：打开即同步播放状态与时间
    // 【v2.9.15】面板刚 display 展开时 iOS 常吞掉首帧内的滚动定位：
    // 下一帧再按已校准的 _subActiveIdx 强滚一次兑底
    requestAnimationFrame(function() {
        if (_isSubSheetOpen()) _highlightSubLine(true);
    });
}
function closeSubSheet() {
    var el = document.getElementById('subSheet');
    if (el) el.className = 'sub-sheet';
}
function _renderSubSheetList() {
    var body = document.getElementById('subBody');
    if (!body) return;
    body.innerHTML = '';
    if (!_trackSub || !_trackSub.cues.length) {
        body.innerHTML = '<div style="text-align:center;padding:40px 20px;color:var(--ios-subtext);font-size:14px;">当前曲目暂无字幕<br><br>将 .lrc / .srt / .ass 文件与音频同名放在同一目录即可自动识别</div>';
        return;
    }
    var frag = document.createDocumentFragment();
    for (var i = 0; i < _trackSub.cues.length; i++) {
        (function(idx) {
            var cue = _trackSub.cues[idx];
            var div = document.createElement('div');
            div.className = 'sub-line';
            div.setAttribute('data-idx', String(idx));
            var tm = document.createElement('div');
            tm.className = 'sl-time';
            tm.textContent = fmtTime(cue.start);
            var tx = document.createElement('div');
            // 【v2.9.10】按实际渲染内容判定空行：cue.text 为空但双语 lines 有内容时
            // 旧版也打上 sl-empty（非空内容被误置灰加字距），真正的空行又被填上
            // '· · ·' 占位 —— .sl-empty 形同虚设
            var _slHasText = (cue.lines && cue.lines.length)
                ? cue.lines.some(function(l) { return (l || '').trim(); })
                : !!(cue.text && cue.text.trim());
            tx.className = 'sl-text' + (_slHasText ? '' : ' sl-empty');
            // v2.8.0：双语逐行渲染（英文主行 / 中文副行）
            if (cue.lines && cue.lines.length) {
                for (var li = 0; li < cue.lines.length; li++) {
                    var ld = document.createElement('div');
                    ld.className = 'sl-t' + (_isZhLine(cue.lines[li]) ? ' sl-t-zh' : '');
                    ld.textContent = cue.lines[li];
                    tx.appendChild(ld);
                }
            } else {
                tx.textContent = cue.text || '· · ·';
            }
            div.appendChild(tm);
            div.appendChild(tx);
            div.onclick = function() {
                _subLoopCount = 0;
                _doSeek(cue.start, !audio.paused);
                // 【v2.9.16】点句立即按目标句高亮/滚动/刷字幕条：seek 是异步完成的
                //（seeked 后 _updateSubTimeline 才重算 _subActiveIdx），旧版先按旧句
                // 索引强滚一次、seeked 后再滚到新句，肉眼可见来回闪一下
                _subActiveIdx = idx;
                _renderSubBarText();
                _highlightSubLine(true);
            };
            frag.appendChild(div);
        })(i);
    }
    body.appendChild(frag);
    _highlightSubLine(true);
}

// ---- 面板当前句高亮 + 自动居中（用户手动滚动 3 秒内不打扰） ----
function _highlightSubLine(force) {
    var body = document.getElementById('subBody');
    if (!body || !_isSubSheetOpen() || _subActiveIdx < 0) return;
    var lines = body.querySelectorAll('.sub-line');
    for (var i = 0; i < lines.length; i++) {
        lines[i].classList.toggle('active', parseInt(lines[i].getAttribute('data-idx'), 10) === _subActiveIdx);
    }
    var now = Date.now();
    if (force || now - _subUserScrollTs > 3000) {
        var cur = body.querySelector('.sub-line.active');
        if (cur) {
            // 【v2.9.15】弃用 scrollIntoView：iOS Safari/PWA 的 position:fixed +
            // -webkit-overflow-scrolling 容器里，切回前台瞬间（layout 刚恢复）或
            // 面板刚展开时浏览器常把它静默吞掉（不抛异常进不了 catch），还可能
            // 连带滚偏外层视图。改为按 getBoundingClientRect 直接算 #subBody
            // 自身的 scrollTop，滚动位置完全自控
            try {
                var bRect = body.getBoundingClientRect();
                var cRect = cur.getBoundingClientRect();
                if (bRect.height > 0) {
                    var targetTop = Math.max(0, body.scrollTop + (cRect.top - bRect.top) - (body.clientHeight - cRect.height) / 2);
                    if (force) {
                        body.scrollTop = targetTop;
                    } else if (body.scrollTo) {
                        body.scrollTo({ top: targetTop, behavior: 'smooth' });
                    } else {
                        body.scrollTop = targetTop;
                    }
                }
            } catch(e) {}
        }
    }
}

// ---- 字幕总开关（功能格 💬 按钮） ----
function toggleSubBarUI() {
    _subEnabled = !_subEnabled;
    try { localStorage.setItem('subtitles_on_v1', _subEnabled ? '1' : '0'); } catch(e) {}
    if (_subEnabled) {
        // 重新打开：若当前曲目还没字幕则立刻全量重探
        //（v2.9.0：字幕栏不再显示"未找到字幕（点击重试）"，💬 开关成为手动重试
        //  入口；forceProbe 绕过目录索引结论，目录里后补的字幕也能被发现）
        if (!_trackSub && (_currentTrackOrigUrl || _latestPlayRequestUrl)) {
            _loadSubtitleForTrack(_currentTrackOrigUrl || _latestPlayRequestUrl, '', true);
        } else {
            _subBarState = _trackSub ? 'ok' : 'none';
            _renderSubBarText();
        }
    } else {
        _subBarState = 'off';
        closeSubSheet();
        _renderSubBarText();
    }
    _updateSubToggleLabel();
    showToast(_subEnabled ? '字幕已开启' : '字幕已关闭');
}
function _updateSubToggleLabel() {
    var lb = document.getElementById('subToggleLabel');
    var btn = document.getElementById('subToggleBtn');
    if (lb) lb.textContent = _subEnabled ? '字幕' : '字幕关';
    if (btn) btn.style.opacity = _subEnabled ? '1' : '0.45';
}

// ---- 字幕 UI 初始化 ----
function _setupSubtitleUI() {
    var body = document.getElementById('subBody');
    if (body) {
        // 用户手动滚动时记录时间戳，3 秒内暂停自动居中
        var markScroll = function() { _subUserScrollTs = Date.now(); };
        body.addEventListener('touchstart', markScroll, { passive: true });
        body.addEventListener('wheel', markScroll, { passive: true });
    }
    _renderSubLoopUI();
    _updateSubToggleLabel();
    _renderSubBarText();
}

function pad2(n) { return n < 10 ? '0' + n : String(n); }
function togglePlay() {
    if (!audio.src || audio.src === window.location.href) {
        if (playList.length === 0 && browseAudioList.length > 0) _adoptBrowseListAsQueue();
        if (playList.length > 0) {
            // 【v2.9.4】来电等系统打断可能清空 audio.src：点播放应回到当前曲目断点
            // 而不是从头播列表第 0 首（旧版 playTrack(0) 会跳回第一首）
            playTrack((currentTrackIndex >= 0 && playList[currentTrackIndex]) ? currentTrackIndex : 0);
        }
        return;
    }
    if (audio.paused) { safePlay(); }
    else { audio.pause(); }
}

function updateMediaSession(track) {
    if (!('mediaSession' in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
        title:  track.name,
        artist: 'Evan Yin 英语精听播放器',
        album:  _queueLabel
    });
}

function _setLockNudge(msg) {
    if (!('mediaSession' in navigator)) return;
    var albumText = _queueLabel;
    try {
        navigator.mediaSession.metadata = new MediaMetadata({
            title:  msg,
            artist: 'Evan Yin 英语精听播放器',
            album:  albumText
        });
    } catch(e) {}
    _lockNudgeActive = true;
}
function _clearLockNudge() {
    if (!_lockNudgeActive) return;
    _lockNudgeActive = false;
    var track = playList[currentTrackIndex];
    if (track) { updateMediaSession(track); }
}

/* ===== 【v2.9.4】锁屏播放统一入口：四层重试阶梯 =====
   iOS 锁屏状态下，系统随时可能收回页面的音频会话（暂停后约几十秒），此后从
   锁屏/控制中心点"播放"，audio.play() 会进入"假播"死锁：Promise 永久挂起、
   currentTime 不推进、锁屏时钟假跑。v2.9.1 的策略是"快速判定假播→提示点亮
   屏幕"，用户必须解锁才能继续（本轮反馈的核心痛点）。
   v2.9.4 改为积极抢救，每一层失败自动降级（全程约 6s 内出结论）：
     阶段0  软 play() + 双采样验证（一律首跳，含已离线缓存曲目）
     阶段1  已离线缓存 → 换 Blob URL 绕过 SW/网络层（iOS 后台网络死锁根因）
     阶段2  audio.load() 重挂当前 src 后再播（真机实测常无效，保留短超时兜底；
            同一 URL 刚试失败则跳过 —— 【v2.9.11】）
     阶段3  全部失败 → 暂停 + 锁屏标题提示点亮屏幕（v2.9.1 原兜底）
   另配合 _startLockKeepAlive()：锁屏暂停瞬间起静音保活（v2.9.13 回摆为 <audio>
   元素版——WebAudio 后台撑不过 4 秒且 resume 需前台手势；其"保活元素误导锁屏
   ▶/⏸"的副作用由 pauseAsPlay 转发对冲，见 setupMediaSession）把会话续住，
   让绝大多数情况在阶段0 就直接成功。
   【v2.9.11】实测反馈专项：锁屏点暂停后再点继续要按好几次才播 —— 根因是已缓存
   曲目被直接跳进阶段1（异步 _idbGet + 换源 + load()，锁屏态极易停滞，且连按
   每次都作废在跑的阶梯重走慢路径）。现一律阶段0 起跳：MediaSession 'play' 动作
   回调的同步栈内直接 audio.play()，保活续着的会话一按即出声；真失败再逐层降级 */
function _lockPlay(skipSoft) {
    _wasPlayingBeforeHide = true;
    _clearMidTrackGuard();   // 【v2.9.9】用户明确要播：曲中系统重试守护让位（恢复交给阶梯）
    _lockLadderSeq++;        // 【v2.9.9】重入互斥：锁屏连按播放 = 连续多次 _lockPlay，旧一轮阶梯
                             //（_idbGet/换 Blob/重挂的迟到回调）一律作废 —— 旧版多阶梯并发
                             // 交错换 audio.src 互相覆盖，表现为"按好几次才出声"
    var ladder = _lockLadderSeq;
    var isHidden = (document.visibilityState === 'hidden');
    dbg('lockplay:enter', 'hidden=' + isHidden + ' lastFailed=' + _lastLockPlayFailed + ' ladder=' + ladder);

    if (!isHidden) {
        // 前台场景（比如蓝牙耳机按钮触发），走最简单的正常播放即可
        var fgPromise = audio.play();
        if (fgPromise !== undefined) {
            fgPromise.catch(function(e) { console.warn('play failed:', e && e.name); });
        }
        return;
    }

    // ---- 以下只处理"完全锁屏"场景 ----
    _lockVerifyPending = true;   // 防假播验证开始：期间 playing 事件不更新锁屏状态
    _lockLadderActive = true;    // 【v2.9.9】阶梯进行中（含换源 pause 事件窗口）：曲中守护/前台续播让位
    // 【v2.9.11】按压即反馈：锁屏面板第一时间切到"播放中"。旧版要等 playing 事件
    //（假播时永远等不到）或双采样出结论（≥1.2s），期间面板纹丝不动 → 用户以为
    // 没按上又连按，每次连按都作废在跑的阶梯重头再来（活锁）——"锁屏要多按几次
    // 才播"的放大器。阶梯若最终判死，阶段3 会把状态改回 paused 并提示点亮屏幕
    try { navigator.mediaSession.playbackState = 'playing'; } catch(e) {}

    // 【v2.9.11】一律从阶段0 软播放起跳（取消 v2.9.4 的 cachedOffline ? 1 : 0 跳级）：
    //   · MediaSession 'play' 动作回调是带手势权限的同步栈，阶段0 在同一栈内直接
    //     audio.play()。已离线缓存曲目（audio.src 多半已是 blob:）旧版却被直接踢进
    //     异步 _idbGet + 换源 + audio.load()：手势上下文已丢、锁屏态下换源/加载极易
    //     停滞 → canplay 迟迟不来 → 2.5s 超时 → 阶段2 再 2.5s → 判死收场。用户每按
    //     一次都作废上一轮重走这条慢路径，越按越糟（本轮实测"点暂停后再点继续要
    //     多按几次才播"的直接根因）
    //   · 静音保活续着会话时软 play 一按即出声（数百毫秒）；真失败（会话被收回 /
    //     play 被拒）再降级阶段1 换 Blob 抢救 —— 快慢两全
    // 【v2.9.5】令牌贯穿全阶梯：抢救期间用户切歌（锁屏 nexttrack 等）会递增
    // _playSeq，旧阶梯全部作废，不再把旧曲目换 Blob/重挂抢回来
    var seq = _playSeq;
    // 【v2.9.13】skipSoft 直跳阶段1：midGuard 的 fakePlay / bgGuard 的 frozen
    // 已双采样确认元素"假播"（paused=false 但 currentTime 冻结）—— 这种会话下
    // 阶段0 软 play() 几乎必然再次假播、白烧 1.2s 双采样。调用方传入 true 时直接
    // 从阶段1（Blob 换轨）抢救；先停保活再换源，避免保活元素与新源抢会话
    if (skipSoft) {
        _stopLockKeepAlive();
        _lockStepPlay(1, seq, ladder);
        return;
    }
    _lockStepPlay(0, seq, ladder);
}

function _lockPlaySuccess(from) {
    dbg('lockplay:result', 'REAL-' + from);
    _lockVerifyPending = false;
    _lastLockPlayFailed = false;
    _lockLadderActive = false;   // 【v2.9.9】阶梯功成：让位标志解除
    _clearLockNudge();
    try { navigator.mediaSession.playbackState = 'playing'; } catch(e) {}
    updateMediaPositionState();
}

// 【v2.9.5】抢救后应回到的播放位置：元数据未就绪的假播（currentTime 恒为 0）
// 直接换源/重挂会把断点丢掉 —— 用 progressDB 里保存的断点兜底
function _lockResumeTime() {
    var t = audio.currentTime;
    if (!(t > 0.5) && _currentTrackOrigUrl) {
        t = progressDB[_currentTrackOrigUrl] || 0;
    }
    return t;
}

// step：0 软播放；1 Blob 换轨（已离线缓存）；2 load 重挂当前 src；3 放弃
// 【v2.9.9】ladder 令牌贯穿全阶梯：重按播放/用户暂停递增 _lockLadderSeq，旧回调作废
function _lockStepPlay(step, seq, ladder) {
    if (ladder !== _lockLadderSeq) { dbg('lockplay:abort', 'ladderStale'); return; }   // 【v2.9.9】新一轮阶梯已接管
    if (seq !== _playSeq) { dbg('lockplay:abort', 'seqChanged'); return; }   // 【v2.9.5】切歌后旧阶梯作废
    if (step === 0) {
        updateMediaPositionState(0);   // 暂停时被钉住的锁屏时钟归位防假跑
        // 【v2.9.12】step0Settled 一次性护栏：阶段0 的两条续路 —— play() 被拒的
        // catch 与双采样判假的 verify 回调 —— 只放行先到的一条。旧版两路可先后
        // 都走：verify 判假降级进阶段1/2 后，换源的 audio.pause()/load() 会把仍
        // 挂起的阶段0 play() Promise 顶成 AbortError，迟到的 catch 在同一
        // ladder/seq 下（不 stale）再次 _lockStepPlay(1) —— 双开阶段1 并发换源
        // 互相覆盖、还顺手 clearTimeout 杀掉在跑阶梯的看门狗，阶梯卡死只能靠
        // 用户再按（"锁屏要多按几次才播"的残留根因）
        var step0Settled = false;
        var playPromise = audio.play();
        // 【v2.9.11】保活改在 play() 调用之后再停（旧版 _lockPlay 一进来就停）：
        // play() 调用的瞬间保活仍在播，音频会话零断档、无缝交接给主音频 ——
        // 唤醒瞬间若先停保活再 play，中间有一小段"零活跃音频"，系统可能就此
        // 收回会话把 play() 顶成假播。之后降级路径（阶段1/2 抢救期间）保活保持
        // 已停，不会与主音频抢会话；全阶梯判死由阶段3 重启保活续住会话
        _stopLockKeepAlive();
        if (playPromise !== undefined) {
            playPromise.catch(function(e) {
                if (step0Settled) {
                    // 已交接给后续步骤（verify 先到降级）：此时收到的多是阶段1/2
                    // 换源 pause()/load() 顶出来的 AbortError —— 忽略，不清看门狗、
                    // 不再重入 _lockStepPlay(1)（旧版双开阶段1 并发换源自相残杀）
                    dbg('lockplay:softPlayRejectIgnored', e && e.name);
                    return;
                }
                step0Settled = true;
                dbg('lockplay:softPlayReject', e && e.name);
                if (ladder !== _lockLadderSeq || seq !== _playSeq) return;
                // 【v2.9.9】play() 被明确拒绝（焦点被微信语音/导航占用、无手势权限）：
                // 不再白等 900ms 双采样，立即降级进下一层 —— 首次按压的体感等待大幅
                // 缩短，也少一分"以为没按上"的连按（resolve 但假播的仍由双采样兜底）
                clearTimeout(_lockPlayWatchdogTimer);
                _lockStepPlay(1, seq, ladder);
            });
        }
        _lockVerify(function(real) {
            if (step0Settled) return;   // 【v2.9.12】catch 已接管降级：迟到的验证结论作废
            step0Settled = true;
            if (ladder !== _lockLadderSeq) return;
            if (seq !== _playSeq) return;
            if (real) { _lockPlaySuccess('soft'); return; }
            _lockStepPlay(1, seq, ladder);
        }, seq, ladder);
        return;
    }

    if (step === 1) {
        var origUrl = _currentTrackOrigUrl;
        if (origUrl && _cacheStatus[origUrl] === 'cached') {
            dbg('lockplay:branch', 'blobSwap');
            _idbGet(origUrl, function(buffer) {
                if (ladder !== _lockLadderSeq || seq !== _playSeq) { dbg('lockplay:abort', 'idbStale'); return; }   // 【v2.9.5+2.9.9】期间已切歌/重按：不再创建/覆盖 Blob URL
                if (buffer && (buffer.size || buffer.byteLength) > 0) {
                    var blob = new Blob([buffer], { type: _guessMime(origUrl) });
                    _revokeCurrentObjectUrl();
                    _currentObjectUrl = URL.createObjectURL(blob);
                    _lockLoadAndPlay(_currentObjectUrl, _lockResumeTime(), 2500, function(ok) {
                        if (ladder !== _lockLadderSeq || seq !== _playSeq) return;
                        if (ok) { _lockPlaySuccess('blob'); return; }
                        _lockStepPlay(2, seq, ladder);
                    }, seq, ladder);
                } else {
                    _lockStepPlay(2, seq, ladder);
                }
            });
        } else {
            _lockStepPlay(2, seq, ladder);
        }
        return;
    }

    if (step === 2) {
        var curSrc = audio.src;
        if (!curSrc || curSrc === window.location.href) { _lockStepPlay(3, seq, ladder); return; }
        // 【v2.9.11】同一 URL 不重挂：阶段1 刚换上的新 Blob 都没起来（canplay 不来 /
        // 双采样判假），说明锁屏态下这个 src 就绪不了 —— 对同一 URL 再 loadRearm 一轮
        // 2.5s 必然同样失败，纯属多烧用户 2.5s 等待；直接进阶段3 判死
        if (_lockTriedLadder === ladder && _lockTriedSrc === curSrc) {
            dbg('lockplay:branch', 'loadRearmSkipSame');
            _lockStepPlay(3, seq, ladder);
            return;
        }
        dbg('lockplay:branch', 'loadRearm');
        _lockLoadAndPlay(curSrc, _lockResumeTime(), 2500, function(ok) {
            if (ladder !== _lockLadderSeq || seq !== _playSeq) return;
            if (ok) { _lockPlaySuccess('reload'); return; }
            _lockStepPlay(3, seq, ladder);
        }, seq, ladder);
        return;
    }

    // ---- 阶段3：放弃，提示用户点亮屏幕（v2.9.1 原兜底行为）----
    dbg('lockplay:result', 'FAKE-locked-giveup');
    _lockVerifyPending = false;
    _lastLockPlayFailed = true;
    _lockLadderActive = false;   // 【v2.9.9】阶梯收场：让位标志解除
    try { audio.pause(); } catch(e) {}
    // 【v2.9.10】显式重启静音保活：旧版靠上面 pause 事件隐式起保活，但中断类
    // 暂停（_wasPlayingBeforeHide=true）已不再起（会顶掉前台 App 的麦克风）。
    // 放弃抢救 = 会话即将闲置：这里续住会话，用户下一次锁屏按压阶段0 直接成功
    _startLockKeepAlive();
    try { navigator.mediaSession.playbackState = 'paused'; } catch(e) {}
    updateMediaPositionState(0);
    _setLockNudge('\uD83D\uDD12 请点亮屏幕后继续播放');
}

// 双采样验证：700ms 后取 t1，再 500ms 取 t2；真实推进量超阈值才算真播放。
// 【v2.9.11】500/400 → 700/500：锁屏按压瞬间系统刚把 webview 从冻结态唤醒，
// 硬件/网络未稳的前 ~500ms 可能一帧未吐 —— 旧阈值会把慢起步的真播放误判成
// 假播，一脚踹进阶段1 换源慢路径（用户侧就是按了没反应又连按）。阶段0 现在
// 是一律首跳，多等的 300ms 只发生在真正起不来声的坏会话上，值得
// 阈值按当前倍速缩放：0.5x 慢速精听时 500ms 真实推进仅 ~0.25s，固定阈值会误杀
// 【v2.9.5】seq 令牌：验证期间切歌立即作废，不再对切歌后的状态误判"假播"
function _lockVerify(cb, seq, ladder) {
    clearTimeout(_lockPlayWatchdogTimer);
    var verifyDone = false;
    _lockPlayWatchdogTimer = setTimeout(function() {
        if (verifyDone) return;
        if (ladder !== undefined && ladder !== _lockLadderSeq) { dbg('lockplay:abort', 'verifyStale'); return; }   // 【v2.9.9+2.9.11】新一轮阶梯已接管（stale 记日志，连按作废可观测）
        if (seq !== undefined && seq !== _playSeq) return;   // 【v2.9.5】验证期间切歌：作废
        var t1 = audio.currentTime;
        dbg('lockplay:verify1', 't1=' + t1.toFixed(2));
        // 内层句柄也存入 _lockPlayWatchdogTimer：用户点亮屏幕进前台时，
        // playing 事件的 clearTimeout 能一并取消，不再误判
        _lockPlayWatchdogTimer = setTimeout(function() {
            if (verifyDone) return;
            verifyDone = true;
            if (ladder !== undefined && ladder !== _lockLadderSeq) { dbg('lockplay:abort', 'verifyStale'); return; }   // 【v2.9.9+2.9.11】同上
            if (seq !== undefined && seq !== _playSeq) return;
            var t2 = audio.currentTime;
            var windowAdvanced = t2 - t1;
            dbg('lockplay:verify2', 't2=' + t2.toFixed(2) + ' delta=' + windowAdvanced.toFixed(2));
            var _rate = audio.playbackRate || 1;
            var _minAdv = Math.min(0.25, 0.4 * _rate * 0.6);
            cb(!audio.paused && windowAdvanced > _minAdv);
        }, 500);
    }, 700);
}

// 换源重启 + 播放 + 验证：canplay/loadedmetadata 就绪 → seek 回进度 → play → 采样
// 【v2.9.5】seq 令牌：期间切歌立即放弃旧曲目的换源重启（旧版会把用户刚切到的
// 新曲目 src 直接覆盖回旧曲目）
function _lockLoadAndPlay(src, rTime, timeoutMs, cb, seq, ladder) {
    var done = false;
    function finish(ok) {
        if (done) return;
        done = true;
        // 【v2.9.11】_lockSwappingSrc 计数器收口已随计数器一并移除：内部预期暂停改为
        // 一次性标记，由 'pause' 监听消费 / 200ms 兜底自清，不再依赖各收尾路径减数
        audio.removeEventListener('canplay', onReady);   // 【v2.9.9】先摘监听再判作废：过期回调也不泄漏
        audio.removeEventListener('loadedmetadata', onReady);
        audio.removeEventListener('error', onErr);
        clearTimeout(timer);
        if (ladder !== undefined && ladder !== _lockLadderSeq) { dbg('lockplay:abort', 'loadPlay-ladder'); return; }   // 【v2.9.9】新一轮阶梯已接管
        if (seq !== undefined && seq !== _playSeq) { dbg('lockplay:abort', 'loadPlay-seq'); return; }   // 【v2.9.5】切歌：放弃旧抢救
        if (!ok) { cb(false); return; }
        var p = audio.play();
        if (p !== undefined) p.catch(function(e) { dbg('lockplay:loadPlayReject', e && e.name); });
        _lockVerify(cb, seq, ladder);
    }
    var onReady = function() {
        if (audio.readyState < 1) return;
        try { audio.playbackRate = playbackRate; } catch(e) {}
        if (rTime > 0.5 && (!audio.duration || isNaN(audio.duration) || rTime < audio.duration - 0.5)) {
            try { audio.currentTime = rTime; } catch(e) {}
        }
        finish(true);
    };
    var onErr = function() { finish(false); };
    var timer = setTimeout(function() { finish(false); }, timeoutMs);
    audio.addEventListener('canplay', onReady);
    audio.addEventListener('loadedmetadata', onReady);
    audio.addEventListener('error', onErr);
    // 【v2.9.11】只在实际会派发 pause 事件时标记"内部预期暂停"（已暂停元素的
    // pause() 不派发事件）：'pause' 监听消费一次即清 + 200ms 兜底 —— 这一次程序性
    // 暂停不得杀看门狗/清验证标志/重启保活抢会话（旧版保活重启与主音频 play()
    // 争夺会话顶成假播 → 连按多轮全部自败）。也只罩这一次事件：等待期内用户
    // 真按暂停要照常走状态同步（v2.9.10 计数器罩整窗的收紧）
    if (!audio.paused) _expectInternalPause();
    try { audio.pause(); } catch(e) {}
    try {
        var finalSrc = (src.indexOf('blob:') === 0) ? src : _toNetworkUrl(src);
        _lockTriedSrc = finalSrc;      // 【v2.9.11】记录本轮阶梯已尝试换上的 src：阶段2 对同一 URL 不再重挂
        _lockTriedLadder = ladder;
        audio.src = finalSrc;
        audio.load();
    } catch(e) { finish(false); }
}

/* ===== 【v2.9.13】锁屏静音保活（<audio> 版：回归 + 反劫持） =====
   锁屏暂停的瞬间系统就开始倒计时收会话，需要一段【非静音元素、纯静音内容】的
   循环音频把页面的音频会话续住，锁屏再点播放才能直接恢复（配合上面的阶梯）。
   - 只在页面隐藏时启动；恢复播放 / 回前台自动停；10 分钟未恢复自动放弃（防耗电）
   - iOS 忽略 volume 属性，但音频内容本身是静音，不会出声
   - 全程 try/catch 静默失败（如页面已被系统挂起），不影响任何主流程
   【v2.9.13 决策回摆】v2.9.12 曾把本保活换成 Web Audio（静音 AudioContext 循环
   图）以摆脱"保活元素劫持锁屏 ▶/⏸ 状态"——真机两轮实测推翻：
   · AudioContext 在后台撑不过 ~4 秒（iOS 只认"正在播放的媒体元素"续会话，
     静音 WebAudio 图不是媒体元素，页面挂起时一并挂起）——实测锁屏停 4.5s 后
     阶梯全部 delta=0 失败（FAKE-locked-giveup）；
   · ctx.resume() 需前台手势：第 1 次锁屏暂停能保活，纯属前台 safePlay() 预热
     后 ctx 从未 suspend 过；第 1 次恢复时 _stopLockKeepAlive() 把 ctx
     suspend，第 2 次锁屏暂停时后台无手势 resume 被拒 → 保活必失败（真机
     "第 1 次能恢复、第 2 次不行"完全吻合）；
   · safePlay() 常驻 running 的 AudioContext 与微信录音的麦克风会话冲突，
     破坏了 v2.9.10 已修好的微信语音自动恢复。
   而 <audio> 保活真机实测能稳住 21 秒以上的锁屏会话（REAL-blob 一次起播）且
   不碰微信语音。唯一副作用（保活元素在播 → iOS 锁屏把 ▶/⏸ 面板显示成
   "播放中⏸"，用户点"继续"被派发成 MediaSession 'pause' 而非 'play'）改由
   setupMediaSession() 的 pauseAsPlay 转发 + 下方 'playing' 状态回写对冲 */
var _SILENT_WAV_DATAURI = 'data:audio/wav;base64,UklGRmQGAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YUAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA';
var _lockKeepAliveAudio = null;
var _keepAliveActive  = false;   // 【v2.9.13】保活逻辑态（元素真实在播与否以 !paused 为准）
var _keepAliveStartTs = 0;       // 【v2.9.13】本次保活启动时刻：pauseAsPlay 的 350ms 防抖基准
var _lockKeepAliveTimer = null;
var _LOCK_KEEPALIVE_MS = 10 * 60 * 1000;

function _ensureLockKeepAliveAudio() {
    if (_lockKeepAliveAudio) return _lockKeepAliveAudio;
    _lockKeepAliveAudio = document.createElement('audio');
    _lockKeepAliveAudio.loop = true;
    _lockKeepAliveAudio.preload = 'auto';
    _lockKeepAliveAudio.src = _SILENT_WAV_DATAURI;
    try { _lockKeepAliveAudio.volume = 0; } catch(e) {}
    // 【v2.9.13】反劫持对冲：保活元素一起播，iOS 锁屏就把 ▶/⏸ 切成"播放中⏸"、
    // Now Playing 时钟假跑 —— 起播瞬间把面板强制刷回"已暂停"：状态仍随主音频
    // 走、时钟钉死、元数据保持主曲目（nudge 提示态不覆盖）。锁屏因此尽量显示 ▶
    //（点击直派 'play'）；即便系统仍按"播放中"派发 'pause'，也由
    // setupMediaSession() 的 pauseAsPlay 转发兜住
    _lockKeepAliveAudio.addEventListener('playing', function() {
        if (!_keepAliveActive || !audio.paused) return;   // 主音频已在播：绝不能把面板刷成 paused
        try { navigator.mediaSession.playbackState = 'paused'; } catch(e) {}
        updateMediaPositionState(0);
        if (!_lockNudgeActive && playList[currentTrackIndex]) updateMediaSession(playList[currentTrackIndex]);
    });
    return _lockKeepAliveAudio;
}

function _startLockKeepAlive() {
    if (document.visibilityState !== 'hidden') return;   // 前台暂停不需要保活
    var ka = _ensureLockKeepAliveAudio();
    if (!ka) return;
    if (_keepAliveActive && !ka.paused) return;   // 已在保活（不重置 10 分钟定时器）
    _keepAliveActive = true;
    _keepAliveStartTs = Date.now();
    try {
        var p = ka.play();
        if (p && p.catch) p.catch(function() {
            // 【v2.9.15】启动失败必须回滚状态位：旧版 _keepAliveActive 残留 true，
            // 而 pauseAsPlay 只看标志不查元素实际在播 —— 保活没起来时锁屏一点
            // 就被误判成“想播放”转发 _lockPlay()，真暂停失效。回滚后该点击正常
            // 走真暂停分支（双保险：pauseAsPlay 条件同时补了元素在播检查）
            _keepAliveActive = false;
        });
    } catch(e) { _keepAliveActive = false; }
    clearTimeout(_lockKeepAliveTimer);
    _lockKeepAliveTimer = setTimeout(_stopLockKeepAlive, _LOCK_KEEPALIVE_MS);
    dbg('keepalive:start');
}

function _stopLockKeepAlive() {
    if (_lockKeepAliveTimer) { clearTimeout(_lockKeepAliveTimer); _lockKeepAliveTimer = null; }
    _keepAliveActive = false;
    if (_lockKeepAliveAudio && !_lockKeepAliveAudio.paused) {
        try { _lockKeepAliveAudio.pause(); dbg('keepalive:stop'); } catch(e) {}
    }
}

function setupMediaSession() {
    if (!('mediaSession' in navigator)) return;
    var ms = navigator.mediaSession;
    var handlers = [
        ['play', function() { _lockPlay(); }],   // v2.9.4：统一入口，四层重试阶梯（见 _lockPlay）
        ['pause', function() {
            // 【v2.9.13】pauseAsPlay 转发：保活 <audio> 在播期间，iOS 锁屏把 ▶/⏸
            // 面板显示成"播放中⏸"。用户想继续听、按锁屏按钮时，系统按面板状态
            // 派发的是 MediaSession 'pause' 而非 'play'（真机日志：连按 9 次全是
            // keepalive:start、无一 lockplay:enter —— 死循环实锤）。此时主音频
            // 本来就处于暂停态（保活启动的前提），这次"暂停"无主音频可停 ——
            // 用户点击的真实意图只能是继续播放。>350ms 防抖：刚起保活瞬间补发
            // 的 pause 噪声不转发；阶梯在跑时保活必已停（step 0 停保活），不会误伤
            if (document.visibilityState === 'hidden' && audio.paused && _keepAliveActive &&
                _lockKeepAliveAudio && !_lockKeepAliveAudio.paused &&
                (Date.now() - _keepAliveStartTs > 350)) {
                dbg('ms:pauseAsPlay');
                return _lockPlay();
            }
            clearTimeout(_lockPlayWatchdogTimer);
            _lockVerifyPending = false;
            _lockLadderSeq++;        // 【v2.9.9】用户明确暂停：作废在跑的锁屏阶梯（迟到回调不得再换 src 复活播放）
            _lockLadderActive = false;
            _consumeInternalPause();   // 【v2.9.11】阶梯刚标记的"内部预期暂停"一律作废：用户真按了暂停，
                                     // 接下来这次 pause 事件必须按真实事件走全套状态同步
            _clearMidTrackGuard();  // 【v2.9.9】曲中系统重试守护停止（用户主动停，不自动复活）
            audio.pause();
            _wasPlayingBeforeHide = false;
            // 【v2.9.11】状态同步不再单靠元素 pause 事件：阶梯换源窗口内元素可能已处于
            // paused（再 pause() 不派发事件），旧版此时锁屏面板的 ▶/⏸ 图标会卡在上一轮
            // 残留值上，用户看到的状态与实际相反 → 误按、连按。此处幂等补一遍
            try { navigator.mediaSession.playbackState = 'paused'; } catch(e) {}
            updateMediaPositionState(0);
            // 【v2.9.4】锁屏暂停瞬间用静音保活把音频会话续住（锁屏再点播放才不会假播）
            if (document.visibilityState === 'hidden') _startLockKeepAlive();
        }],
        // 【v2.9.7】锁屏/通知栏点上一首/下一首同样是明确的播放意图：后台暂停态下
        // 切歌后若被系统中断（导航播报等）占用焦点，_bgGuard 重试按"用户要播"处理
        ['previoustrack', function() { if (document.visibilityState === 'hidden') _wasPlayingBeforeHide = true; playPrev(); }],
        ['nexttrack',     function() { if (document.visibilityState === 'hidden') _wasPlayingBeforeHide = true; playNext(); }],
        ['seekbackward',  function(d) {
            var offset = (d && d.seekOffset !== undefined && d.seekOffset !== null) ? d.seekOffset : _seekStep;
            seekRelative(-offset);
        }],
        ['seekforward',   function(d) {
            var offset = (d && d.seekOffset !== undefined && d.seekOffset !== null) ? d.seekOffset : _seekStep;
            seekRelative(+offset);
        }],
        ['seekto',        function(d) {
            if (d && d.seekTime !== undefined && d.seekTime !== null && audio.duration) {
                // 【v2.9.4】改走 _doSeek：同步锁屏 positionState（防回弹/卡死）、
                // 清跟读定时器、对齐统计基准；保持原播放/暂停状态
                var wasPlaying = !audio.paused;
                var t = Math.max(0, Math.min(audio.duration - 0.5, d.seekTime));
                _doSeek(t, wasPlaying ? true : undefined);
                saveProgress();
            }
        }]
    ];
    for (var i = 0; i < handlers.length; i++) {
        try { ms.setActionHandler(handlers[i][0], handlers[i][1]); } catch(e) {}
    }
}

function clearMediaSession() {
    if (!('mediaSession' in navigator)) return;
    navigator.mediaSession.metadata = null;
}

function updateMediaPositionState(rateOverride) {
    if (!('mediaSession' in navigator) || !audio.duration || isNaN(audio.duration)) return;
    try {
        navigator.mediaSession.setPositionState({
            duration:     audio.duration,
            playbackRate: (rateOverride !== undefined) ? rateOverride : audio.playbackRate,
            position:     audio.currentTime
        });
    } catch(e) {}
}

// 【v2.9.5】切歌前先结算上一首：统计最后一截、断点落盘、显式暂停。
// 旧版直接改 currentTrackIndex/_currentTrackOrigUrl 后再换 audio.src：浏览器对
// "播放中换 src"会先补发 pause 事件，此时监听器读到的会话指针已指向新曲目 ——
// 旧曲断点被写进新曲的 progressDB（旧断点丢失）、旧曲最后几秒统计串记到新曲名下。
// 已自然播完（ended）的曲目不再落断点：ended 已删断点并归零会话进度，
// 重存会把"播完"状态复活成"停在结尾"。
function _settleCurrentTrack() {
    // 【v2.9.6】顺手停掉上一首的后台防假播看门狗：guard 的自杀条件是 seq 变化，
    // 而 settle 先于 _playSeq++ 执行，老 guard 还会再跑最多 1.5s —— 期间新曲目
    // 刚起播（currentTime=0 且未推进）可能被误判 frozen 拉进 _lockPlay，
    // 把用户刚切到的歌换源重挂、断点重设
    if (_bgGuardTimer) { clearInterval(_bgGuardTimer); _bgGuardTimer = null; }
    _clearMidTrackGuard();      // 【v2.9.9】曲中守护一并清：切歌后由 playTrack 的 _bgGuard 接管
    _lockLadderActive = false;  // 【v2.9.9】切歌：在跑的锁屏抢救阶梯让位（_playSeq 递增已令其回调作废）
    if (!audio.src || audio.src === window.location.href) return;
    if (audio.ended) {
        if (!audio.paused) _commitStatsDelta();   // 只补最后一截统计（timeupdate 到不了的部分）
        return;
    }
    if (!audio.paused) _commitStatsDelta();
    saveProgress();
    // 【v2.9.6】此处不更新 _activeAudioOrigUrl：pause() 触发的 'pause' 事件是异步
    // 派发的，届时 <audio> 里装的仍是旧曲目、会话指针可能已切到新曲目 ——
    // saveProgress/saveSession 依赖 _activeAudioOrigUrl（仍是旧曲）保证归属正确。
    // 新值由下一次 doPlay 赋值 audio.src 时更新
    try { audio.pause(); } catch(e) {}   // 显式暂停：此刻会话指针仍是旧曲，pause 监听器的结算归属正确
}

/* 【v2.9.7】后台自动下一首的静默重试：系统中断（导航播报/来电等占用音频焦点）期间
 * 用户在其它 App 里，toast 看不见还可能在回前台时闪现刷屏 —— 只打调试日志，
 * 焦点归还后的某次重试自然恢复播放。 */
function _bgRetryPlay() {
    try {
        var p = audio.play();
        if (p && p.catch) p.catch(function(e) { dbg('bgNext:retryReject', e && e.name); });
    } catch(e) {}
}

/* ===== 【v2.9.9】曲中系统中断守护：微信语音输入/来电/导航播报在曲目播放途中抢占
   音频焦点 → Chrome 直接暂停元素且焦点归还后不代为恢复（曲尾切歌场景归 _bgGuardTimer，
   本守护只管"曲中"）。启停由 'pause' 事件处理器 / 切歌结算 / 锁屏阶梯调度：
   · tick 1.5s：切歌 / 回前台 / 播完 / 媒体错误 / 用户停 / 阶梯接管 / 切歌守护接管 → 让位退出；
   · 暂停中：先按兵不动 12s（_MID_FIRST_RETRY_MS：微信按住说话典型 2~10s，立即
     重试会把前台 App 的麦克风会话顶掉），之后每 6s 静默重试 play()，90s 上限放弃；
   · 恢复后：双采样确认真出声（防 iOS 假播"无声播放中"），假播送 _lockPlay 阶梯。 */
function _clearMidTrackGuard() {
    if (_midTrackGuardTimer) { clearInterval(_midTrackGuardTimer); _midTrackGuardTimer = null; }
}
function _startMidTrackGuard() {
    _clearMidTrackGuard();
    _midRetryStartTs = Date.now();
    _midRetryLastTs  = 0;   // 0 = 首次重试不受 6s 节流限制（由 12s 首重试门槛统一放行）
    var seq = _playSeq;
    var midLast = -1;       // 恢复后的假播检测基线
    dbg('midGuard:start');
    _midTrackGuardTimer = setInterval(function() {
        if (seq !== _playSeq || document.visibilityState !== 'hidden' || _bgGuardTimer) {
            _clearMidTrackGuard();   // 切歌 / 回前台（恢复交前台路径）/ 切歌守护接管
            return;
        }
        if (audio.ended || audio.error) { _clearMidTrackGuard(); return; }   // 播完/错误：交给各自流程
        if (!_wasPlayingBeforeHide || _lockVerifyPending || _lastLockPlayFailed || _lockLadderActive) {
            _clearMidTrackGuard();   // 用户已停 / 锁屏阶梯接管
            return;
        }
        if (Date.now() - _midRetryStartTs > _BG_RETRY_MAX_MS) {
            _clearMidTrackGuard(); dbg('midGuard:giveup', 'retryTimeout');
            return;
        }
        if (!audio.paused) {
            // 恢复中：双采样确认真出声（假播 = paused 读 false 但 currentTime 冻结）
            if (midLast < 0) { midLast = audio.currentTime; return; }   // 记基线，下轮确认
            if (audio.currentTime - midLast > 0.25) {
                _pausedWhileHidden = false;   // 焦点归还自动恢复成功：回前台不再弹"点击播放继续"
                _clearMidTrackGuard(); dbg('midGuard:ok');
                return;
            }
            _clearMidTrackGuard(); dbg('midGuard:fakePlay');   // 假播：送锁屏抢救阶梯
            _lockPlay(true);   // 【v2.9.13】假播已被双采样实锤：直跳阶段1，不再白烧阶段0
            return;
        }
        var now = Date.now();
        // 【v2.9.10】首重试 12s 门槛：刚被抢走会话的前 ~12s 是微信按住说话/导航播报的
        // 典型窗口，此时 play() 重试会把对方麦克风顶掉 —— 先按兵不动，松手/播报结束
        // 后下一次 6s 节拍重试自然恢复
        if (now - _midRetryStartTs < _MID_FIRST_RETRY_MS) return;
        if (now - _midRetryLastTs >= _BG_RETRY_EVERY_MS) {   // 首轮 _midRetryLastTs=0 必然成立：门槛一过立即重试
            _midRetryLastTs = now;
            dbg('midGuard:sysPausedRetry');
            _bgRetryPlay();   // 静默重试：微信松手/通话挂断后焦点归还即恢复
        }
    }, 1500);
}

function playTrack(index) {
    if (index < 0 || index >= playList.length) return;
    var track = playList[index];
    if (!track) return;   // v2.9.4：防御（shuffleOrder 残留等可能取到 undefined）
    _stopLockKeepAlive();   // 【v2.9.13】切歌先停保活：暂停态保活期间按"下一首"，
                            // 残留的保活 <audio> 会占着会话、误导锁屏面板与新曲起播
    _settleCurrentTrack();   // 【v2.9.5】先结算上一首，再动任何会话指针
    clearTimeout(_autoNextTimer);
    clearTimeout(_lockPlayWatchdogTimer);

    _playSeq++;   // 【v2.9.5】本次播放请求令牌：异步回调凭令牌作废
    var seq = _playSeq;
    currentTrackIndex = index;
    _savePlayListCache();

    _latestPlayRequestUrl = track.url;

    var inner = document.getElementById('trackNameInner');
    if (inner) {
        inner.textContent = track.name;
        applyMarquee(inner);
    }
    updateMediaSession(track);
    document.getElementById('trackTime').textContent = '--:-- / --:--';
    document.getElementById('audioInfo').textContent = '';

    resetAB();
    _loadSubtitleForTrack(track.url, track.name);   // v2.6.0：探测并加载同名字幕
    updateFavHeart();
    renderListHighlight();
    startAudioInfoLoad(track.url);

    var savedTime = progressDB[track.url] || 0;
    _sessionCounted = false;
    _sessionSec     = 0;

    _currentTrackOrigUrl = track.url;
    _revokeCurrentObjectUrl(); // 清理上一首的内存占用
    _clearBookmarkDots();      // 【v2.9.5】旧曲书签点立即清除（旧版要等新曲 loadedmetadata 才刷）

    // 内部执行播放的逻辑
    var doPlay = function(srcUrl) {
        if (seq !== _playSeq || _latestPlayRequestUrl !== track.url) return; // 异步拦截（v2.9.5：令牌 + URL 双保险）
        audio.src = (srcUrl.indexOf('blob:') === 0) ? srcUrl : _toNetworkUrl(srcUrl);   // v2.7.0：特殊字符安全
        _activeAudioOrigUrl = track.url;   // 【v2.9.6】audio.src 真正装载的曲目（saveProgress/saveSession 写入键）
        audio.playbackRate = playbackRate;

        // 【修复A2】断点恢复必须等元数据就绪后再设置；readyState=0 时 iOS 会忽略 currentTime
        var _seekApplied = false;
        var applySaved = function() {
            if (_seekApplied) return;
            _seekApplied = true;
            if (savedTime > 2 && (!audio.duration || isNaN(audio.duration) || savedTime < audio.duration - 2)) {
                try { audio.currentTime = savedTime; } catch(e) {}
                if (document.visibilityState !== 'hidden') showToast('恢复进度: ' + fmtTime(savedTime));
            }
        };

        if (document.visibilityState === 'hidden') {
            // 后台切歌：先同步 play() 保住播放权限，断点在 loadedmetadata 后补设
            var mdHook = function() {
                audio.removeEventListener('loadedmetadata', mdHook);
                if (seq !== _playSeq || _latestPlayRequestUrl !== track.url) return;
                applySaved();
                try { audio.playbackRate = playbackRate; } catch(e) {}
            };
            audio.addEventListener('loadedmetadata', mdHook);
            safePlay();
            // 【v2.9.4】后台自动下一首的防假播兜底：锁屏"播完自动进下一首"
            // 假播时静默失效的场景，进 _lockPlay 阶梯（换 Blob/重挂）抢救。
            // 【v2.9.5 重写】旧版两个误判源：
            //   ① 拿换歌瞬间的 currentTime 当基准 —— 断点曲 mdHook seek 后
            //     currentTime 从 0 跳到断点（>0.3）立即"真实在播"，假播测不出来；
            //   ② 1.5s 单采样对弱网慢加载误杀 —— 元数据 >1.5s 才就绪会被拉进
            //     阶梯，把正在进行的加载杀掉重来、断点（currentTime 还是 0）也丢。
            // 现改为：元数据未就绪 → 宽限到 ~12s；就绪后双采样确认推进；
            // 判死进 _lockPlay 阶梯（阶梯内部用 progressDB 兜底断点）。
            // 【v2.9.6 修复】元数据就绪后的采样次数单独计数（_bgReadyTicks）：
            // 旧版沿用 _bgTicks —— 弱网下前 3 次 tick 都在等元数据（提前 return），
            // 第 4 次 tick 元数据刚就绪时 _bgTicks 已 >= 3，还没来得及做两次
            // 采样对比就单点误判 frozen，把正在正常加载的播放拉进 _lockPlay。
            // 句柄存全局 _bgGuardTimer，_settleCurrentTrack 切歌时顺手清掉。
            var _bgLast = -1, _bgTicks = 0, _bgReadyTicks = 0, _bgPausedFirstTs = 0;
            clearInterval(_bgGuardTimer);
            _clearMidTrackGuard();   // 【v2.9.9】切歌守护接管：曲中守护让位（结算处已清，这里兜住"结算 pause 事件后启动"的竞态）
            _bgRetryStartTs = Date.now();   // 【v2.9.7】本轮守护起点：系统中断重试的 90s 上限从这里计时
            _bgRetryLastTs  = 0;            // 0 = 首个 paused tick 立即允许重试一次（覆盖瞬时焦点闪断）
            _bgGuardTimer = setInterval(function() {
                if (seq !== _playSeq || document.visibilityState !== 'hidden') { clearInterval(_bgGuardTimer); _bgGuardTimer = null; return; }
                // 【v2.9.8】当前曲目加载报错（404/解码失败/断网）：error 监听器已按退避节奏重试
                //（1.5s/3s/4.5s）或 2s 后跳下一首 —— 此时守护看到的是"error 造成的 paused"与
                // "readyState 归零"，继续插手会误判成"系统中断暂停"（强拉 _bgRetryPlay 打乱
                // 退避节奏）或"noMeta 加载不动"（12s 后拉进 _lockPlay 阶梯换源重挂）→ 直接退出放行
                if (audio.error) { clearInterval(_bgGuardTimer); _bgGuardTimer = null; dbg('bgNext:stop', 'mediaError'); return; }
                // 【v2.9.7 修复：导航播报时后台自动下一首失效】旧版只要看到 paused
                // 就放弃守护 —— 后台播到曲尾自动切下一首时若恰逢导航播报/来电等
                // 临时占用音频焦点，Chrome 对"被系统挂起的会话"不放行程序化 play()
                //（新曲停在 0s 不出声）；焦点归还后 Chrome 也只自动恢复"挂起前正在
                // 出声"的元素，新曲从未开播无人恢复，列表就此停摆、必须手动续播。
                // 现区分三类暂停分别处理：
                //   ① 用户暂停（通知栏/锁屏/线控经 MediaSession pause 动作，该处理
                //      器已把 _wasPlayingBeforeHide 置 false）→ 尊重用户，放弃；
                //   ② 锁屏抢救阶梯正在接管（_lockVerifyPending）或已判定假播死局
                //      （_lastLockPlayFailed）→ 交给阶梯，不插手；
                //   ③ 系统中断（导航播报/来电/其它 App 抢焦点）→ 节流静默重试
                //      play()：播报间隙/通话结束焦点归还后 6s 内自动恢复下一首；
                //      90s 仍无果放弃（防与用户此时打开的其它音乐 App 长期抢焦点）。
                if (audio.paused) {
                    if (!_wasPlayingBeforeHide || _lockVerifyPending || _lastLockPlayFailed) {
                        clearInterval(_bgGuardTimer); _bgGuardTimer = null; return;   // 用户已停 / 阶梯接管：放弃
                    }
                    // 【v2.9.8】改名 _nowMs → _now：var 提升会让这个局部变量在整个 playTrack
                    // 作用域内遮蔽全局时间函数 _nowMs()，日后在此函数内调它必踩坑
                    var _now = Date.now();
                    if (_now - _bgRetryStartTs > _BG_RETRY_MAX_MS) {
                        clearInterval(_bgGuardTimer); _bgGuardTimer = null;
                        dbg('bgNext:giveup', 'retryTimeout');
                        return;
                    }
                    // 【v2.9.10】曲中类中断（新曲已出声后被抢焦点，currentTime > 0.5）
                    // 首次重试同样延迟 12s：立即重试会把微信按住说话的麦克风顶掉
                    //（与曲中守护同口径）；新曲还没出声（加载中 currentTime≈0）不
                    // 适用 —— v2.9.7 的"导航播报期间后台自动下一首"正是靠首个
                    // tick 立即重试拉起来的
                    var _midLikePause = (audio.currentTime > 0.5 && audio.readyState >= 1);
                    if (!_bgPausedFirstTs) _bgPausedFirstTs = _now;
                    var _retryGateOk = !_midLikePause || (_now - _bgPausedFirstTs >= _MID_FIRST_RETRY_MS);
                    if (_retryGateOk && _now - _bgRetryLastTs >= _BG_RETRY_EVERY_MS) {
                        _bgRetryLastTs = _now;
                        dbg('bgNext:sysPausedRetry');
                        _bgRetryPlay();   // 系统中断期间静默重试，不出 toast
                    }
                    return;   // 保持守护：等播报间隙焦点归还
                }
                _bgPausedFirstTs = 0;   // 【v2.9.10】恢复在播：下次中断重新计首拍
                _bgTicks++;
                if (audio.readyState < 1) {
                    if (_bgTicks >= 8) { clearInterval(_bgGuardTimer); _bgGuardTimer = null; dbg('bgNext:stuck', 'noMeta'); _lockPlay(); }
                    return;                                                      // 还在加载：不判死
                }
                _bgReadyTicks++;                                                  // 元数据就绪后的采样次数
                if (_bgLast >= 0 && audio.currentTime - _bgLast > 0.25) { clearInterval(_bgGuardTimer); _bgGuardTimer = null; return; }  // 真实在播
                _bgLast = audio.currentTime;
                if (_bgReadyTicks >= 3) { clearInterval(_bgGuardTimer); _bgGuardTimer = null; dbg('bgNext:stuck', 'frozen'); _lockPlay(true); }   // 【v2.9.13】frozen 已实锤：直跳阶段1（noMeta 不在此列，仍走阶段0）
            }, 1500);
        } else {
            var _metaLoaded = false;
            var cpHandler = function() {
                if (seq !== _playSeq || _latestPlayRequestUrl !== track.url) {
                    audio.removeEventListener('canplay', cpHandler);
                    audio.removeEventListener('loadedmetadata', cpHandler);
                    return;
                }
                if (_metaLoaded) return;
                _metaLoaded = true;
                audio.removeEventListener('canplay', cpHandler);
                audio.removeEventListener('loadedmetadata', cpHandler);
                applySaved();
                audio.playbackRate = playbackRate;
                safePlay();
                updateAudioInfo();
            };
            audio.addEventListener('canplay', cpHandler);
            audio.addEventListener('loadedmetadata', cpHandler);
            audio.load();
        }
    };

    // 【终极修复】如果是已缓存的音频，彻底抛弃 SW 拦截！
    // 强制走 IDB -> Blob -> ObjectURL，绕过 iOS 后台网络死锁 Bug
    if (_cacheStatus[track.url] === 'cached') {
        _idbGet(track.url, function(buffer) {
            if (seq !== _playSeq) return;   // 【v2.9.5】快速连点切歌时旧回调直接作废：
            // 不再创建 Blob、不覆盖新曲目正在使用的 _currentObjectUrl（旧版还会泄漏两个 URL）
            if (buffer && (buffer.size || buffer.byteLength) > 0) {   // v2.8.0：兼容 Blob 缓存
                var blob = new Blob([buffer], { type: _guessMime(track.url) });
                _currentObjectUrl = URL.createObjectURL(blob);
                doPlay(_currentObjectUrl);
            } else {
                doPlay(track.url); // 降级
            }
        });
    } else {
        doPlay(track.url); // 未缓存的走正常网络请求
    }
}

function playNext() {
    if (!playList.length) return;
    if (playMode === 'shuffle') {
        var pos = shuffleOrder.indexOf(currentTrackIndex);
        var next = pos + 1;
        if (next >= shuffleOrder.length) { genShuffle(); next = 0; }
        playTrack(shuffleOrder[next]);
    } else {
        playTrack((currentTrackIndex + 1) % playList.length);
    }
}
function playPrev() {
    if (!playList.length) return;
    if (playMode === 'shuffle') {
        var pos = shuffleOrder.indexOf(currentTrackIndex);
        playTrack(shuffleOrder[(pos - 1 + shuffleOrder.length) % shuffleOrder.length]);
    } else {
        playTrack((currentTrackIndex - 1 + playList.length) % playList.length);
    }
}

var _doSeekTimer = null;

function _doSeek(targetTime, forcePlay) {
    clearTimeout(_doSeekTimer);
    _clearShadowTimers();   // 【v2.7.0·P2-4.1】用户主动跳转：取消一切待执行的跟读自动跳回
    var shouldPlay = (forcePlay !== undefined) ? forcePlay : !audio.paused;
    var isLockScreen = (document.visibilityState === 'hidden');

    if (abA !== null && abB !== null) {
        if (targetTime < abA || targetTime > abB) {
            resetAB();
        }
    }

    // 【v2.9.1】seek 前先同步统计基准：timeupdate 若先于 seeked 触发，
    // 跳转距离不再被当成收听时长计入（小步长快退快进尤为明显）
    _lastAudioTime = targetTime;
    _lastWallClock = _nowMs();

    // 【修复A3】前台直接设置 currentTime，不再 pause + 500ms，高频 ±15s 不再卡顿
    try { audio.currentTime = targetTime; } catch(e) {}
    updateMediaPositionState(); // 立刻同步给 iOS 锁屏进度条，防回弹

    if (shouldPlay && audio.paused) {
        if (isLockScreen) {
            // 播放状态下快进：显式唤醒播放，防止 iOS 卡在缓冲态
            audio.play().catch(function(){});
        } else {
            safePlay();
        }
    }
}

function seekRelative(sec) {
    if (!audio.src || audio.src === window.location.href) return;
    var cur = audio.currentTime;
    if (isNaN(cur)) return;
    var dur = audio.duration;
    var newTime = Math.max(0, cur + sec);
    if (dur && !isNaN(dur) && isFinite(dur)) {
        newTime = Math.min(dur - 0.5, newTime);
    }
    _doSeek(newTime); // 【修复A3】不再强制开播，保持原有播放/暂停状态
    saveProgress();
}

// 【v2.9.4】播放模式持久化：重开 App 恢复上次退出时的循环/随机设置
var _PLAY_MODE_KEY = 'play_mode_v1';
function _savePlayMode() { try { localStorage.setItem(_PLAY_MODE_KEY, playMode); } catch(e) {} }

function cyclPlayMode() {
    if (playMode === 'list')   { playMode = 'single'; }
    else if (playMode === 'single') { playMode = 'shuffle'; if (!shuffleOrder.length) genShuffle(); }
    else                       { playMode = 'list'; }
    _savePlayMode();   // v2.9.4：持久化
    updateCycleBtn();
    var labels = { list:'列表循环', single:'单曲循环', shuffle:'随机播放' };
    showToast(labels[playMode]);
}

function updateCycleBtn() {
    var btn    = document.getElementById('cycleBtn');
    var iList  = document.getElementById('cycleIconList');
    var iSingle= document.getElementById('cycleIconSingle');
    var iShuf  = document.getElementById('cycleIconShuffle');
    var badge  = document.getElementById('cycleBadge');
    btn.className    = 'cycle-wrap';
    iList.style.display   = 'none';
    iSingle.style.display = 'none';
    iShuf.style.display   = 'none';
    badge.style.display   = 'none';

    if (playMode === 'list') {
        iList.style.display = 'block';
    } else if (playMode === 'single') {
        btn.className = 'cycle-wrap mode-single';
        iSingle.style.display = 'block';
        badge.style.display   = 'block';
    } else {
        btn.className = 'cycle-wrap mode-shuffle';
        iShuf.style.display = 'block';
    }
}

function genShuffle() {
    shuffleOrder = [];
    for (var i = 0; i < playList.length; i++) shuffleOrder.push(i);
    for (var i = shuffleOrder.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = shuffleOrder[i]; shuffleOrder[i] = shuffleOrder[j]; shuffleOrder[j] = tmp;
    }
    var cur = shuffleOrder.indexOf(currentTrackIndex);
    if (cur > 0) { var t = shuffleOrder[0]; shuffleOrder[0] = shuffleOrder[cur]; shuffleOrder[cur] = t; }
}

function startAudioInfoLoad(url) {
    var ext = url.split('?')[0].split('.').pop().toUpperCase();
    if (ext.length > 5 || ext.indexOf('/') > -1) ext = 'AUDIO';

    if (_fileSizeCache[url]) { updateAudioInfo(); return; }

    // 【修复B1】已缓存文件直接读 _idbSizeMap 拿大小，禁止为拿 byteLength 再整读一遍 IDB
    if (_cacheStatus[url] === 'cached') {
        if (_idbSizeMap[url]) {
            _fileSizeCache[url] = _idbSizeMap[url];
            updateAudioInfo();
        } else if (_currentTrackOrigUrl === url) {   // 【v2.9.5】切歌后旧曲的轮询不再覆盖新曲信息
            document.getElementById('audioInfo').textContent = ext;
        }
        return;
    }

    document.getElementById('audioInfo').textContent = ext + ' 读取中';

    var xhrDone = false;
    function tryXHR() {
        var xhr = new XMLHttpRequest();
        xhr.open('HEAD', _toNetworkUrl(url), true);   // v2.7.0：特殊字符文件名安全
        xhr.onreadystatechange = function() {
            if (xhr.readyState !== 4 || xhrDone) return;
            var sz = parseInt(xhr.getResponseHeader('Content-Length') || '0', 10);
            if (sz > 0) {
                xhrDone = true;
                _fileSizeCache[url] = sz;
                updateAudioInfo();
            } else {
                tryFromAudio();
            }
        };
        xhr.onerror = tryFromAudio;
        try { xhr.send(); } catch(e) { tryFromAudio(); }
    }

    function tryFromAudio() {
        if (xhrDone) return;
        var pollCount = 0;
        var pollTimer = setInterval(function() {
            pollCount++;
            if (window.performance && performance.getEntriesByName) {
                var entries = performance.getEntriesByName(_toNetworkUrl(url), 'resource');   // v2.7.0：与实际请求 URL（编码形式）对齐
                if (entries.length) {
                    var e = entries[entries.length - 1];
                    var sz = e.encodedBodySize || e.decodedBodySize || 0;
                    if (sz > 512) {
                        clearInterval(pollTimer);
                        if (!xhrDone) {
                            xhrDone = true;
                            _fileSizeCache[url] = sz;
                            updateAudioInfo();
                        }
                        return;
                    }
                }
            }
            if (pollCount > 20) {
                clearInterval(pollTimer);
                // 【v2.9.5】切歌后不再覆盖新曲目的码率/大小信息（旧版 6s 轮询跑满后
                // 直接把 audioInfo 写成旧曲扩展名）
                if (!xhrDone && _currentTrackOrigUrl === url) {
                    document.getElementById('audioInfo').textContent = ext;
                }
            }
        }, 300);
    }

    tryXHR();
}

function updateAudioInfo() {
    var url = _currentTrackOrigUrl || audio.src;
    if (!url) return;
    if (url.indexOf('blob:') === 0) {
        if (!_currentTrackOrigUrl) return;
        url = _currentTrackOrigUrl;
    }
    var ext  = url.split('?')[0].split('.').pop().toUpperCase();
    if (ext.length > 5 || ext.indexOf('/') > -1) ext = 'AUDIO';
    var dur  = audio.duration;
    var size = _fileSizeCache[url] || 0;

    var parts = [ext];
    if (size > 0 && dur && !isNaN(dur) && dur > 0) {
        var kbps = Math.round((size * 8) / dur / 1000);
        parts.push('~' + kbps + ' kbps');
        parts.push(fmtSize(size));
    } else if (size > 0) {
        parts.push(fmtSize(size));
    }
    document.getElementById('audioInfo').textContent = parts.join(' | ');
}

function fmtSize(b) {
    if (b >= 1048576) return (b / 1048576).toFixed(1) + ' MB';
    if (b >= 1024)    return Math.round(b / 1024) + ' KB';
    return b + ' B';
}

function buildSpeedWheel() {
    var wheel = document.getElementById('speedWheelScroll');
    wheel.innerHTML = '';
    var pad1 = document.createElement('div'); pad1.className = 'speed-wheel-pad'; wheel.appendChild(pad1);
    for (var i = 0; i < SPEED_OPTIONS.length; i++) {
        var opt = document.createElement('div');
        opt.className = 'speed-wheel-option';
        opt.textContent = fmtSpeed(SPEED_OPTIONS[i]);
        wheel.appendChild(opt);
    }
    var wheelPad = document.createElement('div'); wheelPad.className = 'speed-wheel-pad'; wheel.appendChild(wheelPad);

    wheel.addEventListener('scroll', function() {
        clearTimeout(_speedScrollTimer);
        _speedScrollTimer = setTimeout(applyWheelSpeed, 50);
    }, false);
}

function fmtSpeed(s) {
    return (s % 1 === 0 ? s.toFixed(1) : String(s)) + 'x';
}

function applyWheelSpeed() {
    var wheel = document.getElementById('speedWheelScroll');
    var idx = Math.round(wheel.scrollTop / WHEEL_ITEM_H);
    idx = Math.max(0, Math.min(idx, SPEED_OPTIONS.length - 1));
    var newSpeed = SPEED_OPTIONS[idx];
    document.getElementById('speedLiveBadge').textContent = fmtSpeed(newSpeed);
    var opts = wheel.querySelectorAll('.speed-wheel-option');
    for (var i = 0; i < opts.length; i++) {
        opts[i].className = 'speed-wheel-option' + (i === idx ? ' sel' : '');
    }
    if (newSpeed !== playbackRate) {
        playbackRate = newSpeed;
        audio.playbackRate = playbackRate;
        document.getElementById('speedLabel').textContent = fmtSpeed(playbackRate);
        var sBtn = document.getElementById('speedBtn');
        if (sBtn) sBtn.className = 'pill-btn' + (playbackRate !== 1.0 ? ' active' : '');
    }
}

function openSpeedSheet() {
    var wheel = document.getElementById('speedWheelScroll');
    var idx   = SPEED_OPTIONS.indexOf(playbackRate);
    if (idx < 0) idx = SPEED_OPTIONS.indexOf(1.0);
    if (idx < 0) idx = 4;

    document.getElementById('speedOverlay').style.display = 'block';
    document.getElementById('speedSheet').className = 'speed-sheet open';

    setTimeout(function() {
        wheel.scrollTop = idx * WHEEL_ITEM_H;
        document.getElementById('speedLiveBadge').textContent = fmtSpeed(SPEED_OPTIONS[idx]);
        applyWheelSpeed();
    }, 0);
}

function closeSpeedSheet() {
    document.getElementById('speedOverlay').style.display = 'none';
    document.getElementById('speedSheet').className = 'speed-sheet';
}

function _setWakeLockUI(on) {
    var btn   = document.getElementById('wakeLockBtn');
    var label = document.getElementById('wakeLockLabel');
    if (!btn) return;
    btn.className   = on ? 'pill-btn active' : 'pill-btn';
    label.textContent = on ? '常亮开' : '常亮关';
}

function _requestWakeLock(silent) {
    if (!('wakeLock' in navigator)) return;
    navigator.wakeLock.request('screen').then(function(wl) {
        wakeLockObj = wl;
        wl.addEventListener('release', function() {
            wakeLockObj = null;
            if (isWakeLockEnabled && document.visibilityState === 'visible') {
                _requestWakeLock(true);
            }
        });
        if (!silent) showToast('已开启屏幕常亮');
    }).catch(function(err) {
        // 原生 WakeLock 被拒（如屏幕已锁）：降级为无声视频保活，不再直接关闭常亮
        wakeLockObj = null;
        noSleepV.play().catch(function() {});
        if (!silent) showToast('已开启屏幕常亮（兼容模式）');
    });
}

function toggleWakeLock() {
    isWakeLockEnabled = !isWakeLockEnabled;
    _setWakeLockUI(isWakeLockEnabled);
    if (isWakeLockEnabled) {
        _requestWakeLock(false);
        if (!('wakeLock' in navigator)) {
            noSleepV.play().catch(function(){}); // 老 iOS 无原生 WakeLock：视频保活
        }
    } else {
        if (wakeLockObj) { try { wakeLockObj.release(); } catch(e){} wakeLockObj = null; }
        noSleepV.pause();
        showToast('已关闭屏幕常亮');
    }
}

var _wasPlayingBeforeHide = false;

document.addEventListener('visibilitychange', function() {
    if (document.visibilityState === 'hidden') {
        _wasPlayingBeforeHide = !audio.paused;
        saveSession();
        flushStats();          // 【v2.7.0·P2-4.3】退后台立即落盘统计与体积表
        _flushSizeMapSave();
        if (isWakeLockEnabled && wakeLockObj) {
            try { wakeLockObj.release(); } catch(e) {}
            wakeLockObj = null;
        }
    } else {
        _stopLockKeepAlive();   // 【v2.9.4】回前台：保活结束（前台点播放无手势限制）
        // 【v2.9.7】后台自动下一首仍卡在"系统中断"上（导航播报/来电占用音频焦点，
        // 守护重试还在等焦点）：回前台后无手势限制，直接续播，不再让用户手动点播放
        var _fgResumedByGuard = false;
        // 【v2.9.9】扩展：曲中守护存活（微信语音输入/来电等曲中系统中断，90s 窗口内用户没主动
        // 停过）→ 回前台同样直接续播，不再只弹"点击播放继续"；锁屏阶梯运行中则让位给阶梯
        if ((_bgGuardTimer || _midTrackGuardTimer) && audio.paused && _wasPlayingBeforeHide &&
            !_lockVerifyPending && !_lastLockPlayFailed && !_lockLadderActive) {
            dbg(_midTrackGuardTimer ? 'midGuard:fgResume' : 'bgNext:fgResume');
            safePlay();
            _clearMidTrackGuard();   // 【v2.9.9】前台已接管恢复：曲中守护立即收工（不等下个 tick 自杀）
            // 【v2.9.8】play() 的 'play' 事件是异步派发的，此刻 _pausedWhileHidden 往往仍为 true
            //（后台切歌卡在导航播报期间触发过 pause 事件）—— 不先清掉，下面的恢复块会立即
            // 撞进"系统中断暂停"分支：刚续播成功又把 _wasPlayingBeforeHide 置 false、弹出
            // "点击播放继续"的矛盾提示，600ms 死锁自检也随之失效。清标志 + 打标记双保险
            _pausedWhileHidden = false;
            _fgResumedByGuard = true;
        }
        if (isWakeLockEnabled) {
            _requestWakeLock(true);
            if (audio.paused && !('wakeLock' in navigator)) {
                noSleepV.play().catch(function(){}); // 仅老 iOS 用无声视频兜底
            }
        }
        if (_wasPlayingBeforeHide && audio.src) {
            if (audio.ended) {
                playNext();
            } else if (_pausedWhileHidden && !_fgResumedByGuard && audio.paused) {
                // 【修复A5】后台被电话/其他 App 中断造成的暂停，回前台不强行夺回焦点误续播
                //（fgResume 刚主动续播过的不算 —— 那是守护重试自己恢复的，别再弹暂停提示）
                // 【v2.9.10】补 audio.paused：锁屏阶梯功成后音频明明在播就别弹
                //"已暂停（可能被系统中断）"（历史 _pausedWhileHidden 残留值的误报）
                _wasPlayingBeforeHide = false;
                _pausedWhileHidden = false;
                showToast('播放已暂停（可能被系统中断），点击播放继续');
            } else {
                var checkTime = audio.currentTime;
                setTimeout(function() {
                    if (!_wasPlayingBeforeHide) return;
                    if (_isResumingFromLock) return;
                    _pausedWhileHidden = false;

                    if (audio.paused) {
                        // 锁屏点了播放但页面仍 paused → 尝试恢复
                        _iosLockScreenResume();
                        return;
                    }

                    // 【收紧自愈条件】仅在“声称在播、readyState正常、时间完全不动”时自愈
                    if (audio.readyState >= 2 && Math.abs(audio.currentTime - checkTime) < 0.05) {
                        console.warn('[LockScreen] 检测到前台死锁，自动重启播放');
                        var t = audio.currentTime;
                        audio.pause();
                        try { audio.currentTime = t; } catch(e) {}
                        safePlay();
                    }
                }, 600);
            }
        }
        // 【v2.9.15】切回前台强制同步字幕：后台期间 timeupdate 可能被系统挂起、
        // 或 hidden 态下的 scrollIntoView 被浏览器静默吞掉 —— _subActiveIdx 已被
        // 更新但滚动没生效，切回后下一次 timeupdate 又因 `idx === _subActiveIdx`
        // 早退永不补滚，字幕条/面板停在切出前的旧句子。此处按当前进度强制重算
        // + 面板开着时下一帧再强滚一次（iOS fixed 弹层刚恢复 layout 时首滚不可靠）
        if (_trackSub) {
            _updateSubTimeline(true);
            if (_isSubSheetOpen()) {
                _updateSubCtrlUI();
                requestAnimationFrame(function() {
                    if (_isSubSheetOpen()) _highlightSubLine(true);
                });
            }
        }
    }
});

window.addEventListener('pagehide', function() { saveSession(); flushStats(); _flushSizeMapSave(); });
window.addEventListener('beforeunload', function() { saveSession(); flushStats(); _flushSizeMapSave(); });

function handleABRepeat() {
    if (abA === null) {
        abA = audio.currentTime;
    } else if (abB === null) {
        abB = audio.currentTime;
        if (abB <= abA + 1) { abB = null; showToast('B点须在A点1秒之后'); return; }
        try { audio.currentTime = abA; } catch(e) {}
        if (_shadowPauseSec > 0) showToast('跟读模式：每遍之间停 ' + _shadowPauseSec + ' 秒');
    } else {
        abA = null; abB = null;
    }
    _updateABBtnUI();
    _updateABBand();
}
function resetAB() {
    clearTimeout(_abShadowTimer);   // 【v2.7.0·P2-4.1】清除 A-B 跟读停顿定时器
    _abShadowTimer = null;
    abA = null; abB = null;
    _abShadowWaiting = false;
    _updateABBtnUI();
    _updateABBand();
}
function _updateABBtnUI() {
    var btn = document.getElementById('abBtn');
    var txt = document.getElementById('abText');
    if (!btn || !txt) return;
    if (abA === null) {
        btn.className = 'learn-btn';
        txt.textContent = 'A-B重复';
    } else if (abB === null) {
        btn.className = 'learn-btn active';
        txt.textContent = '设B点';
    } else {
        btn.className = 'learn-btn active';
        txt.textContent = _shadowPauseSec > 0 ? ('跟读' + _shadowPauseSec + 's') : '循环中';
    }
}

// ===== A-B 区间可视化（进度条上的橙色区间带） =====
function _updateABBand() {
    var band = document.getElementById('abRangeBand');
    if (!band) return;
    if (abA === null || abB === null || !audio.duration || isNaN(audio.duration)) {
        band.style.display = 'none';
        return;
    }
    var l = Math.min(abA, abB), r = Math.max(abA, abB);
    band.style.display = 'block';
    band.style.left  = Math.max(0, (l / audio.duration) * 100) + '%';
    band.style.width = Math.min(100, (r - l) / audio.duration * 100) + '%';
}

// ===== 难点片段书签 =====
function _trackBookmarks() {
    var key = _currentTrackOrigUrl;
    if (!key) return null;
    var arr = bookmarksDB[key];
    return (arr && arr.length) ? arr : null;
}
// 【v2.9.5】单独抽出：切歌瞬间先清掉旧曲的书签点（旧版等新曲 loadedmetadata 才刷）
function _clearBookmarkDots() {
    var wrap = document.querySelector('.slider-wrapper');
    if (!wrap) return;
    var old = wrap.querySelectorAll('.bookmark-dot');
    for (var i = 0; i < old.length; i++) { if (old[i].parentNode) old[i].parentNode.removeChild(old[i]); }
}
function _renderBookmarkDots() {
    _clearBookmarkDots();
    var wrap = document.querySelector('.slider-wrapper');
    if (!wrap) return;
    var arr = _trackBookmarks();
    if (!arr || !audio.duration || isNaN(audio.duration)) return;
    for (var j = 0; j < arr.length; j++) {
        var dot = document.createElement('div');
        dot.className = 'bookmark-dot';
        dot.style.left = Math.max(0, Math.min(100, (arr[j] / audio.duration) * 100)) + '%';
        wrap.appendChild(dot);
    }
}
function addBookmarkAtCurrent() {
    var key = _currentTrackOrigUrl;
    if (!key || !audio.src || audio.src === window.location.href) { showToast('请先播放音频'); return; }
    var t = Math.floor(audio.currentTime || 0);
    if (!bookmarksDB[key]) bookmarksDB[key] = [];
    if (bookmarksDB[key].length >= 30) { showToast('书签最多 30 个'); return; }
    if (bookmarksDB[key].indexOf(t) > -1) { showToast('该秒已有书签'); return; }
    bookmarksDB[key].push(t);
    bookmarksDB[key].sort(function(a, b) { return a - b; });
    try { localStorage.setItem('ab_bookmarks_v1', JSON.stringify(bookmarksDB)); } catch(e) {}
    _renderBookmarkDots();
    showToast('🔖 已添加书签 ' + fmtTime(t));
}
function openBookmarkSheet() {
    var arr = _trackBookmarks();
    var sub  = document.getElementById('bmSub');
    var list = document.getElementById('bmList');
    if (!sub || !list) return;
    list.innerHTML = '';
    if (!arr) {
        sub.textContent = '当前曲目还没有书签（点“书签”按钮收藏当前秒数）';
    } else {
        sub.textContent = '共 ' + arr.length + ' 个难点标记，点击时间跳转';
        var key = _currentTrackOrigUrl;
        for (var i = 0; i < arr.length; i++) {
            (function(t) {
                var row = document.createElement('div');
                row.className = 'bs-row';
                row.innerHTML = '<span class="bs-row-icon">🔖</span>' +
                    '<div><div>难点 ' + fmtTime(t) + '</div></div>';
                var del = document.createElement('button');
                del.className = 'cm-del-btn';
                del.textContent = '删除';
                del.onclick = function(e) {
                    e.stopPropagation();
                    bookmarksDB[key] = bookmarksDB[key].filter(function(x) { return x !== t; });
                    if (!bookmarksDB[key].length) delete bookmarksDB[key];
                    try { localStorage.setItem('ab_bookmarks_v1', JSON.stringify(bookmarksDB)); } catch(e2) {}
                    _renderBookmarkDots();
                    openBookmarkSheet();
                };
                row.appendChild(del);
                row.onclick = function() {
                    try { audio.currentTime = t; } catch(e) {}
                    closeBookmarkSheet();
                };
                list.appendChild(row);
            })(arr[i]);
        }
    }
    document.getElementById('bmOverlay').classList.add('open');
    document.getElementById('bmSheet').classList.add('open');
}
function closeBookmarkSheet() {
    document.getElementById('bmOverlay').classList.remove('open');
    document.getElementById('bmSheet').classList.remove('open');
}
// 【v2.9.5】长按统一绑定：触屏 + 鼠标一起支持（旧版四个长按入口都只听
// touchstart/touchend，桌面浏览器长按无效）；click 捕获阶段拦截，短按仍走
// HTML 里的 onclick（v2.9.1 的"只拦截长按"语义原样保留）
// 【v2.9.6 修复】移动端长按松手误触发短按：touchstart/touchend 未阻止默认行为，
// iOS / Android 会在 touchend 后补发兼容鼠标事件链（mousedown → mouseup → click）。
// 兼容 mousedown 会把 longPressed 清掉，click 捕获层便不再拦截 → 长按切步长
// 松手多跳一次快退/快进、长按书签松手立刻建书签、长按🌙松手立刻取消"播完停"。
// 现在用触摸时间戳屏蔽 800ms 内的兼容 mousedown（浏览器补发链在 touchend 后
// 毫秒级到达，800ms 足够覆盖且不影响真实鼠标操作）。
function _bindLongPress(el, fn) {
    if (!el) return;
    var t = null, longPressed = false, lastTouchTs = 0;
    function _start() { longPressed = false; t = setTimeout(function() { t = null; longPressed = true; fn(); }, 500); }
    function _cancel() { if (t) { clearTimeout(t); t = null; } }
    el.addEventListener('touchstart', function() { lastTouchTs = Date.now(); _start(); }, { passive: true });
    el.addEventListener('touchend',   function() { lastTouchTs = Date.now(); _cancel(); });
    el.addEventListener('touchmove',  function() { lastTouchTs = Date.now(); _cancel(); });
    el.addEventListener('mousedown',  function(e) {
        if (e.button !== 0 || Date.now() - lastTouchTs < 800) return;   // 【v2.9.6】屏蔽触摸补发的兼容 mousedown
        _start();
    });
    el.addEventListener('mouseup',    _cancel);
    el.addEventListener('mouseleave', _cancel);
    el.addEventListener('click', function(e) {
        if (longPressed) { e.stopPropagation(); e.preventDefault(); longPressed = false; }
    }, true);
}

function _setupBookmarkButton() {
    var btn = document.getElementById('bmBtn');
    if (!btn) return;
    _bindLongPress(btn, openBookmarkSheet);
}

// ===== 精听步长：长按 15s 按钮在 3/5/10/15 间切换 =====
function _setupSeekStepButtons() {
    function cycleStep() {
        var steps = APP_CONFIG.SEEK_STEPS;
        var idx = steps.indexOf(_seekStep);
        idx = (idx + 1) % steps.length;
        _seekStep = steps[idx];
        try { localStorage.setItem('seek_step_v1', String(_seekStep)); } catch(e) {}
        _updateSeekStepLabels();
        showToast('快退/快进步长：' + _seekStep + ' 秒');
    }
    function attach(id) {
        var btn = document.getElementById(id);
        if (!btn) return;
        _bindLongPress(btn, cycleStep);
    }
    attach('seekBackBtn');
    attach('seekFwdBtn');
}
function _updateSeekStepLabels() {
    var b = document.getElementById('seekBackLabel');
    var f = document.getElementById('seekFwdLabel');
    if (b) b.textContent = _seekStep + 's';
    if (f) f.textContent = _seekStep + 's';
    // v2.9.1：字幕面板控制条上的步长标签同步
    var sb = document.getElementById('subSeekBackLabel');
    var sf = document.getElementById('subSeekFwdLabel');
    if (sb) sb.textContent = _seekStep + 's';
    if (sf) sf.textContent = _seekStep + 's';
}

// ===== 跟读（Shadowing）停顿：长按 A-B 按钮切换 =====
function _setupABLongPress() {
    var btn = document.getElementById('abBtn');
    if (!btn) return;
    _bindLongPress(btn, function() {
        var opts = APP_CONFIG.SHADOW_PAUSES;
        var idx = opts.indexOf(_shadowPauseSec);
        idx = (idx + 1) % opts.length;
        _shadowPauseSec = opts[idx];
        try { localStorage.setItem('ab_shadow_v1', String(_shadowPauseSec)); } catch(e) {}
        _updateABBtnUI();
        showToast(_shadowPauseSec > 0
            ? '跟读模式：循环到 B 点后停 ' + _shadowPauseSec + ' 秒'
            : '已关闭跟读停顿，恢复普通 A-B 循环');
    });
}

var _sleepTimerEnd  = 0;
var _sleepCountdown = null;
var _stopAfterTrack = false; // 【新增】长按🌙按钮开启：播完当前曲目后自动停止

function _updateTimerLabel() {
    var remaining = Math.max(0, _sleepTimerEnd - Date.now());
    var m = Math.floor(remaining / 60000);
    var s = Math.floor((remaining % 60000) / 1000);
    document.getElementById('timerLabel').textContent =
        m > 0 ? m + '分' + (s < 10 ? '0' : '') + s + '秒' : s + '秒';
    if (remaining <= 0) {
        clearInterval(_sleepCountdown);
        _sleepCountdown = null;
        document.getElementById('timerLabel').textContent = '定时';
    }
}

function setTimer() {
    // 【新增】如果当前处于"播完即停"模式，短按视为取消该模式
    if (_stopAfterTrack) {
        _stopAfterTrack = false;
        _updateTimerBtnUI();
        showToast('已取消"播完即停"');
        return;
    }
    if (sleepTimer) {
        clearTimeout(sleepTimer);  sleepTimer = null;
        clearInterval(_sleepCountdown); _sleepCountdown = null;
        document.getElementById('timerBtn').className  = 'pill-btn';
        document.getElementById('timerLabel').textContent = '定时';
        showToast('已取消定时');
        return;
    }
    var i = prompt('定时停止（分钟）:', '30');
    if (!i || isNaN(i) || parseFloat(i) <= 0) return;
    var ms = parseFloat(i) * 60000;
    _sleepTimerEnd = Date.now() + ms;
    document.getElementById('timerBtn').className = 'pill-btn active';
    _updateTimerLabel();
    _sleepCountdown = setInterval(_updateTimerLabel, 1000);
    sleepTimer = setTimeout(function() {
        audio.pause();
        clearInterval(_sleepCountdown); _sleepCountdown = null;  sleepTimer = null;
        document.getElementById('timerBtn').className  = 'pill-btn';
        document.getElementById('timerLabel').textContent = '定时';
        showToast('定时停止');
    }, ms);
    showToast('定时 ' + i + ' 分钟后停止');
}

// 【新增】长按🌙按钮：切换"播完当前曲目后自动停止"
function toggleStopAfterTrack() {
    if (!audio.src || audio.src === window.location.href) {
        showToast('请先播放歌曲');
        return;
    }
    if (sleepTimer) {
        showToast('请先取消当前的定时停止，再使用"播完即停"');
        return;
    }
    _stopAfterTrack = !_stopAfterTrack;
    _updateTimerBtnUI();
    showToast(_stopAfterTrack ? '🌙 本曲播完后将自动停止' : '已取消"播完即停"');
}

function _updateTimerBtnUI() {
    var btn   = document.getElementById('timerBtn');
    var label = document.getElementById('timerLabel');
    if (!btn || !label) return;
    if (_stopAfterTrack) {
        btn.className = 'pill-btn active';
        label.textContent = '播完停';
    } else if (!sleepTimer) {
        btn.className = 'pill-btn';
        label.textContent = '定时';
    }
}

function setupTimerLongPress(el) {
    if (!el) return;
    // 【v2.9.5】复用统一长按绑定（含鼠标支持）
    _bindLongPress(el, toggleStopAfterTrack);
}

var _pendingFavTrack = null;   // v2.9.1：列表项 🤍 → 弹窗 → “新建收藏夹”时的目标曲目暂存
function openPlaylistModal(targetTrack) {
    var track = targetTrack || playList[currentTrackIndex];
    if (!track) { showToast('请先播放歌曲'); return; }
    _pendingFavTrack = targetTrack || null;   // v2.9.1：记住本次弹窗的目标曲目（无参打开时回退当前曲目）
    var overlay = document.getElementById('playlistModal');
    overlay.style.display = '-webkit-flex';
    overlay.style.display = 'flex';
    var container = document.getElementById('playlistOptions');
    container.innerHTML = '';
    var keys = Object.keys(playlists);
    for (var k = 0; k < keys.length; k++) {
        (function(name) {
            var opt = document.createElement('div');
            opt.style.cssText = 'padding:16px 25px;border-bottom:0.5px solid var(--ios-sep);display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;font-size:17px;cursor:pointer;';
            var isIn = playlists[name].some(function(f) { return f.url === track.url; });
            opt.innerHTML = '<span style="margin-right:12px;">📁</span><span style="-webkit-flex:1;flex:1;">' + escHtml(name) + '</span>' + (isIn ? '<span style="color:var(--ios-blue);">✓</span>' : '');
            opt.onclick = function() { addToPlaylist(name, track); };
            container.appendChild(opt);
        })(keys[k]);
    }
}
function closePlaylistModal() {
    document.getElementById('playlistModal').style.display = 'none';
    _pendingFavTrack = null;   // v2.9.1：关弹窗即丢弃暂存目标，防止下次误用
}

/* 【v2.9.16】普通目录行内心形原地同步：加/移收藏后按实际收藏状态更新对应
   data-url 行的 .item-fav-heart（🤍↔❤️），不重绘列表 —— 虚拟滚动位置不丢。
   旧版从收藏弹窗加入后只刷了底部播放器心形（updateFavHeart），列表行的 ❤️
   要等切换目录重绘才出现 */
function _syncRowFavHearts(url) {
    if (!url) return;
    var isIn = Object.keys(playlists).some(function(k) {
        return playlists[k].some(function(f) { return f.url === url; });
    });
    var rows = document.querySelectorAll('#fileList .list-item');
    for (var r = 0; r < rows.length; r++) {
        if (rows[r].getAttribute('data-url') !== url) continue;
        var h = rows[r].querySelector('.item-fav-heart');
        if (h) {
            h.textContent = isIn ? '❤️' : '🤍';
            h.className = 'item-fav-heart' + (isIn ? ' fav-on' : '');
        }
    }
}

function addToPlaylist(name, targetTrack) {
    var track = targetTrack || playList[currentTrackIndex]; if (!track) return;
    var list = playlists[name];
    var idx  = -1;
    for (var i = 0; i < list.length; i++) { if (list[i].url === track.url) { idx = i; break; } }
    if (idx > -1) { list.splice(idx, 1); showToast('从【' + name + '】移除'); }
    else           { list.push(track);   showToast('已加入【' + name + '】'); }
    savePlaylists(); updateFavHeart(); closePlaylistModal();
    _syncRowFavHearts(track.url);   // 【v2.9.16】行内心形同步（toggle 移除后也会按实际状态变回 🤍）
    if (currentPath === 'virtual:list:' + name) renderTracksInPlaylist(name);
}

function createNewPlaylistFromModal(targetTrack) {
    var name = prompt('新收藏夹名称:')
    if (name && name.trim()) {
        var c = name.trim();
        // 【v2.9.10】危险键拦截 + 撞名语义修正：输入已有夹名时旧版走 addToPlaylist
        // 的 toggle 逻辑，目标曲目已在夹中会被【反向移除】—— 新建夹却丢歌
        if (c === '__proto__' || c === 'constructor' || c === 'prototype') { showToast('该名称不可用'); return; }
        var existed = Object.prototype.hasOwnProperty.call(playlists, c);
        if (!existed) playlists[c] = [];
        // v2.9.1：优先用弹窗暂存的目标曲目 —— 旧版无参调用时回退 playList[currentTrackIndex]，
        // 想把列表里的 A 曲加进新建夹，建好却装进了正在播放的 B 曲（或无歌时静默失败）
        var track = targetTrack || _pendingFavTrack || playList[currentTrackIndex];
        if (track) {
            var list = playlists[c];
            var has = list.some(function(f) { return f.url === track.url; });
            if (!has) { list.push(track); showToast('已加入【' + c + '】'); }
            else { showToast('已在【' + c + '】中'); }
            savePlaylists(); updateFavHeart(); closePlaylistModal();
            _syncRowFavHearts(track.url);   // 【v2.9.16】行内心形同步：新夹加歌后列表行立即变红
            if (currentPath === 'virtual:list:' + c) renderTracksInPlaylist(c);
        } else {
            savePlaylists(); showToast('已创建收藏夹【' + c + '】' + (existed ? '（夹已存在）' : '')); closePlaylistModal();
        }
    }
}

function updateFavHeart() {
    var track = playList[currentTrackIndex];
    var btn   = document.getElementById('mainFavBtn');
    if (!btn) return;
    if (!track) { btn.textContent = '🤍'; return; }
    var keys  = Object.keys(playlists);
    var isIn  = keys.some(function(k) { return playlists[k].some(function(f) { return f.url === track.url; }); });
    btn.textContent = isIn ? '❤️' : '🤍';
}

function toggleQuickFav(track) {
    // 【修复A4】改为闭包直传 track 对象，彻底避免文件名含单引号时内联 onclick 拼接崩溃
    if (!track || !track.url) return;
    var targets = Object.keys(playlists).filter(function(n) {
        return playlists[n].some(function(f) { return f.url === track.url; });
    });
    if (targets.length > 0) {
        for (var i = 0; i < targets.length; i++) {
            playlists[targets[i]] = playlists[targets[i]].filter(function(f) { return f.url !== track.url; });
        }
        showToast('已取消收藏');
        savePlaylists(); updateFavHeart();
        if (currentPath.indexOf('virtual:list:') === 0) {
            // 收藏夹视图内移除：条目必须从列表消失，整表重绘
            filterList();
        } else {
            // 【v2.9.16】普通目录原地只更新该行心形（v2.9.15 口径收敛进
            // _syncRowFavHearts）：旧版无脑 filterList() -> renderList() 会清空
            // 虚拟滚动列表、重置回前 80 条，已滚出去的内容全部消失
            _syncRowFavHearts(track.url);
        }
    } else {
        openPlaylistModal(track);
    }
}
function savePlaylists() { try { localStorage.setItem('my_playlists_v3', JSON.stringify(playlists)); } catch(e) {} }

function saveProgress() {
    // 【v2.9.6】写入键用 _activeAudioOrigUrl（<audio> 里真正装载的曲目）：
    // 切歌结算的 pause 事件是异步派发的，此时 _currentTrackOrigUrl 已指向新曲 B、
    // <audio> 里装的还是旧曲 A 的进度 —— 旧版会把 A 的断点写进 progressDB[B]
    //（跨曲污染）。_activeAudioOrigUrl 只在 doPlay 赋值 audio.src 时更新，
    // 污染窗口期内它仍是旧曲 A，归属正确
    var progKey = _activeAudioOrigUrl || _currentTrackOrigUrl || audio.src;
    if (progKey && progKey.indexOf('blob:') !== 0 && audio.currentTime > 0) {
        try { progressDB[progKey] = audio.currentTime; localStorage.setItem('audio_progress_v2', JSON.stringify(progressDB)); } catch(e) {}
        saveSession();
        _updateLearningBadges(); // 需求2：列表里的“上次听到哪里”实时刷新
    }
}

function fetchDirectory(url) {
    if (url === 'virtual:folders') { _clearSearchInput(); renderPlaylistFolders(); return; }
    if (url.indexOf('virtual:list:') === 0) { _clearSearchInput(); renderTracksInPlaylist(url.replace('virtual:list:', '')); return; }

    // 【需求1】规范编码：无论传入原始中文路径还是已被百分比编码的路径，
    // 都先统一解码成唯一标准形式，之后只做一次 encodeURIComponent，杜绝双重编码
    var prefix = _normPathPrefix(url);
    url = SITE_ROOT.replace(/\/$/, '') + '/' + prefix;

    // 目录导航历史栈：进入新目录时压栈，返回优先弹栈（保留精确路径与斜杠格式）
    if (!_suppressDirStackPush && currentPath && currentPath !== url &&
        currentPath.indexOf('virtual:') !== 0) {
        dirStack.push(currentPath);
        if (dirStack.length > 80) dirStack.shift();
    }
    _suppressDirStackPush = false;

    _clearSearchInput();   // 需求1.3：切换目录清空搜索框，避免残留搜索词造成“目录为空”
    currentPath = url;
    _onlyCachedFilter = false;

    // 【v2.7.0·P0-1.6】切入新目录立即清空上一目录的浏览数据：
    // 请求失败时兜底逻辑绝不能把旧目录残留的 browseAudioList 当成本目录结果渲染
    //（独立于播放队列 playList，后台播放不受影响）
    fileList = [];
    browseAudioList = [];
    browseSubtitleMap = {};

    document.getElementById('currentFolder').textContent = '/' + prefix;

    // 开局就离线，不用等请求报错/超时，直接走离线兜底
    if (navigator.onLine === false) {
        dbg('fetchDirectory:offlineSkip', url);
        _fallbackOffline();
        return;
    }

    // 【v2.7.0·P1-2.2】递增序列号 + AbortController：
    // 快速连续切换目录时旧请求立即中止，过期回调一律丢弃，杜绝旧响应覆盖新页面
    _dirReqSeq++;
    var seq = _dirReqSeq;
    if (_dirAbortCtl) { try { _dirAbortCtl.abort(); } catch(e) {} }
    _dirAbortCtl = (typeof AbortController !== 'undefined') ? new AbortController() : null;

    // 【v2.7.0·P1-2.2】SWR：已缓存过的目录 0ms 瞬开（无“连接中”白屏），网络仅做后台静默校验
    var cached = _dirCacheGet(prefix);
    if (cached) {
        parseDirectoryJSON(cached, prefix);
        if (_pendingSession) _applyPendingSession();
        _dirFetchAndRevalidate(prefix, seq, true);
        return;
    }

    document.getElementById('fileList').innerHTML = '<div style="text-align:center;padding:20px;color:gray;">连接中</div>';
    _dirFetchAndRevalidate(prefix, seq, false);
}

// 【v2.7.0·P1-2.2/2.3】目录网络请求：单次 6s 超时；
//   无缓存（首次进入）→ 自动退避重试 2 次（500ms / 1200ms）→ 仍失败进离线兜底（带点击重试）；
//   有缓存已瞬开 → 后台最多静默重试 1 次，失败静默降级不打扰用户
function _dirFetchAndRevalidate(prefix, seq, fromCache) {
    var attempt = 0;
    var maxRetry = fromCache ? 1 : 2;
    var delays = fromCache ? [800] : [500, 1200];

    var doFetch = function() {
        if (seq !== _dirReqSeq) return;   // 已切走：丢弃
        var apiUrl = API_ROOT + '/_api/list?prefix=' + encodeURIComponent(prefix);
        var ctl = _dirAbortCtl;
        var timer = setTimeout(function() {
            if (ctl) { try { ctl.abort(); } catch(e) {} }
        }, 6000);
        fetch(apiUrl, ctl ? { signal: ctl.signal } : undefined)
            .then(function(res) {
                clearTimeout(timer);
                if (seq !== _dirReqSeq) return;
                if (!res.ok) throw new Error('HTTP ' + res.status);
                return res.json();
            })
            .then(function(data) {
                if (seq !== _dirReqSeq) return;
                // 先取出旧缓存快照再落盘（落盘会覆盖 _dirMemCache，顺序反了比对恒等 → 永不刷新）
                var prev = _dirMemCache[prefix] && _dirMemCache[prefix].data;
                _dirCacheSave(prefix, data);
                if (fromCache) {
                    // 后台校验：内容一致 → 静默结束不重绘（防闪烁与滚动跳动）；有变更 → 保持滚动位置刷新
                    if (!_dirDataEquals(prev, data)) {
                        var sc = document.getElementById('scrollContent');
                        var keepTop = sc ? sc.scrollTop : 0;
                        parseDirectoryJSON(data, prefix);
                        // 【v2.9.1】用户正在搜索/筛选时刷新目录，重绘后原样恢复筛选视图
                        //（旧版直接覆盖成全量列表，输入一半被后台校验冲掉）
                        var _siEl = document.getElementById('searchInput');
                        if ((_siEl && _siEl.value) || _onlyCachedFilter) filterList();
                        if (sc) { try { sc.scrollTop = keepTop; } catch(e) {} }
                        // 【v2.9.6】目录内容变化联动字幕：正在播放的曲目属于该目录且
                        // ① 此前无字幕（目录里后补了字幕）或 ② 出现更高优先级新字幕
                        // 时自动重新匹配（详见 _syncSubAfterDirRefresh）
                        setTimeout(_syncSubAfterDirRefresh, 0);
                    }
                } else {
                    parseDirectoryJSON(data, prefix);
                    if (_pendingSession) _applyPendingSession();
                }
            })
            .catch(function(err) {
                clearTimeout(timer);
                if (seq !== _dirReqSeq) return;
                var offline = (navigator.onLine === false);
                // JSON 解析错误（服务端返回异常内容）不重试；超时/网络/5xx 自动退避重试
                var retryable = !(err && err.name === 'SyntaxError');
                if (attempt < maxRetry && retryable && !offline) {
                    var backoff = delays[Math.min(attempt, delays.length - 1)];
                    attempt++;
                    setTimeout(function() {
                        if (seq !== _dirReqSeq) return;
                        doFetch();
                    }, backoff);
                    return;
                }
                if (fromCache) return;   // 有缓存：静默降级，不打扰
                if (offline) _prependOfflineNotice('📶 当前离线');
                _fallbackOffline();
            });
    };
    doFetch();
}

// 目录数据一致性快速比对：全量 name+key 轻量对比（O(n) 字符串比较，远轻于整对象序列化）
// 【v2.9.1】旧版只比长度+首尾：中间位置增删等量文件或重命名时缓存永不刷新
function _dirDataEquals(a, b) {
    if (!a || !b) return false;
    var fa = a.folders || [], fb = b.folders || [];
    var va = a.files || [],   vb = b.files || [];
    if (fa.length !== fb.length || va.length !== vb.length) return false;
    for (var i = 0; i < va.length; i++) {
        if (va[i].name !== vb[i].name || va[i].key !== vb[i].key) return false;
    }
    for (var j = 0; j < fa.length; j++) {
        if (fa[j].name !== fb[j].name || fa[j].path !== fb[j].path) return false;
    }
    return true;
}

function _clearSearchInput() {
    clearTimeout(_searchTimer);   // 【v2.9.1】切目录时取消未触发的防抖重绘，不再闪一下过滤结果
    _searchTimer = null;
    var si = document.getElementById('searchInput');
    if (si && si.value) si.value = '';
}

// 【v2.7.0·P1-3.4】网络请求专用 URL：把 pathname 按 / 分段，先安全解码再单次编码。
// 文件名含 ? # % 时 HTTP 请求不会被截断；存储 Key（IDB/统计/收藏）仍用解码形式，完全兼容旧缓存。
function _toNetworkUrl(rawUrl) {
    var s = String(rawUrl || '');
    if (s.indexOf('blob:') === 0) return s;
    var m = /^(https?:\/\/[^\/]+)(\/.*)?$/.exec(s);
    if (!m || !m[2]) return s;   // 无路径的裸域名原样返回
    var segs = (m[2] || '/').split('/');
    for (var i = 0; i < segs.length; i++) {
        if (segs[i] === '') continue;
        var dec = segs[i];
        try { dec = decodeURIComponent(segs[i]); } catch(e) {}
        try { segs[i] = encodeURIComponent(dec); } catch(e2) {}
    }
    return m[1] + segs.join('/');
}

// 把任意形式（未编码 / 已编码 / 带域名）的路径统一为“解码后的相对 prefix”
function _normPathPrefix(url) {
    var p = String(url || '');
    if (p.indexOf(SITE_ROOT) === 0) {
        p = p.slice(SITE_ROOT.length);
    } else if (p.indexOf('http') === 0) {
        try { p = new URL(p).pathname; } catch(e) { p = ''; }
    }
    p = p.replace(/^\/+/, '').replace(/\/+$/, '/');
    try { p = decodeURIComponent(p); } catch(e) { /* 含非法 % 字符时保持原样 */ }
    return p;
}

// ===== 多目录列表缓存（SWR：在线实时拉取，断网用最近缓存） =====
var _DIR_CACHE_KEY = 'dir_cache_v2';
function _dirCacheSave(prefix, data) {
    if (!data) return;
    var slim = { folders: data.folders || [], files: data.files || [] };
    _dirMemCache[prefix] = { t: Date.now(), data: slim };   // 【v2.7.0】内存层同步
    try {
        var cache = JSON.parse(localStorage.getItem(_DIR_CACHE_KEY) || '{}');
        cache[prefix] = { t: Date.now(), data: slim };
        var keys = Object.keys(cache);
        if (keys.length > 40) {
            keys.sort(function(a, b) { return cache[a].t - cache[b].t; });
            for (var i = 0; i < keys.length - 40; i++) delete cache[keys[i]];
        }
        localStorage.setItem(_DIR_CACHE_KEY, JSON.stringify(cache));
    } catch(e) {}
}
function _dirCacheGet(prefix) {
    var m = _dirMemCache[prefix];   // 【v2.7.0】先查会话内存缓存（SWR 秒开的关键路径）
    if (m && m.data && Date.now() - m.t < 14 * 86400000) return m.data;
    try {
        var cache = JSON.parse(localStorage.getItem(_DIR_CACHE_KEY) || '{}');
        var hit = cache[prefix];
        if (hit && hit.data && Date.now() - hit.t < 14 * 86400000) {
            _dirMemCache[prefix] = hit;
            return hit.data;
        }
    } catch(e) {}
    return null;
}

function _fallbackOffline() {
    setCompact(false);
    // 升级：优先用多目录列表缓存还原完整目录层级（含子目录，可继续点进去）
    var prefix = _normPathPrefix(currentPath);
    var cachedDir = _dirCacheGet(prefix);
    if (cachedDir) {
        parseDirectoryJSON(cachedDir, prefix);
        _prependOfflineNotice('📶 离线模式 · 显示最近目录列表');
        if (_pendingSession) _applyPendingSession();
        return;
    }
    _restorePlayListCache();
    if (browseAudioList.length > 0 || playList.length > 0) {
        var list = (browseAudioList.length > 0) ? browseAudioList : playList;
        renderList(list, false);
        // 【修复需求1.4】提示条必须在 renderList 之后插入，否则会被整容器清空覆盖
        _prependOfflineNotice('📶 离线模式 · 显示上次目录');
        if (_pendingSession) _applyPendingSession();
    } else {
        // 【v2.7.0·P1-2.3】显式“点击重试”，不再让用户卡在错误页
        var _fb = document.getElementById('fileList');
        _fb.innerHTML = '';
        var _tip = document.createElement('div');
        _tip.style.cssText = 'padding:20px;color:red;text-align:center;';
        _tip.textContent = '无法连接服务器';
        var _rb = document.createElement('button');
        _rb.style.cssText = 'display:block;margin:4px auto 0;padding:10px 24px;background:#007aff;color:#fff;border:none;border-radius:10px;font-size:14px;font-weight:600;';
        _rb.textContent = '点击重试';
        _rb.onclick = function() { fetchDirectory(currentPath); };
        _tip.appendChild(_rb);
        _fb.appendChild(_tip);
    }
}

function _prependOfflineNotice(text) {
    var container = document.getElementById('fileList');
    var notice = document.createElement('div');
    notice.style.cssText = 'padding:12px 16px;text-align:center;color:var(--ios-subtext);font-size:13px;background:rgba(255,149,0,0.10);';
    notice.textContent = text;
    container.insertBefore(notice, container.firstChild);
}

// ===== v2.8.0 多字幕索引 =====
// browseSubtitleMap: { base: [ {url, ext}, ... ] } —— 同名多字幕共存
// （v2.7.0 及之前是单值映射，xxx.lrc / xxx.srt / xxx.ass 同名时互相覆盖，实际选中"目录里最后一个"，不可控）
function _pushSubIndex(base, url, ext) {
    if (!base) return;
    var arr = browseSubtitleMap[base];
    if (!arr) arr = browseSubtitleMap[base] = [];
    for (var i = 0; i < arr.length; i++) {
        if (arr[i].url === url) return;
    }
    arr.push({ url: url, ext: ext });
}
function _subExtPrio(ext) {
    return ext === 'lrc' ? 0 : (ext === 'srt' ? 1 : (ext === 'ass' ? 2 : 3));
}
/* 【v2.9.14】任意后缀变体通用匹配（取代 v2.8.0 固定猜词表 _SUB_LANG_SUFFIXES）：
   旧表只认 zh/chs/en/双语 等枚举，engchs 这类复合标签完全匹配不上 ——
   "主文件名.srt + .eng.srt + .engchs.srt + .chs.srt" 4 个字幕只见 3 个。
   新口径：字幕主名 = 音频主名 + 一个分隔符（. _ - 空格）+ 任意标签。
   标签须非空、不含 "." 与空格（防 "01 extra.zh" 误认成 01 的变体；
   含 "-" / "_" 的 zh-cn / en_zh 等复合语言标签正常识别）。 */
function _subVarTagOfKey(kLow, lowBase) {
    kLow = String(kLow || '').toLowerCase();
    lowBase = String(lowBase || '').toLowerCase();
    if (!lowBase || kLow === lowBase || kLow.length <= lowBase.length + 1) return null;
    if (kLow.indexOf(lowBase) !== 0) return null;
    var sep = kLow.charAt(lowBase.length);
    if (sep !== '.' && sep !== '_' && sep !== '-' && sep !== ' ') return null;
    var tag = kLow.slice(lowBase.length + 1);
    if (!tag || tag.indexOf('.') >= 0 || tag.indexOf(' ') >= 0) return null;
    return tag;
}
// 【v2.9.14】曲目主名（无扩展名）提取：优先用曲目名（目录 JSON 原始文件名），无则从 URL 解码
function _subTagBaseOf(trackName, trackUrl) {
    var b = String(trackName || '').replace(/\.[^.]+$/, '');
    if (!b) {
        var fn = '';
        try { fn = decodeURIComponent(String(trackUrl || '').split('/').pop() || ''); } catch(e) { fn = String(trackUrl || '').split('/').pop() || ''; }
        b = fn.replace(/\.[^.]+$/, '');
    }
    return b;
}
// 【v2.9.14】候选字幕 URL → 类型标签：主文件名.engchs.srt → 'engchs'；主文件名.srt → ''（原文）
function _subTagForUrl(url, tagBase) {
    var fn = '';
    try { fn = decodeURIComponent(String(url).split('/').pop() || ''); } catch(e) { fn = String(url).split('/').pop() || ''; }
    var stemL = fn.replace(/\.(lrc|srt|ass)$/i, '').toLowerCase();
    var low = String(tagBase || '').toLowerCase();
    if (!low || stemL === low) return '';
    var t = _subVarTagOfKey(stemL, low);
    return t ? t : stemL;   // 命名对不上（如改过主名）：整 stem 兑底，仍可展示与切换
}
// 【v2.9.14】候选排序比较器：.lrc > .srt > .ass，同格式文件名短者优先
function _subByPrio(a, b) {
    var d = _subExtPrio(a.ext) - _subExtPrio(b.ext);
    if (d) return d;
    return a.url.length - b.url.length;
}
// 【v2.9.14】按"默认字幕类型"重排候选（稳定排序，未命中原相对顺序不变）：
//   'auto' 不动；'exact' = 无后缀原文优先；任意标签 = 命中该标签者提到最前
function _applySubDefaultOrder(cands, trackName, trackUrl) {
    if (!cands || cands.length < 2 || _subDefaultType === 'auto') return cands;
    var pref = _subDefaultType === 'exact' ? '' : String(_subDefaultType).toLowerCase();
    var base = _subTagBaseOf(trackName, trackUrl);
    var scored = [];
    for (var i = 0; i < cands.length; i++) {
        var tag = _subTagForUrl(cands[i], base);
        scored.push({ u: cands[i], k: i, hit: (tag === pref ? 0 : 1) });
    }
    scored.sort(function(a, b) { return a.hit - b.hit || a.k - b.k; });
    var out = [];
    for (var j = 0; j < scored.length; j++) out.push(scored[j].u);
    return out;
}
// 音频 base → 全部匹配字幕 URL（按优先级排序）：
//   ① 文件名与音频完全同名（无语言/类型后缀）优先；② 组内 .lrc > .srt > .ass；
//   ③ 变体组按类型标签名稳定排序（不再随目录文件顺序漂移）
function _matchSubUrlsForBase(aBase) {
    if (!aBase) return [];
    var low = String(aBase).toLowerCase();
    var exact = [], variant = [];
    for (var key in browseSubtitleMap) {
        var arr = browseSubtitleMap[key];
        if (!arr || !arr.length) continue;
        if (key === aBase) { exact = exact.concat(arr); continue; }
        var kl = String(key).toLowerCase();
        if (kl === low) { exact = exact.concat(arr); continue; }
        // 【v2.9.14】任意后缀变体（eng / chs / engchs / 双语 / 自定义标签）
        if (_subVarTagOfKey(kl, low)) variant = variant.concat(arr);
    }
    exact.sort(_subByPrio);
    variant.sort(function(a, b) {
        var d = _subByPrio(a, b);
        if (d) return d;
        var ta = _subTagForUrl(a.url, aBase), tb = _subTagForUrl(b.url, aBase);
        if (ta !== tb) return ta < tb ? -1 : 1;
        return a.url.length - b.url.length;
    });
    var all = exact.concat(variant);
    var out = [], seen = {};
    for (var k = 0; k < all.length; k++) {
        if (!seen[all[k].url]) { seen[all[k].url] = 1; out.push(all[k].url); }
    }
    return out;
}

function parseDirectoryJSON(data, prefix) {
    // 【修复A1】浏览目录不再覆盖正在播放的队列 playList / currentTrackIndex，
    // 只填充 fileList（展示用）与 browseAudioList（点击播放时再接入队列）
    fileList = [];
    browseAudioList = [];
    browseSubtitleMap = {};   // v2.6.0：目录切换时重建字幕索引
    var folders = data.folders || [];
    var files   = data.files   || [];

    for (var i = 0; i < folders.length; i++) {
        var f = folders[i];
        var fullUrl = SITE_ROOT.replace(/\/$/, '') + '/' + _safeDecodePath(f.path || '').replace(/^\//, '');
        fileList.push({ name: f.name, url: fullUrl, isFolder: true, isAudio: false });
    }

    // 【v2.8.0】第一遍：先完整收集字幕索引（两遍扫描防漏配）。
    //   同名多字幕（xxx.lrc / xxx.srt / xxx.zh.lrc）全部收进数组不再互相覆盖，
    //   "3 个字幕选哪个"由默认优先级决定，且可在字幕面板手动切换
    for (var s = 0; s < files.length; s++) {
        var sf = files[s];
        if (/^.+\.(lrc|srt|ass)$/i.test(sf.name || '')) {
            var subUrl = SITE_ROOT.replace(/\/$/, '') + '/' + _safeDecodePath(sf.key || '').replace(/^\//, '');
            var subExt = ((sf.name || '').split('.').pop() || '').toLowerCase();
            var subBase = (sf.name || '').replace(/\.[^.]+$/, '');
            _pushSubIndex(subBase, subUrl, subExt);
            _pushSubIndex(subBase.toLowerCase(), subUrl, subExt);
        }
    }

    // 第二遍：构建音频对象并直接挂上同名字幕引用：
    //   subUrls = 排好优先级的字幕 URL 数组（可能为空）
    //   subUrl  = 默认首选（兼容 v2.7.0 字段）
    //   dirIndexed = true（播放/预取据此实现 0 次 404 盲探）
    for (var j = 0; j < files.length; j++) {
        var fi = files[j];
        var nLow = (fi.name || '').toLowerCase();
        var isAudio = AUDIO_EXTS.some(function(ext) { return nLow.slice(-ext.length) === ext; });
        if (!isAudio) continue;
        var fileUrl = SITE_ROOT.replace(/\/$/, '') + '/' + _safeDecodePath(fi.key || '').replace(/^\//, '');
        var aBase = (fi.name || '').replace(/\.[^.]+$/, '');
        var subUrls = _matchSubUrlsForBase(aBase);
        var item = { name: fi.name, url: fileUrl, isFolder: false, isAudio: true,
                     subUrl: subUrls[0] || null, subUrls: subUrls, dirIndexed: true };
        fileList.push(item);
        browseAudioList.push(item);
    }

    // 【v2.9.10】浏览队列与展示同序：fileList 在 renderList 里排序，但
    // browseAudioList（点歌时 _adoptBrowseListAsQueue 装入播放队列）从未排序
    // —— 目录里点第 3 首、队列里自动"下一首"却是另一首。同一 Collator 同步排序
    browseAudioList.sort(function(a, b) {
        if (_nameCollator) return _nameCollator.compare(a.name, b.name);
        return a.name.localeCompare(b.name);
    });

    renderList(fileList, false);
}

function _safeDecodePath(p) {
    try { return decodeURIComponent(p); } catch(e) { return p; }
}

// 点击曲目时才把当前浏览列表接入播放队列（浏览/播放彻底解耦）
function _adoptBrowseListAsQueue() {
    if (browseAudioList.length === 0) return;
    var curUrl = (currentTrackIndex >= 0 && playList[currentTrackIndex]) ? playList[currentTrackIndex].url : null;
    playList = browseAudioList.slice();
    _queueLabel = _currentBrowseLabel();
    if (curUrl) {
        currentTrackIndex = -1;
        for (var i = 0; i < playList.length; i++) {
            if (playList[i].url === curUrl) { currentTrackIndex = i; break; }
        }
    }
    if (playMode === 'shuffle') genShuffle();
    _savePlayListCache();
}

function _currentBrowseLabel() {
    if (currentPath.indexOf('virtual:list:') === 0) return currentPath.replace('virtual:list:', '');
    try {
        var p = decodeURIComponent(new URL(currentPath).pathname).replace(/^\/+|\/+$/g, '');
        return p || '听力材料';
    } catch(e) { return '听力材料'; }
}

function _playFromBrowse(item) {
    var inBrowse = false;
    for (var i = 0; i < browseAudioList.length; i++) {
        if (browseAudioList[i].url === item.url) { inBrowse = true; break; }
    }
    if (!inBrowse) browseAudioList = [item];
    _adoptBrowseListAsQueue();
    var idx = -1;
    for (var k = 0; k < playList.length; k++) {
        if (playList[k].url === item.url) { idx = k; break; }
    }
    if (idx >= 0) playTrack(idx);
}

function renderList(items, isPlaylist) {
    var container = document.getElementById('fileList');
    container.innerHTML = '';

    var isDirView = currentPath !== 'virtual:folders' && currentPath.indexOf('virtual:list:') !== 0;

    if (isDirView) {
        appendPinnedItem(container, '⭐️', '我的收藏夹', '', function() { fetchDirectory('virtual:folders'); });
        // 升级：仅看已缓存文件（断网时快速找到能播的）
        appendPinnedItem(container, _onlyCachedFilter ? '🟢' : '🔎',
            _onlyCachedFilter ? '已缓存过滤：开（点击关闭）' : '仅看已缓存文件',
            '', function() {
                _onlyCachedFilter = !_onlyCachedFilter;
                filterList();
            }, _onlyCachedFilter);
        if (browseAudioList.length > 1) {
            var sLabel = playMode === 'shuffle' ? '关闭随机 改为列表循环' : '随机播放此目录';
            appendPinnedItem(container, '🔀', sLabel, browseAudioList.length + ' 首', function() {
                if (playMode !== 'shuffle') {
                    playMode = 'shuffle';
                    _savePlayMode();   // v2.9.4：持久化
                    _adoptBrowseListAsQueue(); // 先接入队列再随机
                    genShuffle(); updateCycleBtn();
                    playTrack(shuffleOrder[0]); showToast('随机播放');
                } else {
                    playMode = 'list'; _savePlayMode(); updateCycleBtn(); showToast('列表循环');
                }
                filterList();
            });
        }
        if (browseAudioList.length > 0) {
            appendPinnedItem(container, '⬇️', '离线缓存本页全集', browseAudioList.length + ' 首', function() {
                startBatchCache();
            });
        }
    }

    if (!isPlaylist) {
        items.sort(function(a, b) {
            if (a.isFolder !== b.isFolder) return a.isFolder ? -1 : 1;
            // 【v2.7.0·P1-2.4】Collator 替代 localeCompare：数字感知排序 + 大目录排序提速
            if (_nameCollator) return _nameCollator.compare(a.name, b.name);
            return a.name.localeCompare(b.name);
        });
    }

    var playingUrl = (currentTrackIndex >= 0 && playList[currentTrackIndex]) ? playList[currentTrackIndex].url : '';

    // 【v2.7.0·P1-2.4】循环外一次性构建收藏 URL 集合，替代每个列表项 O(M) 全表扫描
    //（【v2.9.10】抽成 _buildFavUrlSet 助手：_vlistOnScroll 追加前刷新快照时共用）
    var favUrlSet = _buildFavUrlSet();

    // v2.6.0 虚拟滚动：超长列表首屏只渲染一批，滚动到底部附近再追加，
    // 大目录（几百上千文件）首屏渲染与搜索过滤不再卡顿
    // 【v2.7.0·P0-1.3】收藏夹禁用截断：拖拽排序按 DOM 重建列表，截断会永久丢失未渲染曲目
    _vlistMeta = { playingUrl: playingUrl, isPlaylist: isPlaylist, favUrlSet: favUrlSet };
    var useVlist = !isPlaylist && items.length > _VLIST_FIRST;
    var firstBatch = useVlist ? items.slice(0, _VLIST_FIRST) : items;
    _vlistQueue = useVlist ? items.slice(_VLIST_FIRST) : [];
    for (var i = 0; i < firstBatch.length; i++) {
        _appendListItem(container, firstBatch[i], _vlistMeta);
    }
    _refreshAllBadges();
}

// v2.6.0：单个列表项渲染（原 renderList 循环体，供首屏与滚动追加共用）
function _appendListItem(container, item, meta) {
    var playingUrl = meta.playingUrl, isPlaylist = meta.isPlaylist;
    var div = document.createElement('div');
    div.className = 'list-item';
    div.dataset.url = item.url;

    if (playingUrl && playingUrl === item.url) div.className += ' active';

    // 【v2.7.0·P1-2.4】预构建集合 O(1) 查询，替代逐项 Object.keys(playlists).some(...)
    var isFav = !!(meta.favUrlSet && meta.favUrlSet[item.url]);
    // 需求2：听过状态 / 收听次数 / 上次进度 一行展示
    var sub = item.isAudio ? ('<div class="item-subtext">' + _learningStatusHtml(item.url) + '</div>') : '';

    if (isPlaylist) {
        var dh = document.createElement('div');
        dh.className = 'drag-handle';
        dh.textContent = '≡';
        div.appendChild(dh);
    }
    var icon = document.createElement('div');
    icon.className = 'item-icon';
    icon.textContent = item.isFolder ? '📁' : '🎵';
    div.appendChild(icon);

    var info = document.createElement('div');
    info.className = 'item-info';
    info.innerHTML = '<div class="item-title"><span class="marquee-inner">' + escHtml(item.name) + '</span></div>' + sub;
    div.appendChild(info);

    if (item.isAudio) {
        var badge = document.createElement('span');
        badge.setAttribute('data-url', item.url);
        // 【v2.9.15】直接走 _applyBadge：旧版 _badgeText(cacheStatus) 少传了 url
        // 形参（url 位接到 status、status 位 undefined），error 态也没有
        // “❌ 重试”点击行为，全靠 renderList 末尾 _refreshAllBadges() 再刷一遍补救
        _applyBadge(badge, item.url);
        div.appendChild(badge);

        // 【修复A4】收藏心形改为 DOM 绑定 + 闭包传参，单引号文件名不再崩溃
        var heart = document.createElement('div');
        heart.className = 'item-fav-heart' + (isFav ? ' fav-on' : '');
        heart.textContent = isFav ? '❤️' : '🤍';
        (function(tr) {
            heart.onclick = function(ev) { ev.stopPropagation(); toggleQuickFav(tr); };
        })(item);
        div.appendChild(heart);
    }

    div.onclick = function(e) {
        var node = e.target || e.srcElement;
        while (node && node !== div) {
            var cn = (node.getAttribute && node.getAttribute('class')) || '';
            if (cn.indexOf('item-fav-heart') > -1 || cn.indexOf('drag-handle') > -1) return;
            node = node.parentNode;
        }
        if (item.isFolder) {
            fetchDirectory(item.url);
        } else {
            _playFromBrowse(item); // 点击曲目时才接入播放队列
        }
    };
    if (isPlaylist) setupDragSort(div);
    container.appendChild(div);
}

// v2.6.0：滚动到底部附近时追加下一批（rAF 节流）
var _VLIST_FIRST = 80;
var _VLIST_CHUNK = 60;
var _vlistQueue  = [];
var _vlistMeta   = null;
var _vlistBusy   = false;
// 【v2.9.10】收藏 URL 全集构建（renderList 首屏与 _vlistOnScroll 追加共用）
function _buildFavUrlSet() {
    var favUrlSet = {};
    var _plKeys = Object.keys(playlists);
    for (var _pk = 0; _pk < _plKeys.length; _pk++) {
        var _arr = playlists[_plKeys[_pk]];
        if (!_arr) continue;
        for (var _fi = 0; _fi < _arr.length; _fi++) favUrlSet[_arr[_fi].url] = true;
    }
    return favUrlSet;
}
function _vlistOnScroll() {
    if (_vlistBusy || !_vlistQueue.length || !_vlistMeta) return;
    var sc = document.getElementById('scrollContent');
    if (!sc) return;
    if (sc.scrollTop + sc.clientHeight < sc.scrollHeight - 600) return;
    _vlistBusy = true;
    var container = document.getElementById('fileList');
    // 【v2.9.10】追加前刷新元数据快照：_vlistMeta 捕获于首屏渲染，其间切歌/收藏
    // 变化后，第 81+ 项的"正在播放"高亮与收藏标记仍用旧值（>80 文件大目录滚动
    // 追加时可见）
    _vlistMeta.playingUrl = (currentTrackIndex >= 0 && playList[currentTrackIndex]) ? playList[currentTrackIndex].url : '';
    _vlistMeta.favUrlSet  = _buildFavUrlSet();
    var batch = _vlistQueue.splice(0, _VLIST_CHUNK);
    for (var i = 0; i < batch.length; i++) {
        _appendListItem(container, batch[i], _vlistMeta);
    }
    _refreshAllBadges();
    setTimeout(function() { _vlistBusy = false; }, 80);
}

function appendPinnedItem(container, icon, title, sub, onclick, active) {
    var div = document.createElement('div');
    div.className = 'list-item pinned-item' + (active ? ' active' : '');
    div.innerHTML = '<div class="item-icon">' + icon + '</div><div class="item-info"><div class="item-title"><span class="marquee-inner">' + escHtml(title) + '</span></div>' + (sub ? '<div class="item-subtext">' + sub + '</div>' : '') + '</div>';
    div.onclick = onclick;
    container.appendChild(div);
}

function renderListHighlight() {
    var items = document.getElementById('fileList').querySelectorAll('.list-item');
    var currentUrl = (currentTrackIndex >= 0 && playList[currentTrackIndex]) ? playList[currentTrackIndex].url : '';
    for (var i = 0; i < items.length; i++) {
        var isActive = items[i].dataset.url === currentUrl;
        items[i].classList.toggle('active', isActive);
        var inner = items[i].querySelector('.marquee-inner');
        if (inner) {
            if (isActive) {
                applyMarquee(inner);
            } else {
                inner.classList.remove('marquee-active');
                inner.style.removeProperty('--marquee-offset');
            }
        }
    }
}

function renderPlaylistFolders(keys) {
    _dirReqSeq++;   // 【v2.7.0】虚拟视图同样令旧目录请求回调失效（防后台校验覆盖收藏夹视图）
    currentPath = 'virtual:folders';
    // v2.9.1：清空虚拟滚动残余队列 —— 旧版直接写 innerHTML 不满 _vlistQueue/_vlistMeta，
    // 上个目录未渲染完的条目会追加到收藏夹文件夹列表末尾
    _vlistQueue = [];
    _vlistMeta  = null;
    document.getElementById('currentFolder').textContent = '/我的收藏';
    var container = document.getElementById('fileList');
    container.innerHTML = '<div class="list-item pinned-item active"><div class="item-icon">⭐️</div><div class="item-info"><div class="item-title"><span class="marquee-inner">收藏文件夹</span></div><div class="item-subtext">长按文件夹可重命名或删除</div></div></div>';
    if (!keys) keys = Object.keys(playlists);
    for (var k = 0; k < keys.length; k++) {
        (function(name) {
            var div = document.createElement('div');
            div.className = 'list-item';
            div.dataset.url = 'folder:' + name;
            div.innerHTML =
                '<div class="item-icon">📁</div>' +
                '<div class="item-info"><div class="item-title"><span class="marquee-inner">' + escHtml(name) + '</span></div><div class="item-subtext">' + playlists[name].length + ' 首</div></div>' +
                '<div style="font-size:12px;color:var(--ios-subtext);padding:8px;pointer-events:none;">长按</div>';
            div.onclick = function() { fetchDirectory('virtual:list:' + name); };
            setupLongPress(div, name);
            container.appendChild(div);
        })(keys[k]);
    }
    // v2.9.1：收藏夹视图同样要接续会话恢复（旧版只依赖 fetchDirectory 实目录路径，
    // 上次退出停在收藏夹时 playList 挂不上，切歌/收藏全部失效）
    if (_pendingSession) _applyPendingSession();
}

function renderTracksInPlaylist(name, filterTerm) {
    _dirReqSeq++;   // 【v2.7.0】虚拟视图同样令旧目录请求回调失效（防后台校验覆盖收藏夹/搜索视图）
    currentPath = 'virtual:list:' + name;
    document.getElementById('currentFolder').textContent = '/收藏/' + name;

    // 【修复A1】浏览收藏夹不再覆盖播放队列，只更新 browseAudioList
    browseAudioList = playlists[name] ? playlists[name].slice() : [];

    var term = (filterTerm || '').toLowerCase();
    var displayTracks = term
        ? browseAudioList.filter(function(t) { return t.name.toLowerCase().indexOf(term) > -1; })
        : browseAudioList;

    renderList(displayTracks, !term);

    // v2.9.1：收藏夹曲目视图同样接续会话恢复（防上次退出停在收藏夹时队列挂不上）
    if (_pendingSession) _applyPendingSession();

    var container = document.getElementById('fileList');
    var pinnedFrag = document.createDocumentFragment();

    appendPinnedItem(pinnedFrag, '⬅️', '返回文件夹列表', '', function() { fetchDirectory('virtual:folders'); });

    if (browseAudioList.length > 1) {
        var sLabel = playMode === 'shuffle' ? '关闭随机 改为列表循环' : '随机播放此收藏夹';
        appendPinnedItem(pinnedFrag, '🔀', sLabel, browseAudioList.length + ' 首', function() {
            if (playMode !== 'shuffle') {
                playMode = 'shuffle';
                _savePlayMode();   // v2.9.4：持久化
                _adoptBrowseListAsQueue();
                genShuffle(); updateCycleBtn();
                playTrack(shuffleOrder[0]); showToast('随机播放');
            } else {
                playMode = 'list'; _savePlayMode(); updateCycleBtn(); showToast('列表循环');
            }
            renderTracksInPlaylist(name, filterTerm);
        });
    }
    if (browseAudioList.length > 0) {
        appendPinnedItem(pinnedFrag, '⬇️', '离线缓存此收藏夹', browseAudioList.length + ' 首', function() {
            startBatchCache();
        });
    }
    container.insertBefore(pinnedFrag, container.firstChild);

    renderListHighlight();
}

function goBack() {
    if (currentPath.indexOf('virtual:list:') === 0) { fetchDirectory('virtual:folders'); return; }
    if (currentPath === 'virtual:folders') { fetchDirectory(SITE_ROOT); return; }
    if (currentPath === SITE_ROOT || currentPath === SITE_ROOT.replace(/\/$/, '') + '/') return;
    // 需求1.2：优先从导航历史栈弹回上一级精确路径与斜杠格式
    while (dirStack.length) {
        var prev = dirStack.pop();
        if (prev !== currentPath) {
            _suppressDirStackPush = true;
            fetchDirectory(prev);
            return;
        }
    }
    // 兜底：按父路径计算（currentPath 已是解码后的标准形式，先解码再编码一次，不会双重编码）
    var prefix = _normPathPrefix(currentPath);
    var parts = prefix.replace(/\/+$/, '').split('/').filter(function(x) { return x; });
    parts.pop();
    var parentPrefix = parts.length ? parts.join('/') + '/' : '';
    _suppressDirStackPush = true;
    fetchDirectory(SITE_ROOT.replace(/\/$/, '') + '/' + parentPrefix);
}

var _searchTimer = null;
function onSearchInput() {
    clearTimeout(_searchTimer);
    _searchTimer = setTimeout(filterList, 280);
}

function filterList() {
    var term = document.getElementById('searchInput').value.toLowerCase();
    if (currentPath === 'virtual:folders') {
        var filteredKeys = Object.keys(playlists).filter(function(name) { return name.toLowerCase().indexOf(term) > -1; });
        renderPlaylistFolders(filteredKeys);
        return;
    }
    if (currentPath.indexOf('virtual:list:') === 0) {
        renderTracksInPlaylist(currentPath.replace('virtual:list:', ''), term);
        return;
    }
    renderList(fileList.filter(function(i) {
        if (i.name.toLowerCase().indexOf(term) === -1) return false;
        if (_onlyCachedFilter) {
            if (i.isFolder) return false;
            if (_cacheStatus[i.url] !== 'cached') return false;
        }
        return true;
    }), false);
}

function deletePlaylist(name) {
    if (confirm('删除收藏夹【' + name + '】？')) {
        delete playlists[name]; savePlaylists(); renderPlaylistFolders(); updateFavHeart();
    }
}
function renamePlaylist(oldName) {
    var n = prompt('重命名收藏夹:', oldName);
    if (n && n.trim() && n.trim() !== oldName) {
        var c = n.trim();
        // 【v2.9.10】撞名/危险键保护：旧版直接 playlists[c]=playlists[oldName] 会把
        // 已有同名收藏夹静默整夹覆盖（原内容无提示丢失）；'__proto__' 等键还会写挂原型链
        if (c === '__proto__' || c === 'constructor' || c === 'prototype') { showToast('该名称不可用'); return; }
        if (Object.prototype.hasOwnProperty.call(playlists, c)) { showToast('已存在同名收藏夹【' + c + '】，未覆盖'); return; }
        playlists[c] = playlists[oldName]; delete playlists[oldName];
        savePlaylists(); renderPlaylistFolders();
    }
}

var dragSrcEl = null;
function handleDragStart(e, el) {
    dragSrcEl = el;
    el.className += ' dragging';
    window.addEventListener('mousemove', handleDragMove);
    window.addEventListener('touchmove', handleDragMove, { passive: false });   // v2.7.0：必须显式 passive:false，preventDefault 才生效
    window.addEventListener('mouseup',   handleDragEnd);
    window.addEventListener('touchend',  handleDragEnd, false);
    window.addEventListener('touchcancel', handleDragEnd, false);   // 【v2.9.1】iOS 系统手势/来电中断只发 touchcancel：旧版漏监听导致拖拽句柄残留、整页滚动被锁死
}
function handleDragMove(e) {
    if (!dragSrcEl) return;
    e.preventDefault();
    // 【v2.9.5】touchmove 的 touches 可能为空（系统手势收尾只带 changedTouches）
    var touch  = e.type === 'touchmove' ? (e.touches[0] || e.changedTouches[0] || null) : e;
    if (!touch) return;
    var target = document.elementFromPoint(touch.clientX, touch.clientY);
    var overEl = null;
    while (target) {
        if (target.className && target.className.indexOf('list-item') > -1) { overEl = target; break; }
        target = target.parentNode;
    }
    if (overEl && overEl !== dragSrcEl && overEl.className.indexOf('pinned-item') < 0) {
        var rect = overEl.getBoundingClientRect();
        var next = (touch.clientY - rect.top) / (rect.bottom - rect.top) > 0.5;
        document.getElementById('fileList').insertBefore(dragSrcEl, next ? overEl.nextSibling : overEl);
    }
}
function handleDragEnd() {
    if (!dragSrcEl) return;
    dragSrcEl.className = dragSrcEl.className.replace(' dragging', '');
    window.removeEventListener('mousemove', handleDragMove);
    window.removeEventListener('touchmove', handleDragMove, { passive: false });   // v2.7.0：与 add 参数一致
    window.removeEventListener('mouseup',   handleDragEnd);
    window.removeEventListener('touchend',  handleDragEnd);
    window.removeEventListener('touchcancel', handleDragEnd, false);   // 【v2.9.1】与 add 参数一致
    var plName   = currentPath.replace('virtual:list:', '');
    var newOrder = [];
    var items    = document.getElementById('fileList').querySelectorAll('.list-item:not(.pinned-item)');
    for (var i = 0; i < items.length; i++) {
        var url = items[i].dataset.url;
        if (!url) continue;
        var pl = playlists[plName];
        for (var j = 0; j < pl.length; j++) { if (pl[j].url === url) { newOrder.push(pl[j]); break; } }
    }
    
    // 【v2.7.0·P0-1.3】保险：搜索过滤/极端情况下部分曲目未渲染进 DOM 时，
    // 把未出现在 DOM 的旧条目按原顺序补回队尾 —— 收藏夹绝不静默丢歌
    var _seen = {};
    for (var q = 0; q < newOrder.length; q++) _seen[newOrder[q].url] = true;
    var _plOld = playlists[plName] || [];
    for (var r = 0; r < _plOld.length; r++) {
        if (!_seen[_plOld[r].url]) { newOrder.push(_plOld[r]); _seen[_plOld[r].url] = true; }
    }

    var currentUrl = (currentTrackIndex >= 0 && playList[currentTrackIndex]) ? playList[currentTrackIndex].url : null;
    playlists[plName] = newOrder; savePlaylists();
    browseAudioList = newOrder.slice();

    // 【修复A1】仅当播放队列确实来自此收藏夹时才同步重排，否则不碰正在播放的队列
    if (_queueLabel === plName) {
        playList = newOrder;
        if (currentUrl) {
            currentTrackIndex = -1;
            for (var tIdx2 = 0; tIdx2 < playList.length; tIdx2++) {
                if (playList[tIdx2].url === currentUrl) { currentTrackIndex = tIdx2; break; }
            }
        }
        if (playMode === 'shuffle') genShuffle();
        _savePlayListCache();
    }
    dragSrcEl = null;
}
function setupDragSort(el) {
    var handle = el.querySelector('.drag-handle'); if (!handle) return;
    handle.addEventListener('mousedown',  function(e) { handleDragStart(e, el); });
    handle.addEventListener('touchstart', function(e) { handleDragStart(e, el); }, false);
}

function fmtTime(s) {
    // 【v2.9.1】0 是合法时间：首句 0.0s 起播 / 拖回开头不再显示 --:--；
    // 负值（LRC 大偏移提前）钳为 0，不再输出 0-1:0-3 乱码
    if (s === null || s === undefined || isNaN(s) || !isFinite(s)) return '--:--';
    if (s < 0) s = 0;
    var m = Math.floor(s / 60), sec = Math.floor(s % 60);
    return (m < 10 ? '0' : '') + m + ':' + (sec < 10 ? '0' : '') + sec;
}
function showToast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg; t.style.display = 'block';
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function() { t.style.display = 'none'; }, 1800);
}

// ============================================================
//  LISTENING STATS
// ============================================================
var statsDB        = {};
var _stFlush       = 0;
var MIN_VOL        = 0.4;
var _sessionCounted = false;
var _sessionSec     = 0;

try { statsDB = JSON.parse(localStorage.getItem('stats_db_v1') || '{}'); } catch(e) {}

(function() {
    var CUTOFF = '2025-03-08';
    var dirty  = false;
    Object.keys(statsDB).forEach(function(day) {
        if (day >= CUTOFF) return;
        Object.keys(statsDB[day]).forEach(function(k) {
            var e = statsDB[day][k];
            if (e.sec >= 1 && !e.count) { e.count = 1; dirty = true; }
        });
    });
    if (dirty) {
        try { localStorage.setItem('stats_db_v1', JSON.stringify(statsDB)); } catch(e) {}
    }
})();

function isAudible() {
    if (audio.muted) return false;
    if (audio.volume < MIN_VOL) return false;
    return true;
}

var _lastAudioTime  = -1;
var _lastWallClock  = -1;

function startStatsTicker() {
    audio.addEventListener('play', function() {
        _lastAudioTime = audio.currentTime;
        _lastWallClock = _nowMs();
    }, false);

    audio.addEventListener('pause', function() {
        if (isAudible()) _commitStatsDelta();
        _lastAudioTime = -1;
    }, false);

    audio.addEventListener('seeked', function() {
        _lastAudioTime = audio.currentTime;
        _lastWallClock = _nowMs();
        updateAudioInfo();
        updateMediaPositionState();
        if (_isSubSheetOpen()) _updateSubCtrlUI();   // 【v2.9.3】字幕面板打开时，暂停态跳句/快退快进也同步时间显示（旧版只随 timeupdate 刷，暂停时不动）
    }, false);
    audio.addEventListener('ratechange', function() {
        updateMediaPositionState();
    }, false);

    audio.addEventListener('timeupdate', function() {
        if (audio.paused) return;
        if (!isAudible()) {
            _lastAudioTime = audio.currentTime;
            _lastWallClock = _nowMs();
            return;
        }
        _commitStatsDelta();
    }, false);

    setInterval(function() {
        if (audio.paused || _lastWallClock < 0) return;
        if (!isAudible()) return;
        var wall = _nowMs() - _lastWallClock;
        if (wall > 3000) {
            // 【v2.9.5】只有确认音频真实推进（currentTime 前进）才补记，且统一按
            // 音频时间口径：弱网卡顿 / iOS 锁屏假播（paused=false 但 currentTime
            // 冻结）不再被墙上时间计入"听力时长"；正常倍速播放两种口径也不再混用
            if (audio.currentTime > _lastAudioTime) {
                _commitStatsDelta();
            } else {
                _lastWallClock = _nowMs();   // 冻结：只重置墙钟基准，不累计空白等待
            }
        }
    }, 5000);
}

function _nowMs() {
    return (window.performance && performance.now) ? performance.now() : Date.now();
}

function _commitStatsDelta(useWallClock) {
    if (_lastAudioTime < 0) return;
    // 【v2.9.10】seek 尚未落地时跳过结算：_doSeek 预写了 _lastAudioTime=目标时间，
    // timeupdate 若抢在 seeked 之前到达（currentTime 还是旧位置），快退场景
    // 旧位置 > 目标时间会被当成真实收听时长虚计（最多虚计 10.5s）
    if (audio.seeking) return;
    var track = playList[currentTrackIndex];
    if (!track && _currentTrackOrigUrl) {
        track = {
            url:  _currentTrackOrigUrl,
            name: document.getElementById('trackNameInner').textContent || '离线缓存音频'
        };
    } else if (!track) {
        _restorePlayListCache();
        track = playList[currentTrackIndex];
    }
    if (!track) return;

    var delta;
    if (useWallClock) {
        delta = Math.min((_nowMs() - _lastWallClock) / 1000, 10);
    } else {
        delta = audio.currentTime - _lastAudioTime;
    }

    // 【v2.9.1】后台上限放宽到 35s：iOS 锁屏时 timeupdate 常挂起十几秒才恢复一次，
    // 旧版统一 10.5s 上限会把整段真实收听整块丢弃；前台仍 10.5s（防 seek 误计）
    var _maxDelta = (document.visibilityState === 'hidden') ? 35 : 10.5;
    if (delta > 0 && delta <= _maxDelta) {
        var today = todayKey();
        if (!statsDB[today]) statsDB[today] = {};
        // 【需求2.3】新 key 用完整相对路径哈希（p_ 前缀），解决跨目录同名文件串数据；
        // 读取端按 entry.url 精确匹配，老数据（fn_ 前缀）完全兼容、绝不丢历史
        var k = _statKey(track.url);
        if (!statsDB[today][k]) statsDB[today][k] = { name: track.name, url: track.url, sec: 0, count: 0 };
        if (!statsDB[today][k].count) statsDB[today][k].count = 0;
        statsDB[today][k].sec += delta;

        _sessionSec += delta;
        var _cntBump = 0;
        if (!_sessionCounted && _sessionSec >= 30) {
            statsDB[today][k].count += 1;
            _sessionCounted = true;
            _cntBump = 1;
        }
        _summaryBump(track.url, delta, _cntBump, 0); // 增量更新学习档案内存索引
        if (_cntBump) _updateLearningBadges();

        if (++_stFlush >= 30) { _stFlush = 0; flushStats(); }
    }

    _lastAudioTime = audio.currentTime;
    _lastWallClock = _nowMs();
}

/* 【v2.7.0 起 flushStats 不再自动调用本函数】——QuotaExceeded 时静默删除 180 天前的
   累计统计历史属于不可逆数据损失；降级策略改为清理低价值数据并提示用户导出备份。
   函数保留仅供电竞级手动维护使用。 */
function pruneStatsDB() {
    var cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - 180);
    var cutKey = cutoff.getFullYear() + '-' + pad2(cutoff.getMonth()+1) + '-' + pad2(cutoff.getDate());
    var days   = Object.keys(statsDB);
    var pruned = 0;
    for (var i = 0; i < days.length; i++) {
        if (days[i] < cutKey) { delete statsDB[days[i]]; pruned++; }
    }
    return pruned;
}

function pruneProgressDB() {
    var keys = Object.keys(progressDB);
    if (keys.length > 500) {
        for (var i = 0; i < Math.floor(keys.length / 2); i++) delete progressDB[keys[i]];
    }
}

function flushStats() {
    try {
        localStorage.setItem('stats_db_v1', JSON.stringify(statsDB));
    } catch(e) {
        if (e && (e.name === 'QuotaExceededError' || e.code === 22 || e.code === 1014)) {
            // 【v2.7.0·P2-4.3】降级顺序：调试日志 → 目录缓存 → 半数进度记录。
            // 180 天前的 statsDB 累计历史不再被静默删除（那是用户的学习档案！）
            var freed = 0;
            try { localStorage.removeItem(DEBUG_LOG_KEY); _dbgLog = []; freed++; } catch(e2) {}
            try { localStorage.removeItem(_DIR_CACHE_KEY); _dirMemCache = {}; freed++; } catch(e3) {}
            pruneProgressDB();
            try { localStorage.setItem('audio_progress_v2', JSON.stringify(progressDB)); } catch(e4) {}
            try {
                localStorage.setItem('stats_db_v1', JSON.stringify(statsDB));
                if (freed > 0) showToast('空间不足：已清理调试日志与目录缓存，收听历史完整保留');
            } catch(e5) {
                showToast('⚠️ 存储空间不足：建议在「备份」中导出数据后清理');
            }
        }
    }
}

function todayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth()+1) + '-' + pad2(d.getDate());
}

function getWeekDates(wOff) {
    var td  = new Date();
    var dow = td.getDay();
    var toM = (dow === 0) ? -6 : 1 - dow;
    var mon = new Date(td.getFullYear(), td.getMonth(), td.getDate() + toM + wOff * 7);
    var out = [];
    for (var i = 0; i < 7; i++) {
        var d = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i);
        out.push(d.getFullYear() + '-' + pad2(d.getMonth()+1) + '-' + pad2(d.getDate()));
    }
    return out;
}

function fmtMD(k) { return k.slice(5).replace('-', '.'); }
function parseLocalDate(str) {
    // 【修复C1】'YYYY-MM-DD' 直接 new Date 会按 UTC 零点解析，负时区日期会倒退一天
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(str || ''));
    if (!m) return new Date(str);
    return new Date(parseInt(m[1], 10), parseInt(m[2], 10) - 1, parseInt(m[3], 10));
}
function fmtHM(sec) {
    sec = Math.floor(sec);
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60);
    if (h > 0 && m > 0) return h + '小时' + m + '分钟';
    if (h > 0)          return h + '小时';
    return m + '分钟';
}

function urlHash(url) {
    var filename = url.split('/').pop().split('?')[0].split('#')[0];
    var h = 5381;
    for (var i = 0; i < filename.length; i++) h = ((h << 5) + h) ^ filename.charCodeAt(i);
    return 'fn_' + String(h >>> 0);
}

// 新版统计 key：对规范化完整相对路径哈希，跨目录同名文件不再互相串数据
function _statKey(url) {
    var path = String(url || '').split('?')[0].split('#')[0];
    try { path = decodeURIComponent(path); } catch(e) {}
    path = path.replace(/^https?:\/\/[^\/]+\//, '');
    var h = 5381;
    for (var i = 0; i < path.length; i++) h = ((h << 5) + h) ^ path.charCodeAt(i);
    return 'p_' + String(h >>> 0);
}

// ============ 学习档案（需求2）：url -> { count, sec, completed, lastDay } ============
var trackSummaryMap  = {};  // 按 entry.url 精确聚合（新旧 key 通吃）
var _legacyFnHashMap = {};  // 无 url 的老数据按旧文件名哈希回退

function _buildTrackSummary() {
    trackSummaryMap  = {};
    _legacyFnHashMap = {};
    var days = Object.keys(statsDB);
    for (var i = 0; i < days.length; i++) {
        var day = statsDB[days[i]];
        if (!day) continue;
        var ks = Object.keys(day);
        for (var j = 0; j < ks.length; j++) {
            var e = day[ks[j]];
            if (!e) continue;
            var target = e.url ? trackSummaryMap : _legacyFnHashMap;
            var key    = e.url || ks[j];
            if (!target[key]) target[key] = { count: 0, sec: 0, completed: 0, lastDay: '' };
            target[key].count     += e.count || 0;
            target[key].sec       += e.sec   || 0;
            target[key].completed += e.completed || 0;
            if (days[i] > target[key].lastDay) target[key].lastDay = days[i];
        }
    }
}

function _getTrackSummary(url) {
    if (!url) return null;
    var s = trackSummaryMap[url];
    if (s) return s;
    // 旧数据兼容：无 url 的历史记录按文件名哈希回退匹配（不清零、不丢失）
    return _legacyFnHashMap[urlHash(url)] || null;
}

function _summaryBump(url, dSec, dCount, dCompleted) {
    if (!url) return;
    var s = trackSummaryMap[url];
    if (!s) s = trackSummaryMap[url] = { count: 0, sec: 0, completed: 0, lastDay: '' };
    s.sec       += dSec || 0;
    s.count     += dCount || 0;
    s.completed += dCompleted || 0;
    var today = todayKey();
    if (today > s.lastDay) s.lastDay = today;
}

// 播完一首：写入 completed 标记（不足 30 秒也补计 1 遍），目录不再退回“未听过”
function _markTrackCompleted(url) {
    if (!url || url.indexOf('blob:') === 0) return;
    var track = playList[currentTrackIndex];
    var name = (track && track.url === url) ? track.name
             : (document.getElementById('trackNameInner').textContent || '音频');
    var today = todayKey();
    if (!statsDB[today]) statsDB[today] = {};
    var k = _statKey(url);
    if (!statsDB[today][k]) statsDB[today][k] = { name: name, url: url, sec: 0, count: 0 };
    var e = statsDB[today][k];
    e.name = e.name || name;
    e.url  = e.url  || url;
    var addCount = (!_sessionCounted && _sessionSec > 0) ? 1 : 0;
    e.count += addCount;
    e.completed = (e.completed || 0) + 1;
    if (addCount) _sessionCounted = true;
    flushStats();
    _summaryBump(url, 0, addCount, 1);
}

// 列表副标题：未听过 / 收听中（断点）/ 已听完 + 次数 + 进度
function _learningStatusHtml(url) {
    var s      = _getTrackSummary(url);
    var pos    = progressDB[url] || 0;
    var hasPos = pos > 2;
    var count  = s ? (s.count || 0) : 0;
    var sec    = s ? (s.sec || 0) : 0;
    var done   = s ? (s.completed || 0) : 0;

    if (!s && !hasPos) return '<span style="opacity:0.55;">未听过</span>';

    var parts = [];
    if (done > 0) {
        parts.push('<span class="ls-done">✓ 已听完' + (done > 1 ? ' ' + done + ' 遍' : '') + '</span>');
    } else if (count > 0) {
        parts.push('已听 ' + count + ' 遍');
    } else if (sec > 0) {
        parts.push('听过不足1分钟');
    }
    if (hasPos) {
        parts.push('上次 ' + fmtTime(pos));
    } else if (sec >= 60) {
        parts.push('累计 ' + fmtHM(sec));
    }
    return parts.join(' · ');
}

// 只刷新可见列表行的学习状态，不重渲染整个列表
function _updateLearningBadges() {
    var rows = document.querySelectorAll('.list-item[data-url]');
    for (var i = 0; i < rows.length; i++) {
        var url = rows[i].getAttribute('data-url');
        var sub = rows[i].querySelector('.item-subtext');
        if (!sub || !url) continue;
        sub.innerHTML = _learningStatusHtml(url);
    }
}

function getCumulativeTotal() {
    var tot = 0, days = Object.keys(statsDB);
    for (var i = 0; i < days.length; i++) {
        var ks = Object.keys(statsDB[days[i]]);
        for (var j = 0; j < ks.length; j++) tot += statsDB[days[i]][ks[j]].sec;
    }
    return Math.floor(tot);
}
function getDaySec(key) {
    var day = statsDB[key] || {}, s = 0, ks = Object.keys(day);
    for (var i = 0; i < ks.length; i++) s += day[ks[i]].sec;
    return Math.floor(s);
}
function getDayTracks(key) {
    // 同一文件的新（p_）/旧（fn_）两代 key 按 url 合并成一行，历史次数不清零
    var day = statsDB[key] || {}, ks = Object.keys(day), byUrl = {}, arr = [];
    for (var i = 0; i < ks.length; i++) {
        var e = day[ks[i]];
        if (!e || (e.sec || 0) < 1) continue;
        var u = e.url || ks[i];
        if (byUrl[u]) {
            byUrl[u].sec       += Math.floor(e.sec || 0);
            byUrl[u].count     += e.count || 0;
            byUrl[u].completed += e.completed || 0;
            byUrl[u].hash      += ',' + ks[i];
        } else {
            byUrl[u] = { hash: ks[i], name: e.name, url: e.url || '', sec: Math.floor(e.sec || 0), count: e.count || 0, completed: e.completed || 0 };
        }
    }
    arr = Object.keys(byUrl).map(function(u) { return byUrl[u]; });
    arr.sort(function(a, b) { return b.sec - a.sec; });
    return arr;
}

function deleteStatRecord(day, hashKey) {
    if (confirm('确定要删除该条统计记录吗？\n删除后总时长和图表将重新计算。')) {
        var removed = false;
        String(hashKey).split(',').forEach(function(h) {
            if (statsDB[day] && statsDB[day][h]) { delete statsDB[day][h]; removed = true; }
        });
        // 【v2.9.10】删空的天整条移除：旧版留下 statsDB[day]={} 空壳，统计页
        // "共 N 天"按 Object.keys 计数把空天也计入（虚高天数）
        if (statsDB[day] && Object.keys(statsDB[day]).length === 0) delete statsDB[day];
        if (removed) {
            flushStats();
            _buildTrackSummary();  // 需求2.4：删除记录后目录列表状态同步刷新
            _updateLearningBadges();
            renderStats();
            showToast('已删除记录并重新计算');
        }
    }
}

var _stWeekOff = 0;
var _stSelDay  = null;

function openStats() {
    flushStats();
    _stWeekOff = 0;
    _stSelDay  = todayKey();
    document.getElementById('statsSheet').className = 'stats-sheet open';
    renderStats();
}

function openSharePicker() {
    var dates     = getWeekDates(_stWeekOff);
    var weekLabel = _stWeekOff === 0 ? '本周' : (_stWeekOff === -1 ? '上周' : Math.abs(_stWeekOff) + '周前');
    document.getElementById('spDayLabel').textContent  = (_stSelDay || todayKey()).replace(/-/g, '/');
    document.getElementById('spWeekLabel').textContent = weekLabel + '  ' + fmtMD(dates[0]) + '–' + fmtMD(dates[6]);
    document.getElementById('spRangeStart').value = dates[0];
    document.getElementById('spRangeEnd').value   = dates[6];
    document.getElementById('spRangeArea').classList.remove('open');
    // 【v2.9.5】重新打开时折叠上次展开的高级选项（周数/金币）
    document.getElementById('spWeekExtra').classList.remove('open');
    document.getElementById('spWeekArrow').textContent = '\u25b6';
    document.getElementById('sharePickerOverlay').classList.add('open');
    document.getElementById('sharePickerSheet').classList.add('open');
}
function closeSharePicker() {
    document.getElementById('sharePickerOverlay').classList.remove('open');
    document.getElementById('sharePickerSheet').classList.remove('open');
}
function toggleWeekExtra() {
    var area  = document.getElementById('spWeekExtra');
    var arrow = document.getElementById('spWeekArrow');
    var open  = area.classList.toggle('open');
    arrow.textContent = open ? '▼' : '▶';
    document.getElementById('spRangeArea').classList.remove('open');
}
function toggleRangePicker() {
    document.getElementById('spRangeArea').classList.toggle('open');
    // 【v2.9.6】与 toggleWeekExtra 双向互斥：打开自定义区间时收起周数高级选项
    document.getElementById('spWeekExtra').classList.remove('open');
    document.getElementById('spWeekArrow').textContent = '▶';
}

var PROGRAMME_EPOCH = parseLocalDate(APP_CONFIG.PROGRAMME_EPOCH);
function getProgrammeWeekNum(mondayDate) {
    // 【v2.7.0·P2-4.5】parseLocalDate 本地零点解析 + Math.round：
    // 夏令时切换周的 ±1 小时偏移不再导致周数错位
    var mon = parseLocalDate(mondayDate);
    var diffMs = mon - PROGRAMME_EPOCH;
    if (diffMs < 0) return null;
    return Math.round(diffMs / (7 * 86400 * 1000)) + 1;
}

function doShareDay() {
    closeSharePicker();
    var day = _stSelDay || todayKey();
    buildShareImage([day], day, false);
}
function doShareWeek() {
    var coinVal = (document.getElementById('spCoinInput').value || '').trim();
    var coins   = coinVal !== '' && !isNaN(coinVal) ? parseInt(coinVal, 10) : null;
    
    closeSharePicker();
    var dates     = getWeekDates(_stWeekOff);
    var weekLabel = _stWeekOff === 0 ? '本周' : (_stWeekOff === -1 ? '上周' : Math.abs(_stWeekOff) + '周前');
    var label     = weekLabel + '  ' + fmtMD(dates[0]) + '–' + fmtMD(dates[6]);
    var weekNum   = getProgrammeWeekNum(dates[0]);
    buildShareImage(dates, label, true, { weekNum: weekNum, coins: coins });
}
function doShareRange() {
    var s = document.getElementById('spRangeStart').value;
    var e = document.getElementById('spRangeEnd').value;
    if (!s || !e) { showToast('请选择起止日期'); return; }
    if (s > e)    { showToast('开始日期不能晚于结束日期'); return; }
    closeSharePicker();
    var arr = [], cur = parseLocalDate(s);
    cur.setHours(12, 0, 0, 0);
    var end = parseLocalDate(e);
    end.setHours(23, 59, 59, 999);
    while (cur <= end) {
        arr.push(cur.getFullYear() + '-' + pad2(cur.getMonth()+1) + '-' + pad2(cur.getDate()));
        cur.setDate(cur.getDate() + 1);
    }
    var label = s.replace(/-/g,'/') + ' – ' + e.replace(/-/g,'/');
    buildShareImage(arr, label, arr.length > 1);
}

function buildShareImage(dates, label, showBarChart, weekExtra) {
    var trackMap = {};
    var dayTotals = {};
    dates.forEach(function(day) {
        var d = statsDB[day] || {};
        dayTotals[day] = 0;
        Object.keys(d).forEach(function(k) {
            var e = d[k];
            var mk = e.url || k; // 同一文件新旧两代 key（fn_/p_）按 url 合并，兼容历史数据
            if (!trackMap[mk]) trackMap[mk] = { name: e.name, sec: 0, count: 0 };
            trackMap[mk].sec   += e.sec   || 0;
            trackMap[mk].count += e.count || 0;
            dayTotals[day]     += e.sec   || 0;
        });
    });
    var allTracks = Object.keys(trackMap).map(function(k){ return trackMap[k]; }).filter(function(t){ return t.sec >= 1; });
    allTracks.sort(function(a,b){ return b.sec - a.sec; });

    var totalSec = allTracks.reduce(function(a,t){ return a + t.sec; }, 0);

    var tracks = allTracks;
    if (tracks.length > 25) {
        tracks = tracks.slice(0, 25);
    }

    var prevEnd   = parseLocalDate(dates[0]); prevEnd.setDate(prevEnd.getDate() - 1);
    var prevStart = new Date(prevEnd);  prevStart.setDate(prevStart.getDate() - dates.length + 1);
    var prevTotalSec = 0;
    var pd = new Date(prevStart);
    while (pd <= prevEnd) {
        var dk = pd.getFullYear() + '-' + pad2(pd.getMonth()+1) + '-' + pad2(pd.getDate());
        var dd = statsDB[dk] || {};
        Object.keys(dd).forEach(function(k) { prevTotalSec += dd[k].sec || 0; });
        pd.setDate(pd.getDate() + 1);
    }
    var diffSec = totalSec - prevTotalSec;

    var barDates  = dates.slice(0, 31);
    var barValues = barDates.map(function(d){ return Math.round((dayTotals[d] || 0) / 60); });

    var W       = 750;
    var PAD     = 32;
    var cardW   = W - PAD * 2;
    var dpr     = Math.min(window.devicePixelRatio || 2, 2);

    var HEADER_H  = 130;
    var CHART_H   = showBarChart ? (240 + 80) : 0;
    var SECTION_H = 54;
    var ROW_H     = 70;
    var FOOTER_H  = 56;
    var hasWeekCard = !!(weekExtra && weekExtra.weekNum);
    // 【v2.9.1】160→204：旧版卡片高 144px 而末行文字基线在 y+163.8，
    // "平均听力时长/金币"两行溢出白卡底边约 20px 掉进卡片间距
    var WEEK_CARD_H = hasWeekCard ? 204 : 0;
    // 【v2.9.1】曲目/日期静默截断时长图给出明确提示
    // 【v2.9.3 修复】提示行只画在“收听明细”卡内，高度只应由曲目截断产生；
    // 日期截断的提示是图表标题的内联文字，不占卡高。旧版任一截断都 +24 且
    // 明细卡背景矩形（listH）没算提示行 → 末行溢出卡底约 24px 压到页脚
    var tracksTruncated = allTracks.length > tracks.length;
    var datesTruncated  = dates.length > barDates.length;
    var TRUNC_NOTE_H    = tracksTruncated ? 24 : 0;

    var H = HEADER_H + WEEK_CARD_H + CHART_H
          + SECTION_H + TRUNC_NOTE_H + Math.max(tracks.length, 1) * ROW_H
          + FOOTER_H + PAD * 2;

    var canvas = document.createElement('canvas');
    canvas.width  = W * dpr;
    canvas.height = H * dpr;
    var ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    var C_BG     = '#F2F5FA', C_CARD = '#FFFFFF';
    var C_BLUE   = '#2979FF', C_LBL  = '#1A1A2E';
    var C_META   = '#8888AA', C_TRK  = '#333355';
    var C_DIV    = '#E8EAF0', C_GRN  = '#34C759', C_RED = '#FF3B30';
    var C_BAR    = '#90CAF9', C_BARS = '#2979FF';

    function rr(x,y,w,h,r) {
        ctx.beginPath();
        ctx.moveTo(x+r,y); ctx.lineTo(x+w-r,y);
        ctx.quadraticCurveTo(x+w,y,x+w,y+r); ctx.lineTo(x+w,y+h-r);
        ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h); ctx.lineTo(x+r,y+h);
        ctx.quadraticCurveTo(x,y+h,x,y+h-r); ctx.lineTo(x,y+r);
        ctx.quadraticCurveTo(x,y,x+r,y); ctx.closePath();
    }
    function txt(t,x,y,font,color,align) {
        ctx.font=font; ctx.fillStyle=color;
        ctx.textAlign=align||'left'; ctx.textBaseline='alphabetic';
        ctx.fillText(t,x,y);
    }
    function fmtDur(sec) {
        var m=Math.floor(sec/60), s=Math.floor(sec%60);
        return m>0 ? m+'分'+(s>0?s+'秒':'') : s+'秒';
    }
    function fmtHM2(sec) {
        var h=Math.floor(sec/3600), m=Math.floor((sec%3600)/60);
        return h>0 ? h+'小时'+m+'分钟' : m+'分钟';
    }
    var DAYS_ZH = ['一','二','三','四','五','六','日'];

    var y = 0;

    ctx.fillStyle = C_BG; ctx.fillRect(0,0,W,H);

    var g = ctx.createLinearGradient(0,0,W,HEADER_H);
    g.addColorStop(0,'#3A5FF8'); g.addColorStop(1,'#5B86FF');
    ctx.fillStyle=g; ctx.fillRect(0,0,W,HEADER_H);
    ctx.fillStyle='#fff';
    ctx.font='bold 26px sans-serif'; ctx.textAlign='center'; ctx.textBaseline='alphabetic';
    ctx.fillText(APP_CONFIG.SHARE_TITLE, W/2, 56);
    ctx.font='17px sans-serif'; ctx.fillStyle='rgba(255,255,255,0.85)';
    ctx.fillText(label, W/2, 94);
    y = HEADER_H;

    if (hasWeekCard) {
        var we     = weekExtra;
        var avgMin = Math.round(totalSec / 60 / dates.length);
        var wNum   = we.weekNum;
        var wRange = fmtMD(dates[0]) + '–' + fmtMD(dates[6]);

        y += 16;
        rr(PAD, y, cardW, WEEK_CARD_H - 16, 18);   // 高 188px
        ctx.fillStyle = C_CARD; ctx.fill();

        // 【v2.9.1】固定坐标替代 iR*4.55 比例坐标：三组文字全部落在卡内，末行基线 y+176 距卡底 12px
        txt('听力进程', PAD+20, y+24, '13px sans-serif', C_META);
        txt('Week' + wNum + '  （' + wRange + '）', PAD+20, y+48, 'bold 17px sans-serif', C_LBL);

        ctx.strokeStyle = C_DIV; ctx.lineWidth = 0.5;
        ctx.beginPath(); ctx.moveTo(PAD+20, y+64); ctx.lineTo(PAD+cardW-20, y+64); ctx.stroke();

        txt('听力内容', PAD+20, y+88, '13px sans-serif', C_META);
        txt('见截图', PAD+20, y+112, 'bold 17px sans-serif', C_LBL);

        ctx.beginPath(); ctx.moveTo(PAD+20, y+128); ctx.lineTo(PAD+cardW-20, y+128); ctx.stroke();

        txt('平均听力时长', PAD+20, y+152, '13px sans-serif', C_META);
        txt(avgMin + ' 分钟/天', PAD+20, y+176, 'bold 17px sans-serif', C_BLUE);

        if (we.coins !== null && we.coins !== undefined) {
            txt('截止本周累计听力资产', W - PAD - 20, y + 152, '13px sans-serif', C_META, 'right');
            txt(we.coins + ' 金币', W - PAD - 20, y + 176, 'bold 17px sans-serif', '#FF9500', 'right');
        }

        y += WEEK_CARD_H;
    }

    if (showBarChart) {
        y += 18;
        rr(PAD, y, cardW, CHART_H - 18, 18);
        ctx.fillStyle=C_CARD; ctx.fill();

        txt('收听时长' + (datesTruncated ? '（区间过长，仅展示前 ' + barDates.length + ' 天）' : ''), PAD+20, y+30, 'bold 16px sans-serif', C_LBL);
        txt('单位：分钟', W-PAD-20, y+30, '13px sans-serif', C_META, 'right');

        var chartTop = y + 46;
        var chartH2  = 160;
        var n        = barValues.length;
        var barAreaW = cardW - 32;
        var slotW    = barAreaW / Math.max(n, 1);
        var bW       = Math.min(Math.max(slotW * 0.55, 14), 36);
        var maxV     = Math.max.apply(null, barValues.concat([1]));

        for (var i = 0; i < n; i++) {
            var bx  = PAD + 16 + i * slotW + (slotW - bW) / 2;
            var bh  = barValues[i] > 0 ? Math.max((barValues[i]/maxV)*chartH2, 4) : 0;
            var by2 = chartTop + chartH2 - bh;
            var isSel = (barDates[i] === _stSelDay);
            ctx.fillStyle = isSel ? C_BARS : C_BAR;
            if (bh > 0) { rr(bx,by2,bW,bh,4); ctx.fill(); }
            if (barValues[i] > 0 && n <= 14) {
                txt(barValues[i], bx+bW/2, by2-5, (isSel?'bold ':'')+Math.max(10,Math.min(12, Math.floor(slotW*0.45)))+'px sans-serif', isSel?C_BARS:'#666', 'center');
            }
            var _bDate = parseLocalDate(barDates[i]);
            var dayLbl = n <= 7 ? DAYS_ZH[_bDate.getDay() === 0 ? 6 : _bDate.getDay()-1]
                                : pad2(_bDate.getDate())+'';
            if (isSel) {
                ctx.beginPath(); ctx.arc(bx+bW/2, chartTop+chartH2+20, 12, 0, Math.PI*2);
                ctx.fillStyle=C_BARS; ctx.fill();
                txt(dayLbl, bx+bW/2, chartTop+chartH2+25, 'bold 11px sans-serif', '#fff', 'center');
            } else {
                txt(dayLbl, bx+bW/2, chartTop+chartH2+26, '11px sans-serif', C_META, 'center');
            }
        }

        var totY = chartTop + chartH2 + 46;
        var halfC = cardW / 2;
        txt('收听总时长', PAD+20, totY+16, '13px sans-serif', C_META);
        txt(fmtHM2(totalSec), PAD+20, totY+44, 'bold 22px sans-serif', C_BLUE);

        var cmpLabel = '同比前' + (dates.length === 7 ? '一周' : dates.length + '天');
        var dColor = diffSec>0?C_GRN:(diffSec<0?C_RED:C_META);
        var dTxt   = diffSec>0?'↑ '+fmtHM2(diffSec):diffSec<0?'↓ '+fmtHM2(-diffSec):'— 持平';
        txt(cmpLabel,     PAD+halfC+10, totY+16, '13px sans-serif', C_META);
        txt(dTxt,         PAD+halfC+10, totY+44, 'bold 22px sans-serif', dColor);

        y = totY + 56;
    } else {
        y += 14;
        rr(PAD, y, cardW, 70, 16); ctx.fillStyle=C_CARD; ctx.fill();
        txt('收听总时长', PAD+20, y+26, '13px sans-serif', C_META);
        txt(fmtHM2(totalSec), PAD+20, y+54, 'bold 22px sans-serif', C_BLUE);
        var dColor2 = diffSec>0?C_GRN:(diffSec<0?C_RED:C_META);
        var dTxt2   = diffSec>0?'↑ '+fmtHM2(diffSec):diffSec<0?'↓ '+fmtHM2(-diffSec):'— 持平';
        txt('同比前一日', PAD + cardW/2 + 10, y+26, '13px sans-serif', C_META);
        txt(dTxt2,    PAD + cardW/2 + 10, y+54, 'bold 22px sans-serif', dColor2);
        y += 84;
    }

    var listH = SECTION_H + TRUNC_NOTE_H + Math.max(tracks.length,1) * ROW_H;   // 【v2.9.3】背景矩形补上提示行高度
    y += 14;
    rr(PAD, y, cardW, listH, 18); ctx.fillStyle=C_CARD; ctx.fill();

    var secIcon = showBarChart ? '🎧  收听明细' : '🎧  当日明细';
    txt(secIcon, PAD+20, y+36, 'bold 17px sans-serif', C_LBL);
    txt(label,   W-PAD-20, y+36, '13px sans-serif', C_META, 'right');
    // 【v2.9.1】曲目超过 25 首时明确提示截断（不再静默丢）
    if (tracksTruncated) {
        txt('仅展示时长前 25 首（共 ' + allTracks.length + ' 首）', PAD+20, y+50, '12px sans-serif', C_META);
    }
    y += SECTION_H + TRUNC_NOTE_H;

    ctx.strokeStyle=C_DIV; ctx.lineWidth=1;
    ctx.beginPath(); ctx.moveTo(PAD+20,y); ctx.lineTo(PAD+cardW-20,y); ctx.stroke();

    if (tracks.length === 0) {
        ctx.font='15px sans-serif'; ctx.fillStyle=C_META;
        ctx.textAlign='center'; ctx.textBaseline='alphabetic';
        ctx.fillText('该时段暂无听力记录', W/2, y+ROW_H/2+6);
        y += ROW_H;
    } else {
        for (var i = 0; i < tracks.length; i++) {
            var tr = tracks[i];
            var ry = y + i * ROW_H;

            ctx.font = 'bold 15px sans-serif';
            var name = tr.name;
            var maxNameW = cardW - 180;
            while (ctx.measureText(name).width > maxNameW && name.length > 1) name = name.slice(0,-1);
            if (name !== tr.name && name.length > 0) name += '..';
            txt(name, PAD+20, ry+30, 'bold 15px sans-serif', C_TRK);

            var meta = (tr.count||0) + '次收听  ' + fmtDur(tr.sec);
            txt(meta, PAD+20, ry+54, '13px sans-serif', C_META);

            if (totalSec > 0) {
                var pct = Math.round(tr.sec / totalSec * 100) + '%';
                txt(pct, W-PAD-20, ry+42, 'bold 15px sans-serif', C_BLUE, 'right');
            }

            if (i < tracks.length-1) {
                ctx.strokeStyle=C_DIV; ctx.lineWidth=0.5;
                ctx.beginPath(); ctx.moveTo(PAD+20,ry+ROW_H); ctx.lineTo(PAD+cardW-20,ry+ROW_H); ctx.stroke();
            }
        }
        y += tracks.length * ROW_H;
    }

    y += 20;
    var now=new Date();
    var ts=now.getFullYear()+'/'+(now.getMonth()+1)+'/'+now.getDate()
         +'  '+pad2(now.getHours())+':'+pad2(now.getMinutes());
    ctx.font='13px sans-serif'; ctx.fillStyle=C_META; ctx.textAlign='center'; ctx.textBaseline='alphabetic';
    ctx.fillText('生成时间：'+ts+'   ' + APP_CONFIG.SHARE_FOOTER, W/2, y+28);

    canvas.toBlob(function(blob) {
        if (!blob) { showToast('⚠️ 图片生成失败，请重试'); return; }   // 【v2.9.1】toBlob 罕见返回 null 时不再拿到空 File
        var fname = '听力报告_'+label.replace(/[\s\/–\-]+/g,'_')+'.png';
        if (navigator.share && navigator.canShare) {
            var f = new File([blob], fname, { type: 'image/png' });
            if (navigator.canShare({ files: [f] })) {
                navigator.share({ title: 'Evan Yin英语听力学习报告', text: label, files: [f] }).catch(function(){});
                return;
            }
        }
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href=url; a.download=fname; a.click();
        setTimeout(function(){ URL.revokeObjectURL(url); }, 5000);
    }, 'image/png');
}

function openBackupSheet() {
    flushStats();
    // 【v2.9.5】重新打开时清掉上次中途取消留下的导入预览与待导入数据
    var _pv = document.getElementById('bsImportPreview');
    if (_pv) { _pv.innerHTML = ''; _pv.classList.remove('show'); }
    window._pendingImportData = null;
    var _fi = document.getElementById('bsFileInput');
    if (_fi) _fi.value = '';
    var days  = Object.keys(statsDB).length;
    var total = getCumulativeTotal();
    var h = Math.floor(total / 3600), m = Math.floor((total % 3600) / 60);
    var size  = JSON.stringify(statsDB).length;
    var sizeK = (size / 1024).toFixed(1);
    document.getElementById('bsInfo').textContent =
        '当前数据' + days + ' 天记录   累计 ' + h + ' 小时 ' + m + ' 分钟   约 ' + sizeK + ' KB';
    document.getElementById('bsExportSub').textContent =
        '下载完整 stats_backup.json（' + sizeK + ' KB）';

    document.getElementById('backupOverlay').classList.add('open');
    document.getElementById('backupSheet').classList.add('open');
}
function closeBackupSheet() {
    document.getElementById('backupOverlay').classList.remove('open');
    document.getElementById('backupSheet').classList.remove('open');
}

function doExportStats() {
    flushStats();
    var payload = {
        version:   2,
        exportedAt: new Date().toISOString(),
        statsDB:   statsDB,
        progressDB: progressDB
    };
    var json = JSON.stringify(payload, null, 2);
    var blob = new Blob([json], { type: 'application/json' });
    var now  = new Date();
    var ts   = now.getFullYear() + pad2(now.getMonth()+1) + pad2(now.getDate());
    var fname = 'stats_backup_' + ts + '.json';

    if (navigator.share && navigator.canShare) {
        var f = new File([blob], fname, { type: 'application/json' });
        if (navigator.canShare({ files: [f] })) {
            navigator.share({ title: '听力统计备份', files: [f] }).catch(function(){});
            closeBackupSheet();
            return;
        }
    }
    var url = URL.createObjectURL(blob);
    var a   = document.createElement('a');
    a.href  = url; a.download = fname; a.click();
    setTimeout(function(){ URL.revokeObjectURL(url); }, 5000);
    closeBackupSheet();
    showToast('备份已导出：' + fname);
}

var _peSelectedFiles = {};

function openPartialExport() {
    closeBackupSheet();
    // 【v2.9.5】重新打开时复位上次的选择（旧版残留上次的文件清单与勾选）
    _peSelectedFiles = {};
    var _fl = document.getElementById('peFileListSection');
    if (_fl) _fl.style.display = 'none';
    var today = new Date();
    var startDate = new Date(today);
    startDate.setDate(today.getDate() - 6);
    var toDateStr = today.getFullYear() + '-' + pad2(today.getMonth()+1) + '-' + pad2(today.getDate());
    var fromDateStr = startDate.getFullYear() + '-' + pad2(startDate.getMonth()+1) + '-' + pad2(startDate.getDate());
    document.getElementById('peRangeStart').value = fromDateStr;
    document.getElementById('peRangeEnd').value = toDateStr;

    document.getElementById('partialExportOverlay').classList.add('open');
    document.getElementById('partialExportSheet').classList.add('open');
}

function closePartialExport() {
    document.getElementById('partialExportOverlay').classList.remove('open');
    document.getElementById('partialExportSheet').classList.remove('open');
}

function loadFilesForDateRange() {
    var s = document.getElementById('peRangeStart').value;
    var e = document.getElementById('peRangeEnd').value;
    if (!s || !e) { showToast('请选择起止日期'); return; }
    if (s > e)    { showToast('开始日期不能晚于结束日期'); return; }

    var arr = [], cur = parseLocalDate(s);
    cur.setHours(12, 0, 0, 0);
    var end = parseLocalDate(e);
    end.setHours(23, 59, 59, 999);
    while (cur <= end) {
        arr.push(cur.getFullYear() + '-' + pad2(cur.getMonth()+1) + '-' + pad2(cur.getDate()));
        cur.setDate(cur.getDate() + 1);
    }

    var fileMap = {};
    var totalDays = 0, totalFiles = 0;

    for (var i = 0; i < arr.length; i++) {
        if (!statsDB[arr[i]]) continue;
        totalDays++;
        var dayData = statsDB[arr[i]];
        Object.keys(dayData).forEach(function(k) {
            if (!fileMap[k]) {
                fileMap[k] = { name: dayData[k].name, url: dayData[k].url, days: [] };
            }
            fileMap[k].days.push(arr[i]);
        });
    }

    totalFiles = Object.keys(fileMap).length;
    if (totalFiles === 0) { showToast('该日期范围内没有记录'); return; }

    _peSelectedFiles = {};
    Object.keys(fileMap).forEach(function(k) {
        if (!_peSelectedFiles[k]) _peSelectedFiles[k] = {};
        fileMap[k].days.forEach(function(day) { _peSelectedFiles[k][day] = true; });
    });

    var container = document.getElementById('peFileList');
    container.innerHTML = '';

    var fileKeys = Object.keys(fileMap).sort(function(a, b) {
        var secA = 0, secB = 0;
        var daysA = Object.keys(_peSelectedFiles[a] || {});
        var daysB = Object.keys(_peSelectedFiles[b] || {});
        for (var i = 0; i < daysA.length; i++) {
            var entry = statsDB[daysA[i]] && statsDB[daysA[i]][a];
            secA += entry ? (entry.sec || 0) : 0;
        }
        for (var i = 0; i < daysB.length; i++) {
            var entry = statsDB[daysB[i]] && statsDB[daysB[i]][b];
            secB += entry ? (entry.sec || 0) : 0;
        }
        return secB - secA;
    });

    fileKeys.forEach(function(k) {
        var file = fileMap[k];
        var totalSec = 0;
        file.days.forEach(function(day) {
            var entry = statsDB[day] && statsDB[day][k];
            totalSec += entry ? (entry.sec || 0) : 0;
        });

        var div = document.createElement('div');
        var checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = true;
        checkbox.id = 'pe_' + k;
        (function(fk, fdays) {
            checkbox.onchange = function() {
                if (this.checked) {
                    _peSelectedFiles[fk] = {};
                    fdays.forEach(function(day) { _peSelectedFiles[fk][day] = true; });
                } else {
                    delete _peSelectedFiles[fk];
                }
            };
        })(k, file.days);

        var label = document.createElement('label');
        label.htmlFor = 'pe_' + k;
        label.innerHTML =
            '<div style="font-size:15px;font-weight:600;color:var(--ios-text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' +
            escHtml(file.name) + '</div>' +
            '<div style="font-size:12px;color:var(--ios-subtext);margin-top:2px;">' +
            file.days.length + ' 天   ' + fmtHM(totalSec) + '</div>';

        div.appendChild(checkbox);
        div.appendChild(label);
        container.appendChild(div);
    });

    document.getElementById('peFileListSection').style.display = 'block';
    document.getElementById('peFileCount').textContent = '(' + totalFiles + ' 个文件，' + totalDays + ' 天)';
}

function doPartialExport() {
    var selectedCount = Object.keys(_peSelectedFiles).length;
    if (selectedCount === 0) { showToast('请至少选择一个文件'); return; }

    flushStats();

    var rangeStats = {};
    Object.keys(_peSelectedFiles).forEach(function(k) {
        Object.keys(_peSelectedFiles[k]).forEach(function(day) {
            if (!rangeStats[day]) rangeStats[day] = {};
            var entry = statsDB[day] && statsDB[day][k];
            if (entry) { rangeStats[day][k] = entry; }
        });
    });

    var s = document.getElementById('peRangeStart').value;
    var e = document.getElementById('peRangeEnd').value;
    var dayCount = Object.keys(rangeStats).length;

    var payload = {
        version:    2,
        exportedAt: new Date().toISOString(),
        exportType: 'partial',
        dateRange:  s + ' 至 ' + e,
        dayCount:   dayCount,
        fileCount:  selectedCount,
        statsDB:    rangeStats,
        progressDB: progressDB
    };

    var json = JSON.stringify(payload, null, 2);
    var blob = new Blob([json], { type: 'application/json' });
    var fname = '听力_' + s + '_到_' + e + '_' + selectedCount + '个文件.json';

    if (navigator.share && navigator.canShare) {
        var f = new File([blob], fname, { type: 'application/json' });
        if (navigator.canShare({ files: [f] })) {
            navigator.share({ title: '听力统计导出', text: dayCount + '天 ' + selectedCount + '个文件', files: [f] }).catch(function(){});
            closePartialExport();
            return;
        }
    }

    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = fname; a.click();
    setTimeout(function(){ URL.revokeObjectURL(url); }, 5000);
    closePartialExport();
    showToast('已导出：' + dayCount + '天、' + selectedCount + '个文件');
}

function doImportStats() {
    document.getElementById('bsFileInput').value = '';
    document.getElementById('bsFileInput').click();
}

function onImportFileChosen(evt) {
    var file = evt.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function(e) {
        try {
            var payload = JSON.parse(e.target.result);
            var incoming = payload.statsDB || payload;
            var dateRange = payload.dateRange || '全部数据';

            // 【v2.9.10】fileCount 可能是导入文件里的任意类型/字符串（XSS 注入面），
            // 一律清洗为安全非负整数再进 innerHTML
            var fileCount = Math.max(0, Math.floor(Number(payload.fileCount) || 0));
            if (!fileCount) {
                Object.keys(incoming).forEach(function(day) {
                    fileCount += Object.keys(incoming[day] || {}).length;
                });
            }

            if (typeof incoming !== 'object' || Array.isArray(incoming)) throw new Error('格式错误');

            var previewEl = document.getElementById('bsImportPreview');
            previewEl.innerHTML =
                '即将导入：<b>' + escHtml(dateRange) + '</b><br>' +
                '共 <b>' + Object.keys(incoming).length + '</b> 天，<b>' + fileCount + '</b> 条记录';

            var btnWrap = document.createElement('div');
            btnWrap.style.cssText = 'display:flex;gap:8px;margin-top:12px;';

            var btnOk = document.createElement('button');
            btnOk.style.cssText = 'flex:1;padding:12px;background:#007aff;color:#fff;border:none;border-radius:10px;font-size:16px;font-weight:600;cursor:pointer;';
            btnOk.textContent = '确认导入';
            btnOk.onclick = confirmImportData;

            var btnNo = document.createElement('button');
            btnNo.style.cssText = 'flex:1;padding:12px;background:var(--ios-gray-btn);color:var(--ios-text);border:none;border-radius:10px;font-size:16px;font-weight:600;cursor:pointer;';
            btnNo.textContent = '取消';
            btnNo.onclick = cancelImport;

            btnWrap.appendChild(btnOk);
            btnWrap.appendChild(btnNo);
            previewEl.appendChild(btnWrap);
            previewEl.classList.add('show');

            window._pendingImportData = { incoming: incoming, dateRange: dateRange, payload: payload };

        } catch(err) {
            showToast('导入失败：' + (err.message || '文件格式不正确'));
            closeBackupSheet();
        }
    };
    reader.readAsText(file);
}

function confirmImportData() {
    if (!window._pendingImportData) return;

    var data = window._pendingImportData;
    var incoming = data.incoming;
    var added = 0, merged = 0, skipped = 0, totalDays = 0;

    Object.keys(incoming).forEach(function(day) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return;

        totalDays++;
        if (!statsDB[day]) { statsDB[day] = {}; added++; }
        var dayData = incoming[day];
        if (!dayData || typeof dayData !== 'object') return;   // 【v2.9.1】null/非对象日期不再炸掉整个导入
        Object.keys(dayData).forEach(function(k) {
            var src = dayData[k];
            if (!src) return;
            // 【v2.7.0·P0-1.5】数值一律清洗为安全非负数（防导入字符串/负数污染统计）
            var sSec  = Number(src.sec)  || 0;  if (sSec  < 0) sSec  = 0;
            var sCnt  = Number(src.count) || 0; if (sCnt  < 0) sCnt  = 0;
            var sDone = Number(src.completed) || 0; if (sDone < 0) sDone = 0;
            // 【v2.7.0·P0-1.5】Key 格式校验：非法 Key 用 _statKey(url) 重新生成；
            // 无 url 又无安全 Key 的条目直接丢弃（防注入/污染）
            // 【v2.9.5·安全】'__proto__'/'constructor'/'prototype'/'toString' 等
            // Object.prototype 成员名全部能通过旧版字符正则，再经 statsDB[day][key]
            // 原型链查找直接改写 Object.prototype（原型链污染）—— 一并拦截后重生成
            var key = k;
            // 【v2.9.6】'prototype' 显式拦截：它不是 Object.prototype 的自有属性
            //（是 Function.prototype 的），hasOwnProperty 检查拦不住 —— 虽不会
            // 污染原型链，但与下方 progressDB 的校验口径保持完全一致
            var _badKey = !/^[a-zA-Z0-9_]+$/.test(key) ||
                          key === '__proto__' || key === 'constructor' || key === 'prototype' ||
                          Object.prototype.hasOwnProperty.call(Object.prototype, key);
            if (_badKey) {
                key = src.url ? _statKey(src.url) : null;
                if (!key) { skipped++; return; }
            }
            // 【v2.9.5·安全】存在性判断用 hasOwnProperty：普通成员查找会命中原型链上的
            // 继承属性（'toString' 等），误判"已存在"后走 else 分支把数据写进继承对象
            if (!Object.prototype.hasOwnProperty.call(statsDB[day], key)) {
                statsDB[day][key] = { name: src.name || '', url: src.url || '', sec: sSec, count: sCnt };
                if (sDone > 0) statsDB[day][key].completed = sDone;   // 【v2.7.0】已听完遍数不再丢失
                merged++;
            } else {
                var dst = statsDB[day][key];
                dst.sec   = Math.max(Number(dst.sec) || 0, sSec);
                dst.count = Math.max(Number(dst.count) || 0, sCnt);
                // 【v2.7.0·P0-1.5】completed（已听完遍数）取双方最大值 —— 此前被静默丢弃
                var dDone = Number(dst.completed) || 0;
                if (Math.max(dDone, sDone) > 0) dst.completed = Math.max(dDone, sDone);
                merged++;
            }
        });
    });

    // 【v2.9.11】progressDB 必须是非数组普通对象：数组/字符串也能过旧版 truthy 检查，
    // Object.keys 会把数组下标当 URL 写进进度库（"0"/"1"…），恢复播放位置完全失真
    if (data.payload && data.payload.progressDB && typeof data.payload.progressDB === 'object' &&
        !Array.isArray(data.payload.progressDB)) {
        Object.keys(data.payload.progressDB).forEach(function(url) {
            // 【v2.9.1】进度导入同样清洗：跳过 __proto__ 等危险键与非有限数值
            if (url === '__proto__' || url === 'constructor' || url === 'prototype') return;
            var pv = Number(data.payload.progressDB[url]);
            if (!isFinite(pv) || pv < 0 || pv > 86400) return;
            // 【v2.9.10】存在性用自有属性判断：!progressDB[url] 会命中原型链上的
            // 继承成员（如 toString），该条进度被静默跳过
            if (!Object.prototype.hasOwnProperty.call(progressDB, url)) progressDB[url] = pv;
        });
        try { localStorage.setItem('audio_progress_v2', JSON.stringify(progressDB)); } catch(e) {}
    }

    flushStats();
    _buildTrackSummary();      // 需求2.4：导入后重建学习档案索引并刷新目录列表
    _updateLearningBadges();
    closeBackupSheet();
    showToast('导入成功：' + totalDays + ' 天，' + added + ' 天新增，' + merged + ' 条已合并' +
        (skipped > 0 ? '，' + skipped + ' 条无效已跳过' : ''));
    renderStats();
    window._pendingImportData = null;
}

function cancelImport() {
    var previewEl = document.getElementById('bsImportPreview');
    previewEl.innerHTML = '';
    previewEl.classList.remove('show');
    window._pendingImportData = null;
    document.getElementById('bsFileInput').value = '';
    showToast('已取消导入');
}

function closeStats() {
    document.getElementById('statsSheet').className = 'stats-sheet';
    flushStats();
}

/* ==================================================================
 * v2.9.2：听力目标（当日 / 当周 / 当月）—— 统计页顶部进度卡。
 * 三个周期统一按"每天至少 N 分钟"设定（用户诉求：当周/当月也是
 * 每天至少多少分钟，而不是整周/整月总量）：
 *   今日 —— 今天至少 N 分钟，当天有效；
 *   本周 —— 每天至少 N 分钟，周一至周日逐日考核，设一次长期有效；
 *   本月 —— 每天至少 N 分钟，自然月逐日考核，设一次长期有效。
 * 周期进度条 = 已听分钟 ÷（N × 已过天数），即"是否跟上每天 N 分钟的
 * 节奏"；状态行另给达标天数（当日 ≥ N 分钟记 1 天）与今日待补量。
 * 存储（纯数字分钟，互不干扰）：
 *   daily_goal_v1  日目标（沿用 v2.9.0 key，格式不变）
 *   week_goal_v1   周·每天目标（v2.9.2 起口径为"每天"；读到 v2.9.1 旧版
 *                  "整周总量"值时自动 ÷7 换算并回写）
 *   month_goal_v1  月·每天目标（旧"整月总量"自动 ÷30 换算）
 *   goal_period_v1 当前选中周期 day|week|month
 * 统计页开着且正在播放时每 15 秒原地刷新进度条与文案（不重绘整页、不跳滚动位置）。
 * ================================================================== */
var _GOAL_KEYS = { day: 'daily_goal_v1', week: 'week_goal_v1', month: 'month_goal_v1' };
var _GOAL_CAPS = { day: 480, week: 480, month: 480 };      // 上限统一：每天最多 8 小时
var _GOAL_STEPS = { day: 5, week: 5, month: 5 };           // 调整步长统一 ±5 分钟/天
var _GOAL_LABELS = { day: '今日', week: '本周', month: '本月' };
var _goalPeriod = 'day';
var _goalMin = { day: 0, week: 0, month: 0 };
try {
    var _gpInit = localStorage.getItem('goal_period_v1');
    if (_gpInit === 'week' || _gpInit === 'month') _goalPeriod = _gpInit;
    ['day', 'week', 'month'].forEach(function(p) {
        var v = parseInt(localStorage.getItem(_GOAL_KEYS[p]) || '0', 10) || 0;
        // v2.9.2 迁移：v2.9.1 的周/月值是"整周期总量"（周可到 3360、月可到 13440），
        // 超出每天上限 480 的按 ÷7 / ÷30 换算回"每天"口径并回写存储
        if (p !== 'day' && v > _GOAL_CAPS[p]) {
            v = Math.round(v / (p === 'week' ? 7 : 30) / 5) * 5;
            try { localStorage.setItem(_GOAL_KEYS[p], String(v)); } catch(e2) {}
        }
        // v2.9.1 设过周/月总量且值 ≤480 的用户（如 210/周）无法与 v2.9.2 的
        // “每天 210 分钟”区分 —— 已知局限：升级后若数值离谱请手动调低
        //（> 480 的旧值已自动 ÷7/÷30 迁移）
        if (v < 0) v = 0;
        if (v > _GOAL_CAPS[p]) v = _GOAL_CAPS[p];
        _goalMin[p] = v;
    });
} catch(e) {}

// v2.9.3：当前周期的日序列与已过天数 —— 今日 1 天；本周周一至周日 7 天，
// 已过 = 今天在数组中的序号（周一=1 … 周日=7）；本月自然月，已过 = 今天几号。
// 【v2.9.3 修复】today 与周一锚点从同一个 Date 实例派生：旧版 todayKey() 与
// getWeekDates(0) 各自 new Date()，周日 23:59:59.999 → 周一 00:00:00 跨界的瞬间
// today 属于上周而周一锚点已翻到新一周，wd.indexOf(today) = -1 → elapsed = 0 →
// 进度 0/0 = NaN%（进度条 width:NaN%）。同源派生后该窗口不复存在，仍留兜底。
function _goalPeriodDays() {
    var td = new Date();
    var today = td.getFullYear() + '-' + pad2(td.getMonth() + 1) + '-' + pad2(td.getDate());
    if (_goalPeriod === 'day') return { dates: [today], elapsed: 1 };
    if (_goalPeriod === 'week') {
        var dow = td.getDay();
        var toM = (dow === 0) ? -6 : 1 - dow;
        var mon = new Date(td.getFullYear(), td.getMonth(), td.getDate() + toM);
        var wd = [], i, d;
        for (i = 0; i < 7; i++) {
            d = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i);
            wd.push(d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()));
        }
        var wIdx = wd.indexOf(today);
        if (wIdx < 0) wIdx = 0;   // 理论不可达（同源派生），兑底防 0
        return { dates: wd, elapsed: Math.max(1, wIdx + 1) };
    }
    var y = td.getFullYear(), m = td.getMonth();
    var last = new Date(y, m + 1, 0).getDate();
    var dates = [];
    for (var j = 1; j <= last; j++) dates.push(y + '-' + pad2(m + 1) + '-' + pad2(j));
    return { dates: dates, elapsed: Math.max(1, td.getDate()) };
}

function stSetGoalPeriod(p) {
    if (p !== 'day' && p !== 'week' && p !== 'month') return;
    _goalPeriod = p;
    try { localStorage.setItem('goal_period_v1', p); } catch(e) {}
    var body = document.getElementById('stBody');
    var sc = body ? body.scrollTop : 0;
    renderStats();
    if (body && sc > 0) body.scrollTop = sc;   // 切周期不跳回顶部
}

function stAdjGoal(delta) {
    var p = _goalPeriod;
    var v = _goalMin[p] + delta;
    if (v < 0) v = 0;
    if (v > _GOAL_CAPS[p]) v = _GOAL_CAPS[p];
    _goalMin[p] = v;
    try { localStorage.setItem(_GOAL_KEYS[p], String(v)); } catch(e) {}
    var body = document.getElementById('stBody');
    var sc = body ? body.scrollTop : 0;
    renderStats();
    if (body && sc > 0) body.scrollTop = sc;   // 调整目标不跳回顶部
}

function _goalProgress() {
    var p = _goalPeriod;
    var lbl = _GOAL_LABELS[p];
    var pd = _goalPeriodDays();
    var elapsed = Math.max(1, pd.elapsed);   // 【v2.9.3】双保险：进度分母永不为 0
    var goalSec = _goalMin[p] * 60;
    // 只累计已过天数（含今天）：还没到来的日子不拖低进度
    // cappedSec：【v2.9.3】每天封顶 —— 昨天超听的量不冲抵今天的缺口
    var doneSec = 0, cappedSec = 0, daysMet = 0;
    for (var i = 0; i < elapsed; i++) {
        var ds = getDaySec(pd.dates[i]);
        doneSec += ds;
        cappedSec += Math.min(ds, goalSec);
        if (goalSec > 0 && ds >= goalSec) daysMet++;
    }
    var doneMin = Math.floor(doneSec / 60);
    var pct = 0, status = '', achieved = false;
    if (goalSec <= 0) {
        status = '未设定目标 · ' + lbl + '已听 ' + doneMin + ' 分钟（点 ＋ 设定，如每天 30 分钟）';
    } else if (p === 'day') {
        if (doneSec >= goalSec) {
            achieved = true;
            pct = 100;
            var exc = Math.floor((doneSec - goalSec) / 60);
            status = '🎉 今日目标已达成！已听 ' + doneMin + ' 分钟' + (exc > 0 ? '（超出 ' + exc + ' 分钟）' : '');
        } else {
            pct = Math.min(Math.round(doneSec / goalSec * 100), 99);   // 【v2.9.10】未达标不四舍五入到 100%（差 1 秒也显示 99%，与文案不矛盾）
            status = '今日已听 ' + doneMin + ' 分钟 · ' +
                     (goalSec - doneSec <= 60 ? '还差不到 1 分钟' : '还差 ' + Math.ceil((goalSec - doneSec) / 60) + ' 分钟') + '达标';
        }
    } else {
        // 周/月：进度 = 已过每天封顶后的总和 ÷（每天 N 分钟 × 已过天数）。
        // 【v2.9.3 修复】旧版用原始累计 ÷ 节奏：周一听 60、周二 0 时进度条已 100%，
        // 文案却显示“达标 1/2 天”，直观矛盾。封顶后进度条到 100% 当且仅当已过
        // 每天都达标 —— 与变绿条件（daysMet === elapsed）完全一致
        var paceSec = goalSec * elapsed;
        var _pctRaw = paceSec > 0 ? Math.round(cappedSec / paceSec * 100) : 0;
        if (daysMet === elapsed) {
            pct = 100;
            achieved = true;
            status = '🎉 ' + lbl + '每天目标保持中 · 达标 ' + daysMet + '/' + elapsed + ' 天 · 已听 ' + doneMin + ' 分钟';
        } else {
            pct = Math.min(_pctRaw, 99);   // 【v2.9.10】未全达标不四舍五入到 100%（99.6% 显示满格却说"达标 4/5 天"矛盾）
            status = lbl + '已听 ' + doneMin + ' 分钟 · 达标 ' + daysMet + '/' + elapsed + ' 天 · 每天至少 ' + _goalMin[p] + ' 分钟';
            var todayLeft = goalSec - getDaySec(todayKey());
            if (todayLeft > 0) status += ' · 今日还差 ' + Math.ceil(todayLeft / 60) + ' 分钟';
        }
    }
    return { pct: pct, status: status, achieved: achieved };
}

function _applyGoalCard() {
    var fill = document.getElementById('stGoalFill');
    var st   = document.getElementById('stGoalStatus');
    if (!fill || !st) return;
    var p = _goalProgress();
    fill.style.width = p.pct + '%';
    fill.className = 'st-goal-fill' + (p.achieved ? ' done' : '');
    st.textContent = p.status;
}

function _goalCardHtml() {
    var p = _goalProgress();
    var step = _GOAL_STEPS[_goalPeriod];
    var cur = _goalMin[_goalPeriod];
    var tabs = '';
    ['day', 'week', 'month'].forEach(function(k) {
        tabs += '<button class="st-goal-tab' + (k === _goalPeriod ? ' active' : '') +
                '" onclick="stSetGoalPeriod(\'' + k + '\')" aria-label="切换到' + _GOAL_LABELS[k] + '目标">' + _GOAL_LABELS[k] + '</button>';
    });
    return '<div class="st-goal-card">' +
        '<div class="st-goal-head">' +
            '<div class="st-goal-title">🎯 听力目标</div>' +
            '<div class="st-goal-tabs">' + tabs + '</div>' +
        '</div>' +
        '<div class="st-goal-head" style="margin-top:2px;">' +
            '<div class="st-goal-ctrl">' +
                '<button class="st-goal-btn" onclick="stAdjGoal(-' + step + ')" aria-label="减少 ' + step + ' 分钟">−</button>' +
                '<div class="st-goal-val">' + (cur > 0 ? (_goalPeriod === 'day' ? cur + ' 分钟' : '每天 ' + cur + ' 分钟') : '未设定') + '</div>' +
                '<button class="st-goal-btn" onclick="stAdjGoal(' + step + ')" aria-label="增加 ' + step + ' 分钟">＋</button>' +
            '</div>' +
        '</div>' +
        '<div class="st-goal-hint">' + (_goalPeriod === 'day'
            ? '每日目标 · 今天至少' + (cur > 0 ? ' ' + cur + ' 分钟' : '') + '，当天有效'
            : _goalPeriod === 'week'
                ? '每周目标 · 每天至少' + (cur > 0 ? ' ' + cur + ' 分钟' : '') + '，周一至周日逐日考核，设一次长期有效'
                : '每月目标 · 每天至少' + (cur > 0 ? ' ' + cur + ' 分钟' : '') + '，自然月逐日考核，设一次长期有效') + '</div>' +
        '<div class="st-goal-bar" style="margin-top:8px;"><div class="st-goal-fill' + (p.achieved ? ' done' : '') + '" id="stGoalFill" style="width:' + p.pct + '%"></div></div>' +
        '<div class="st-goal-status" id="stGoalStatus">' + p.status + '</div>' +
    '</div>';
}

setInterval(function() {
    var sheet = document.getElementById('statsSheet');
    if (!sheet || sheet.className.indexOf('open') < 0 || !audio || audio.paused) return;
    _applyGoalCard();   // 边听边看：目标进度悄悄更新
}, 15000);

function renderStats() {
    var body   = document.getElementById('stBody');
    var dates  = getWeekDates(_stWeekOff);
    if (_stSelDay === null || dates.indexOf(_stSelDay) < 0) _stSelDay = dates[0];

    var values = [];
    for (var i = 0; i < 7; i++) values.push(Math.round(getDaySec(dates[i]) / 60));

    var thisWeekSec = 0, prevDates = getWeekDates(_stWeekOff - 1), prevWeekSec = 0;
    for (var i = 0; i < 7; i++) {
        thisWeekSec += getDaySec(dates[i]);
        prevWeekSec += getDaySec(prevDates[i]);
    }
    var diffSec = thisWeekSec - prevWeekSec;

    var totalSec = getCumulativeTotal();
    var totalH   = Math.floor(totalSec / 3600);
    var totalM   = Math.floor((totalSec % 3600) / 60);

    var weekLabel = _stWeekOff === 0 ? '本周' : (_stWeekOff === -1 ? '上周' : Math.abs(_stWeekOff) + '周前');
    var weekRange = fmtMD(dates[0]) + '–' + fmtMD(dates[6]);
    var isCurWeek = (_stWeekOff === 0);

    var html = '<div class="st-cumul">' +
        '<div class="st-cumul-label">累计收听总时长：</div>' +
        '<div class="st-cumul-value">' +
            '<div class="st-cumul-num">' + totalH + '</div><div class="st-cumul-unit">小时</div>' +
            '<div class="st-cumul-num" style="margin-left:8px;">' + totalM + '</div><div class="st-cumul-unit">分钟</div>' +
        '</div>' +
        '<div class="st-cumul-sub">打开页面即实时刷新 仅统计音量≥40%的有效播放</div>' +
    '</div>';

    html += _goalCardHtml();   // v2.9.1：听力目标进度卡（今日/本周/本月可切）

    html += checkFictionRatio();

    html += '<div class="st-week-card">' +
        '<div class="st-week-nav">' +
            '<button class="st-week-arrow" onclick="stNavWeek(-1)" aria-label="查看上周">◀ 上周</button>' +
            '<div style="text-align:center;">' +
                '<div class="st-week-label">' + weekLabel + '</div>' +
                '<div class="st-week-range">' + weekRange + '</div>' +
            '</div>' +
            '<button class="st-week-arrow" onclick="stNavWeek(1)" ' + (isCurWeek ? 'disabled style="color:#ccc;"' : '') + '>下周 ▶</button>' +
        '</div>' +
        '<div class="st-bar-meta"><div class="st-bar-meta-l">本周收听时长</div><div class="st-bar-meta-r">单位：分钟</div></div>' +
        '<canvas id="stBarCanvas" height="210"></canvas>' +
        '<div class="st-week-totals">' +
            '<div class="st-week-total-cell">' +
                '<div class="st-week-total-label">' + weekLabel + '收听总时长</div>' +
                '<div class="st-week-total-value">' + fmtHM(thisWeekSec) + '</div>' +
            '</div>' +
            '<div class="st-week-total-cell">' +
                '<div class="st-week-total-label">同比' + (_stWeekOff === 0 ? '上周' : '前一周') + '时长</div>' +
                '<div class="st-week-compare ' +
                    (diffSec > 0 ? 'st-compare-up' : diffSec < 0 ? 'st-compare-down' : 'st-compare-same') + '">' +
                    (diffSec > 0 ? '↑ ' + fmtHM(diffSec) : diffSec < 0 ? '↓ ' + fmtHM(-diffSec) : '— 持平') +
                '</div>' +
            '</div>' +
        '</div>' +
    '</div>';

    var dayTracks = getDayTracks(_stSelDay);
    var dayLabel  = _stSelDay ? _stSelDay.replace(/-/g, '-') : '';
    html += '<div class="st-files-card">' +
        '<div class="st-files-header">' +
            '<div class="st-files-title">🎧 &nbsp;收听文件</div>' +
            '<div class="st-files-date">' + dayLabel + '</div>' +
        '</div>';
    if (dayTracks.length === 0) {
        html += '<div class="st-empty-files">该日暂无听力记录</div>';
    } else {
        for (var i = 0; i < dayTracks.length; i++) {
            var tr = dayTracks[i];
            var tm = Math.floor(tr.sec / 60);
            var ts = tr.sec % 60;
            // 【v2.9.1】整分钟显示"5分"而非"5分0秒"，与分享长图口径一致
            var dur = '时长：' + (tm > 0 ? (ts > 0 ? tm + '分' + ts + '秒' : tm + '分') : (ts > 0 ? ts + '秒' : '0秒'));
            var cnt = tr.count || 0;
            html += '<div class="st-file-row">' +
                '<div class="st-file-icon">🎵</div>' +
                '<div class="st-file-info">' +
                    '<div class="st-file-name">' + escHtml(tr.name) + '</div>' +
                    '<div class="st-file-dur"><b>' + cnt + '次收听</b> ' + dur + (tr.completed ? ' · 已听完' + tr.completed + '遍' : '') + '</div>' +
                '</div>' +
                '<button class="st-del-btn" data-day="' + _stSelDay + '" data-hash="' + tr.hash + '" aria-label="删除此记录">🗑️</button>' +
            '</div>';
        }
    }
    html += '</div>';
    html += '<div class="st-notice">⚠️ 仅统计有效播放时间（静音不计入）。iOS设备因系统限制无法检测系统音量，请自觉保持合适音量收听。</div>';

    body.innerHTML = html;

    // 【v2.7.0·P0-1.5】删除按钮改纯 DOM 事件绑定（不再拼接内联 onclick，彻底杜绝注入面）
    var _delBtns = body.querySelectorAll('.st-del-btn');
    for (var _bi = 0; _bi < _delBtns.length; _bi++) {
        (function(btn) {
            btn.onclick = function() {
                deleteStatRecord(btn.getAttribute('data-day'), btn.getAttribute('data-hash'));
            };
        })(_delBtns[_bi]);
    }

    clearTimeout(_drawChartTimer);
    _drawChartTimer = setTimeout(function() { drawBarChart(values, dates); }, 30);
}

function stNavWeek(dir) {
    var next = _stWeekOff + dir;
    if (next > 0) return;
    _stWeekOff = next;
    _stSelDay  = getWeekDates(_stWeekOff)[0];
    renderStats();
}

var _chartAC = null;
var DAY_ZH = ['一','二','三','四','五','六','日'];

function isDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function drawBarChart(values, dates) {
    var canvas = document.getElementById('stBarCanvas');
    if (!canvas) return;
    var dark = isDark();
    var colText     = dark ? '#ebebf5' : '#333';
    var colSubtext  = dark ? '#8e8e93' : '#999';
    var colGrid     = dark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.08)';
    var colCircleTxt= dark ? '#000'    : '#fff';
    // 【v2.9.5】宽度钳制：弹层收起中（过渡动画期间 clientWidth 可能瞬间为 0/极小）
    // 触发 15s 原地刷新重绘时，W/barW 会算成负数，ctx.arc 抛 IndexSizeError 整图崩掉
    var W   = Math.max(120, canvas.parentNode.clientWidth - 32);
    var H   = 210;
    var dpr = window.devicePixelRatio || 1;
    canvas.width  = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width  = W + 'px';
    canvas.style.height = H + 'px';

    var ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    var PAD_T  = 26;
    var PAD_B  = 46;
    var PAD_LR = 4;
    var cH     = H - PAD_T - PAD_B;
    var colW   = (W - PAD_LR * 2) / 7;
    var barW   = Math.min(colW * 0.54, 30);

    var maxVal = 0;
    for (var i = 0; i < values.length; i++) if (values[i] > maxVal) maxVal = values[i];
    if (maxVal === 0) maxVal = 10;
    var gridStep = maxVal <= 30 ? 10 : maxVal <= 120 ? 30 : maxVal <= 300 ? 60 : 120;
    maxVal = Math.ceil(maxVal / gridStep) * gridStep;

    var gridLines = 4;
    ctx.setLineDash([3, 3]);
    for (var gi = 0; gi <= gridLines; gi++) {
        var gy = PAD_T + cH - (cH * gi / gridLines);
        ctx.strokeStyle = colGrid; ctx.lineWidth = 0.5;
        ctx.beginPath(); ctx.moveTo(PAD_LR, gy); ctx.lineTo(W - PAD_LR, gy); ctx.stroke();
    }
    ctx.setLineDash([]);

    var selIdx = dates.indexOf(_stSelDay);

    for (var i = 0; i < 7; i++) {
        var cx  = PAD_LR + colW * i + colW / 2;
        var bh  = values[i] > 0 ? Math.max((values[i] / maxVal) * cH, barW) : 0;
        var bx  = cx - barW / 2;
        var by  = PAD_T + cH - bh;
        var sel = (i === selIdx);

        if (bh > 0) {
            var r = barW / 2;
            var gr = ctx.createLinearGradient(bx, by, bx, by + bh);
            if (sel) {
                gr.addColorStop(0, '#54b3ff');
                gr.addColorStop(1, '#007aff');
            } else {
                gr.addColorStop(0, '#a0d4ff');
                gr.addColorStop(1, '#5aadff');
            }
            ctx.fillStyle = gr;
            ctx.beginPath();
            if (bh >= barW * 1.1) {
                ctx.arc(cx, by + r,      r, Math.PI, 0, false);
                ctx.lineTo(cx + r, by + bh - r);
                ctx.arc(cx, by + bh - r, r, 0, Math.PI, false);
                ctx.closePath();
            } else {
                ctx.arc(cx, by + bh/2, bh/2, 0, Math.PI*2);
            }
            ctx.fill();

            ctx.fillStyle   = sel ? '#007aff' : colText;
            ctx.font        = 'bold ' + (sel ? 13 : 11) + 'px -apple-system,sans-serif';
            ctx.textAlign   = 'center';
            ctx.textBaseline = 'bottom';
            ctx.fillText(String(values[i]), cx, by - 2);
        }

        ctx.fillStyle    = sel ? '#007aff' : colSubtext;
        ctx.font         = 'bold 12px -apple-system,sans-serif';
        ctx.textAlign    = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(DAY_ZH[i], cx, H - PAD_B + 14);

        if (sel) {
            ctx.beginPath();
            ctx.arc(cx, H - 10, 9, 0, Math.PI * 2);
            ctx.fillStyle = '#007aff'; ctx.fill();
            ctx.fillStyle    = colCircleTxt;
            ctx.font         = 'bold 9px -apple-system,sans-serif';
            ctx.textBaseline = 'middle';
            ctx.fillText(DAY_ZH[i], cx, H - 10);
        }
    }

    if (_chartAC) _chartAC.abort();
    var useAC = (typeof AbortController !== 'undefined');
    if (useAC) {
        _chartAC = new AbortController();
    } else {
        _chartAC = null;
    }

    function pickBar(clientX) {
        var r   = canvas.getBoundingClientRect();
        var x   = (clientX - r.left) / r.width * W;
        var idx = Math.floor((x - PAD_LR) / colW);
        if (idx < 0) idx = 0; if (idx > 6) idx = 6;
        _stSelDay = dates[idx];
        renderStats();
    }

    // 【v2.9.5】轻点才选柱：旧版 touch-end 无条件选柱 + canvas touch-action:none，
    // 在图表区上下滑翻页会被卡住/误触选中。配合 CSS touch-action:pan-y：
    // 纵向滑动交给页面滚动，"位移小、时长短"才算轻点选中当天
    var _tsX = 0, _tsY = 0, _tsT = 0;
    function _chartTouchStart(e) {
        var t = (e.touches && e.touches[0]) || null;
        if (t) { _tsX = t.clientX; _tsY = t.clientY; _tsT = Date.now(); }
    }
    function _chartTouchEnd(e) {
        var t = (e.changedTouches && e.changedTouches[0]) || null;
        if (!t) return;
        if (Math.abs(t.clientX - _tsX) + Math.abs(t.clientY - _tsY) > 12) return;   // 滑动翻页
        if (Date.now() - _tsT > 600) return;                                          // 长按
        e.preventDefault();
        pickBar(t.clientX);
    }

    if (useAC) {
        canvas.addEventListener('click', function(e) { pickBar(e.clientX); },
            { signal: _chartAC.signal });
        canvas.addEventListener('touchstart', _chartTouchStart,
            { signal: _chartAC.signal, passive: true });
        canvas.addEventListener('touchend', _chartTouchEnd,
            { signal: _chartAC.signal, passive: false });
    } else {
        var newC = canvas.cloneNode(false);
        var tmpCtx = newC.getContext('2d');
        tmpCtx.drawImage(canvas, 0, 0);
        canvas.parentNode.replaceChild(newC, canvas);
        newC.addEventListener('click', function(e) { pickBar(e.clientX); });
        newC.addEventListener('touchstart', _chartTouchStart, { passive: true });
        newC.addEventListener('touchend', _chartTouchEnd, false);
    }
}

var _ctxTarget = null;
var _longPressTimer = null;

function setupLongPress(el, name) {
    var _isLongPress = false;

    el.addEventListener('touchstart', function(e) {
        _isLongPress = false;
        _longPressTimer = setTimeout(function() {
            _longPressTimer = null;
            _isLongPress = true;
            openCtxMenu(name, e);
        }, 500);
    }, { passive: true });
    
    el.addEventListener('touchend', function() {
        clearTimeout(_longPressTimer);
        _longPressTimer = null;
    });
    el.addEventListener('touchmove', function() {
        clearTimeout(_longPressTimer);
        _longPressTimer = null;
    });
    el.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        openCtxMenu(name, e);
    });

    el.addEventListener('click', function(e) {
        if (_isLongPress) {
            e.stopPropagation();
            e.preventDefault();
            _isLongPress = false;
        }
    }, true);
}

function openCtxMenu(name, e) {
    _ctxTarget = name;
    document.getElementById('ctxMenuTitle').textContent = name;

    var menu = document.getElementById('ctxMenu');
    var overlay = document.getElementById('ctxOverlay');

    menu.style.left = '50%';
    menu.style.top  = '50%';
    menu.style.transform = 'translate(-50%,-50%) scale(0.85)';

    overlay.classList.add('open');
    menu.classList.add('open');
    requestAnimationFrame(function() {
        menu.style.transform = 'translate(-50%,-50%) scale(1)';
    });
}

function closeCtxMenu() {
    _ctxTarget = null;
    document.getElementById('ctxOverlay').classList.remove('open');
    var menu = document.getElementById('ctxMenu');
    menu.classList.remove('open');
    menu.style.transform = 'translate(-50%,-50%) scale(0.85)';
}

function ctxDoRename() {
    var name = _ctxTarget;
    closeCtxMenu();
    if (!name) return;
    setTimeout(function() { renamePlaylist(name); }, 150);
}

function ctxDoDelete() {
    var name = _ctxTarget;
    closeCtxMenu();
    if (!name) return;
    setTimeout(function() { deletePlaylist(name); }, 150);
}

var _isResumingFromLock = false;
var _lastLockPlayFailed = false; // 记录锁屏播放是否已知失败，用于第二次点击时判断是否需要硬重启

function _iosLockScreenResume() {
    if (_isResumingFromLock) return;
    
    var resumeTime = audio.currentTime;
    var origUrl    = _currentTrackOrigUrl || audio.src;
    
    if (!origUrl || origUrl === window.location.href) return;
    if (origUrl.indexOf('blob:') === 0 && !_currentTrackOrigUrl) return;
    
    _isResumingFromLock = true;
    var seq = _playSeq;   // 【v2.9.5】恢复期间切歌：回调直接放弃，不覆盖新曲的 Blob URL
    
    var playPromise = audio.play();
    if (playPromise && playPromise.then) {
        playPromise.then(function() {
            _isResumingFromLock = false;
        }).catch(function(e) {
            // 【v2.9.1】硬重启优先用本机离线 Blob（绕过 SW/网络层）：
            // 旧版直接 audio.src = 原始 https 链接，离线或 SW 挂起时必败
            var _hardResume = function(src) {
                _doLoadResume(src, resumeTime);
            };
            if (_currentTrackOrigUrl && _cacheStatus[_currentTrackOrigUrl] === 'cached') {
                _idbGet(_currentTrackOrigUrl, function(buffer) {
                    if (seq !== _playSeq) { _isResumingFromLock = false; return; }   // 【v2.9.5】已切歌：放弃
                    if (buffer && (buffer.size || buffer.byteLength) > 0) {
                        var blob = new Blob([buffer], { type: _guessMime(_currentTrackOrigUrl) });
                        _revokeCurrentObjectUrl();
                        _currentObjectUrl = URL.createObjectURL(blob);
                        _hardResume(_currentObjectUrl);
                    } else {
                        _hardResume(_toNetworkUrl(origUrl));
                    }
                });
            } else {
                _hardResume(_toNetworkUrl(origUrl));
            }
        });
    } else {
        _isResumingFromLock = false;
    }
}

function _doLoadResume(src, rTime) {
    dbg('hardResume:start');
    audio.pause();
    audio.src = (src.indexOf('blob:') === 0) ? src : _toNetworkUrl(src);   // 【v2.9.1】网络 URL 统一按段编码（特殊字符安全）
    audio.playbackRate = playbackRate;
    audio.load();
    
    var _resumeResolved = false;
    function finalPlay() {
        if (_resumeResolved) return;
        _resumeResolved = true;
        dbg('hardResume:finalPlay');
        if (rTime > 0.5) { try { audio.currentTime = rTime; } catch(e) {} }
        safePlay().then(function() { _isResumingFromLock = false; })
                  .catch(function() { _isResumingFromLock = false; });
    }
    
    var onReady = function() {
        audio.removeEventListener('canplay', onReady);
        audio.removeEventListener('error', onErr);
        finalPlay();
    };
    var onErr = function() {
        audio.removeEventListener('error', onErr);
        audio.removeEventListener('canplay', onReady);
        if (!_resumeResolved) { _resumeResolved = true; _isResumingFromLock = false; }
    };
    audio.addEventListener('canplay', onReady);
    audio.addEventListener('error', onErr);

    setTimeout(function() {
        if (!_resumeResolved) {
            dbg('hardResume:timeout');
            audio.removeEventListener('canplay', onReady);
            audio.removeEventListener('error', onErr);
            _resumeResolved = true;
            _isResumingFromLock = false;
            console.warn('Resume timeout, releasing lock.');
        }
    }, 5000); 
}

function safePlay(targetAudio) {
    // 【v2.9.13】Web Audio 保活预热已随该方案整体移除：常驻 running 的
    // AudioContext 会与微信录音的麦克风会话冲突（v2.9.12 真机实测回归）
    return (targetAudio || audio).play().catch(function(e) {
        if (!e) return;
        if (e.name === 'NotAllowedError') {
            showToast('请点击播放按钮开始播放');
            document.getElementById('iconPlay').style.display  = 'block';
            document.getElementById('iconPause').style.display = 'none';
        } else if (e.name === 'NotSupportedError') {
            showToast('⚠️ 不支持此音频格式');
            document.getElementById('iconPlay').style.display  = 'block';
            document.getElementById('iconPause').style.display = 'none';
        } else if (e.name === 'AbortError') {
            // 切歌时的正常中断
        } else {
            showToast('⚠️ 音频加载失败，请检查网络或文件');
            document.getElementById('iconPlay').style.display  = 'block';
            document.getElementById('iconPause').style.display = 'none';
        }
    });
}

var _audioRetryCount = 0;
var _audioRetryMax   = 3;
var _audioRetryTimer = null;

audio.addEventListener('error', function() {
    var err = audio.error;
    if (!err) return;
    try { audio.pause(); } catch(e) {} 

    // 【新增】已知离线就别重试了，重试也是白等
    if (navigator.onLine === false) {
        _audioRetryCount = 0;
        clearTimeout(_audioRetryTimer);
        dbg('audioError:offlineSkip');
        showToast('📶 处于离线状态，该音频未缓存，无法播放');
        document.getElementById('iconPlay').style.display  = 'block';
        document.getElementById('iconPause').style.display = 'none';
        return;
    }

    var isRetryable = (
        err.code === MediaError.MEDIA_ERR_NETWORK ||
        err.code === MediaError.MEDIA_ERR_DECODE  ||
        (err.code === MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED &&
         audio.src && audio.src.toLowerCase().indexOf('.m4a') > -1)
    );

    if (isRetryable && _audioRetryCount < _audioRetryMax) {
        _audioRetryCount++;
        var delay = _audioRetryCount * 1500;
        var retryUrl = audio.src;
        showToast('加载失败，' + (_audioRetryCount) + '/' + _audioRetryMax + ' 重试中…');
        clearTimeout(_audioRetryTimer);
        _audioRetryTimer = setTimeout(function() {
            if (audio.src === retryUrl) { audio.load(); safePlay(); }
        }, delay);
        return;
    }

    _audioRetryCount = 0;
    var msg = '⚠️ 音频加载失败';
    if (err.code === MediaError.MEDIA_ERR_NETWORK)           msg = '⚠️ 网络错误，请检查网络连接';
    if (err.code === MediaError.MEDIA_ERR_DECODE)            msg = '⚠️ 音频解码失败';
    if (err.code === MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED) msg = '⚠️ 不支持此音频格式';
    showToast(msg);
    document.getElementById('iconPlay').style.display  = 'block';
    document.getElementById('iconPause').style.display = 'none';
    
    _consecutiveErrors++;
    if (_consecutiveErrors >= playList.length) {
        showToast('⚠️ 当前列表所有音频加载失败，已停止');
        document.getElementById('iconPlay').style.display  = 'block';
        document.getElementById('iconPause').style.display = 'none';
        return;
    }

    if (playList && playList.length > 1) {
        showToast('即将播放下一首...');
        clearTimeout(_autoNextTimer);
        _autoNextTimer = setTimeout(playNext, 2000);
    }
});

function checkFictionRatio() {
    var today = todayKey();
    var dayData = statsDB[today] || {};
    var totalSec = 0;
    var fictionSec = 0;
    var FICTION_DIR = APP_CONFIG.FICTION_DIR;

    Object.keys(dayData).forEach(function(k) {
        var entry = dayData[k];
        var sec = entry.sec || 0;
        totalSec += sec;
        var decodedUrl = '';
        try { decodedUrl = decodeURIComponent(entry.url || ''); } catch(e) { decodedUrl = entry.url || ''; }
        if (decodedUrl.indexOf(FICTION_DIR) > -1) { fictionSec += sec; }
    });

    if (totalSec < 300) return '';

    var nonFictionSec = totalSec - fictionSec;
    var nonFictionPct = totalSec > 0 ? nonFictionSec / totalSec : 1;
    if (nonFictionPct >= 0.6) return '';

    var fictionMin    = Math.round(fictionSec / 60);
    var totalMin      = Math.round(totalSec / 60);
    var nonFictionMin = Math.round(nonFictionSec / 60);

    return '<div style="background:linear-gradient(135deg,#ff9500,#ff6b00);border-radius:16px;padding:16px 20px;margin-bottom:12px;box-shadow:0 2px 12px rgba(255,149,0,0.25);">'
        + '<div style="font-size:15px;font-weight:700;color:#fff;margin-bottom:6px;">📚 今日听力提醒</div>'
        + '<div style="font-size:13px;color:rgba(255,255,255,0.9);line-height:1.6;margin-bottom:8px;">'
        + '今天共听了 <b style="color:#fff;">' + totalMin + ' 分钟</b>，'
        + '非虚构 <b style="color:#fff;">' + nonFictionMin + ' 分钟</b>，'
        + '虚构类 <b style="color:#fff;">' + fictionMin + ' 分钟</b>。'
        + '</div>'
        + '<div style="font-size:14px;font-weight:600;color:#fff;">EVAN要多听听非虚构类音频哦，加油！！相信你可以的！⭐</div>'
        + '</div>';
}

// ============================================================
// 离线缓存模块
// ============================================================
var _currentObjectUrl    = null;
var _currentTrackOrigUrl = '';
function _revokeCurrentObjectUrl() {
    if (_currentObjectUrl) {
        try { URL.revokeObjectURL(_currentObjectUrl); } catch(e) {}
        _currentObjectUrl = null;
    }
}

var IDB_NAME    = 'AudioOfflineCache';
var IDB_STORE   = 'audios';
var IDB_SUB_STORE = 'subtitles';   // v2.6.0：字幕离线存储（SW 回写 + 前端大小记录共用）
var IDB_VERSION = 2;               // v2.6.0：1→2 新增 subtitles store（旧 audios 数据原样保留）
var _idb        = null;

var _IDB_SIZE_KEY = 'idb_size_map_v1';
var _idbSizeMap   = {};
try { _idbSizeMap = JSON.parse(localStorage.getItem(_IDB_SIZE_KEY) || '{}'); } catch(e) {}

// 【v2.7.0·P1-3.3】体积表写入防抖：批量缓存 N 首只写一次盘（pagehide/退后台强制落盘）
var _sizeMapSaveTimer = null;
function _scheduleSizeMapSave() {
    clearTimeout(_sizeMapSaveTimer);
    _sizeMapSaveTimer = setTimeout(function() {
        _sizeMapSaveTimer = null;
        try { localStorage.setItem(_IDB_SIZE_KEY, JSON.stringify(_idbSizeMap)); } catch(e) {}
    }, 800);
}
function _flushSizeMapSave() {
    if (_sizeMapSaveTimer) {
        clearTimeout(_sizeMapSaveTimer);
        _sizeMapSaveTimer = null;
    }
    try { localStorage.setItem(_IDB_SIZE_KEY, JSON.stringify(_idbSizeMap)); } catch(e) {}
}

var _idbOpenQueue = null;

function _openIDB(cb) {
    if (_idb) { cb(_idb); return; }
    if (_idbOpenQueue !== null) { _idbOpenQueue.push(cb); return; }

    if (typeof indexedDB === 'undefined' || !indexedDB) {
        console.warn('当前环境不支持 IndexedDB');
        cb(null);
        return;
    }

    _idbOpenQueue = [cb];

    var timedOut = false;
    var timeoutId = setTimeout(function() {
        if (_idbOpenQueue === null) return;
        timedOut = true;
        console.error('IDB open timeout');
        var q = _idbOpenQueue;
        _idbOpenQueue = null;
        q.forEach(function(fn) { fn(null); });
    }, 5000);

    try {
        var req = indexedDB.open(IDB_NAME, IDB_VERSION);
        req.onupgradeneeded = function(e) {
            var db = e.target.result;
            if (!db.objectStoreNames.contains(IDB_STORE)) {
                db.createObjectStore(IDB_STORE);
            }
            // v2.6.0：新增字幕 store（已存在则跳过，兼容任何升级顺序）
            if (!db.objectStoreNames.contains(IDB_SUB_STORE)) {
                db.createObjectStore(IDB_SUB_STORE);
            }
        };
        req.onsuccess = function(e) {
            _idb = e.target.result;
            _idb.onclose = function() { _idb = null; };
            // 【v2.9.1】版本升级（未来 IDB_VERSION 3+）时主动让位：旧连接不关会阻塞 upgrade
            _idb.onversionchange = function() {
                try { _idb.close(); } catch(e2) {}
                _idb = null;
            };
            _idb.onerror = function(ev) { console.error('IDB error', ev); };
            
            if (timedOut) return; 
            
            clearTimeout(timeoutId);
            var q = _idbOpenQueue;
            _idbOpenQueue = null;
            q.forEach(function(fn) { fn(_idb); });
        };
        req.onerror = function() {
            if (timedOut) return;
            clearTimeout(timeoutId);
            console.error('IDB open error', req.error);
            var q = _idbOpenQueue;
            _idbOpenQueue = null;
            q.forEach(function(fn) { fn(null); });
        };
    } catch (e) {
        console.error('IDB 初始化被拒绝(可能处于隐私模式):', e);
        clearTimeout(timeoutId);
        var q = _idbOpenQueue;
        _idbOpenQueue = null;
        q.forEach(function(fn) { fn(null); });
    }
}

function _idbPut(url, buffer, cb) {
    _openIDB(function(db) {
        if (!db) { cb && cb(false); return; }
        // 【v2.9.5】成功回调挪到事务 oncomplete：Safari 空间不足
        //（QuotaExceededError）常在提交阶段才失败 —— 旧版在 req.onsuccess 就回
        // cb(true)（假成功提示），onabort 又只打日志不回 cb(false)，批量下载
        // 永远等不到 onDone → 进度条卡死、WakeLock 不释放
        var _done = false;
        function _cbOnce(ok) { if (_done) return; _done = true; cb && cb(ok); }
        try {
            var tx  = db.transaction(IDB_STORE, 'readwrite');
            var st  = tx.objectStore(IDB_STORE);
            var req = st.put(buffer, url);
            req.onerror = function() {
                console.error('IDB put error:', req.error);
            };
            tx.oncomplete = function() {
                _idbSizeMap[url] = buffer.byteLength || buffer.size || 0;   // v2.8.0：兼容 Blob 存储
                _scheduleSizeMapSave();          // 【v2.7.0】防抖落盘
                _notifySWAudioAdded(url);        // 【v2.7.0·P1-3.2】通知 SW：新缓存可拦截（提交后才通知，SW 读得到）
                _cbOnce(true);
            };
            tx.onabort = function() { console.error('IDB tx abort:', tx.error); _cbOnce(false); };
            tx.onerror = function() { _cbOnce(false); };
        } catch(e) {
            console.error('IDB put exception:', e);
            _cbOnce(false);
        }
    });
}


function _idbGet(url, cb) {
    var cbCalled = false;
    var _idbGetTimeout = (navigator.onLine === false) ? 6000 : 3000;
    var timeoutId = setTimeout(function() {
        if (!cbCalled) {
            cbCalled = true;
            console.warn('[IDB] _idbGet timeout, fallback to network:', url);
            cb(null);
        }
    }, _idbGetTimeout);

    _openIDB(function(db) {
        if (!db) {
            if (!cbCalled) { cbCalled = true; clearTimeout(timeoutId); cb(null); }
            return;
        }
        try {
            var tx  = db.transaction(IDB_STORE, 'readonly');
            var req = tx.objectStore(IDB_STORE).get(url);
            req.onsuccess = function() {
                if (!cbCalled) { cbCalled = true; clearTimeout(timeoutId); cb(req.result || null); }
            };
            req.onerror = function() {
                if (!cbCalled) { cbCalled = true; clearTimeout(timeoutId); cb(null); }
            };
        } catch(e) {
            if (!cbCalled) { cbCalled = true; clearTimeout(timeoutId); cb(null); }
        }
    });
}

function _idbDelete(url, cb) { _idbDeleteFromStore(IDB_STORE, url, cb); }

// 【v2.7.0·P0-1.4】按 store 名精确删除：音频走 audios、字幕走 subtitles。
// 此前目录级删除对字幕条目也只删 audios store → 字幕残留 IDB 且体积记录被抹，
// 离线空间列表出现“0 KB · 字幕”幽灵条目。
function _idbDeleteFromStore(storeName, url, cb) {
    _openIDB(function(db) {
        if (!db || !db.objectStoreNames || !db.objectStoreNames.contains(storeName)) { cb && cb(); return; }
        try {
            var tx = db.transaction(storeName, 'readwrite');
            tx.objectStore(storeName).delete(url);
            tx.oncomplete = function() {
                delete _idbSizeMap[url];
                _scheduleSizeMapSave();
                cb && cb();
            };
            tx.onerror = function() { cb && cb(); };
        } catch(e) { cb && cb(); }
    });
}

function _idbListAll(cb) {
    _openIDB(function(db) {
        if (!db) { cb([]); return; }
        var list = [];
        var stores = [IDB_STORE];
        // v2.6.0：字幕与音频一起列出（isSub 标记），目录级删除/清空才能覆盖字幕
        try {
            if (db.objectStoreNames.contains(IDB_SUB_STORE)) stores.push(IDB_SUB_STORE);
        } catch(e) {}
        var pending = stores.length;
        stores.forEach(function(storeName) {
            var isSub = (storeName === IDB_SUB_STORE);
            try {
                var tx = db.transaction(storeName, 'readonly');
                var curReq = tx.objectStore(storeName).openKeyCursor();
                curReq.onsuccess = function(e) {
                    var cursor = e.target.result;
                    if (cursor) {
                        var sz = _idbSizeMap[cursor.key] || _fileSizeCache[cursor.key] || 0;
                        list.push({ url: cursor.key, size: sz, isSub: isSub });
                        cursor.continue();
                    } else {
                        pending--;
                        if (pending === 0) cb(list);
                    }
                };
                curReq.onerror = function() {
                    pending--;
                    if (pending === 0) cb(list);
                };
            } catch(e) {
                pending--;
                if (pending === 0) cb(list);
            }
        });
    });
}

function _idbClear(cb) {
    _openIDB(function(db) {
        if (!db) { cb && cb(); return; }
        // 【v2.9.5】音频 + 字幕并入同一事务、oncomplete 后才回调：旧版在音频
        // 事务 oncomplete 里另开一个事务清字幕却不等其完成就同步 cb()，
        // _renderCacheList 因时序竞态依然能读到刚删掉的字幕（幽灵条目复活）
        var stores = [IDB_STORE];
        if (db.objectStoreNames && db.objectStoreNames.contains(IDB_SUB_STORE)) stores.push(IDB_SUB_STORE);
        try {
            var tx = db.transaction(stores, 'readwrite');
            for (var i = 0; i < stores.length; i++) tx.objectStore(stores[i]).clear();
            tx.oncomplete = function() {
                _idbSizeMap = {};
                try { localStorage.removeItem(_IDB_SIZE_KEY); } catch(e) {}
                cb && cb();
            };
            tx.onerror = function() { cb && cb(); };
            tx.onabort = function() { cb && cb(); };
        } catch(e) { cb && cb(); }
    });
}


var _cacheStatus = {};

function _initCacheStatus() {
    _openIDB(function(db) {
        if (!db) return;
        var tx  = db.transaction(IDB_STORE, 'readonly');
        var req = tx.objectStore(IDB_STORE).getAllKeys();
        req.onsuccess = function() {
            (req.result || []).forEach(function(url) { _cacheStatus[url] = 'cached'; });
            _refreshAllBadges();
        };
        req.onerror = function() {
            _idbListKeysOnly(function(urls) {
                urls.forEach(function(url) { _cacheStatus[url] = 'cached'; });
                _refreshAllBadges();
            });
        };
    });
}

function _idbListKeysOnly(cb) {
    _openIDB(function(db) {
        if (!db) { cb([]); return; }
        var tx  = db.transaction(IDB_STORE, 'readonly');
        var st  = tx.objectStore(IDB_STORE);
        var keys = [];
        var req = st.openKeyCursor();
        req.onsuccess = function(e) {
            var cursor = e.target.result;
            if (cursor) { keys.push(cursor.key); cursor.continue(); }
            else cb(keys);
        };
        req.onerror = function() { cb([]); };
    });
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

// 【v2.8.0】单文件下载引擎（v2.7.0"总是下载失败"的根因修复）：
//   · 旧版 15s 定时器覆盖整个 body 下载（响应头到达后未清除），3 路并发分带宽后必然超时误杀
//     → 改为空闲看门狗：首包 20s；每收到一块数据续期 20s；总时长上限 15 分钟。下载再慢只要
//       数据在流动就不会被掐断，只有真正断流 20s 才中止重试
//   · 旧版 res.arrayBuffer() 一次性把整个文件读进内存（实测用户目录有 81MB 大文件，
//     3 个并发 = 240MB+ 峰值，iOS 直接杀进程）→ 改为 res.body.getReader() 流式逐块读取，
//     完成后组装 Blob 落盘（Safari 对大 Blob 自动换页到磁盘，内存安全）；无流式 API 的老浏览器回退 arrayBuffer
//   · onProgress(p) 单文件实时百分比（badge 显示）；onMeta(len) 响应头大小回调（调度器动态登记大文件互斥）
function _downloadOne(url, onProgress, onDone, onMeta) {
    var attempt = 0;
    var MAX_RETRY = 2;
    var IDLE_MS  = 20000;               // 空闲看门狗：20s 无数据才中止
    var TOTAL_MS = 15 * 60 * 1000;      // 总时长上限：15 分钟（防僵尸任务）
    var ctl = null, idleTimer = null, t0 = 0;

    function kill() { if (ctl) { try { ctl.abort(); } catch(e) {} } }
    function feed() {
        clearTimeout(idleTimer);
        if (Date.now() - t0 > TOTAL_MS) { kill(); return; }
        idleTimer = setTimeout(kill, IDLE_MS);
    }

    var run = function() {
        ctl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
        _cacheStatus[url] = 'caching';
        _dlProgress[url] = 0;
        _refreshBadge(url);
        t0 = Date.now();
        idleTimer = setTimeout(kill, IDLE_MS);   // 首包看门狗

        fetch(_toNetworkUrl(url), (ctl ? { signal: ctl.signal, mode: 'cors', credentials: 'omit' }
                                       : { mode: 'cors', credentials: 'omit' }))
            .then(function(res) {
                if (!res.ok) {
                    var httpErr = new Error('HTTP ' + res.status);
                    httpErr.status = res.status;
                    throw httpErr;
                }
                var len = parseInt(res.headers.get('Content-Length') || '0', 10);
                if (len > 0) {
                    _fileSizeCache[url] = len;   // 响应头一到就登记大小（大文件互斥判断提前生效）
                    if (onMeta) onMeta(len);
                }
                if (res.body && typeof res.body.getReader === 'function') {
                    // 流式：逐块读取（内存友好 + 真实进度）
                    var reader = res.body.getReader();
                    var chunks = [], received = 0;
                    var pump = function() {
                        return reader.read().then(function(r) {
                            if (r.done) return null;
                            feed();                       // 数据活跃 → 看门狗续期
                            chunks.push(r.value);
                            received += r.value.byteLength;
                            if (onProgress) onProgress(len > 0 ? received / len : 0, received);
                            return pump();
                        });
                    };
                    return pump().then(function() {
                        clearTimeout(idleTimer);
                        return new Blob(chunks, { type: _guessMime(url) });
                    });
                }
                // 回退：无流式 body 的老浏览器，总超时按 200KB/s 下限放宽（60s ~ 15min）
                clearTimeout(idleTimer);
                var tmo = len > 0 ? Math.min(TOTAL_MS, Math.max(60000, len / (200 * 1024) * 1000)) : 300000;
                idleTimer = setTimeout(kill, tmo);
                return res.arrayBuffer();
            })
            .then(function(data) {
                clearTimeout(idleTimer);
                var size = data ? (data.size || data.byteLength || 0) : 0;
                if (size > 0) _fileSizeCache[url] = size;
                _idbPut(url, data, function(ok) {
                    _cacheStatus[url] = ok ? 'cached' : 'error';
                    if (ok) { _dlProgress[url] = 1; } else { delete _dlProgress[url]; }
                    _refreshBadge(url);
                    if (ok) _prefetchSubtitle(url);   // v2.6.0：离线缓存自动带上同名字幕（静默失败）
                    onDone(ok);
                });
            })
            .catch(function(err) {
                clearTimeout(idleTimer);
                var status = err && err.status;
                var retryable = (err && err.name === 'AbortError') || !status || status >= 500;
                if (attempt < MAX_RETRY && retryable) {
                    attempt++;
                    setTimeout(run, attempt === 1 ? 800 : 1600);   // 退避后整请求重来（新 controller）
                    return;
                }
                var errMsg = '';
                if (err && err.name === 'AbortError') { errMsg = '网络中断或超时'; }
                else if (status) { errMsg = 'HTTP ' + status; }
                else if (err && err.message) { errMsg = err.message; }
                else { errMsg = String(err); }
                // 【v2.9.1】decodeURIComponent 包裹 try/catch：文件名含裸 %（如 100%.mp3）
                // 会抛 URIError，导致下方 _cacheStatus 置 error 与 onDone(false) 全部跳过，
                // 批量调度永远等不到 done === total，进度条卡死且 WakeLock 不释放
                var fname = String(url).split('/').pop() || url;
                try { fname = decodeURIComponent(fname); } catch(e2) {}
                fname = fname.slice(0, 30);
                showToast('\u274c ' + fname + ': ' + errMsg);
                console.error('cache download error', url, errMsg, err);
                _cacheStatus[url] = 'error';
                delete _dlProgress[url];
                _refreshBadge(url);
                onDone(false);
            });
    };
    run();
}

var _downloadStartPath = '';   // 仅作展示用途保留（v2.7.0 起中止判断改用批次令牌）

// 【v2.9.1】大文件等待队列唤醒：跳过已退役批次的残留任务。
// 旧版直接 shift() 唤醒，若取到的是旧批次任务，其 next() 开头即 return，
// 既不启动下载也不继续消费队列 → _bigFileActive 归零但新批次的排队任务永远无人唤醒（死锁）
function _wakeBigQueue() {
    while (_bigWaitQueue.length > 0) {
        var w = _bigWaitQueue.shift();
        if (w.id !== _batchSeq) continue;   // 旧批次残留：静默丢弃，继续找当前批次的任务
        setTimeout(w.fn, 50);
        return;
    }
}

// 【v2.7.0·P1-3.3】批量下载引擎：
//   · batchId 令牌：新批次启动即令旧批次停止派发，彻底消除“切出再切回目录旧任务复活/错乱”
//     （下载不再因浏览其他目录而中止 —— 后台继续，体验更顺）
//   · 大文件互斥改事件驱动（替代 800ms 轮询）：同一时间最多 1 个 >15MB 文件占满带宽
//   · 弱网/省流自动降并发；正在流式起播未缓存音频时暂缓新任务（播放优先，40 次后强制放行防死锁）
function _batchDownload(urls, onAllDone, onProgress, batchId) {
    var toDownloadUrls = urls.filter(function(u) { return _cacheStatus[u] !== 'cached'; });
    var realTotal = toDownloadUrls.length;

    var total     = urls.length;
    var done      = 0;
    var cursor    = 0;
    // 【v2.9.1】真实成败独立计数：旧版 succeeded 把"已缓存跳过"也计入，
    // 而 realDone 只计本次实际下载 → fail = realDone - succeeded 可为负数，
    // 失败条目被"缓存完成：8 成功"彻底掩盖
    var realSucc  = 0;
    var realFail  = 0;
    var skippedCached = 0;
    var _onAllDoneCalled = false;

    var concur = 3;   // v2.8.0：默认 3 路并发下载（3g 不再降到 1）；仅 2g/省流模式降为 2
    try {
        var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        if ((conn && (conn.effectiveType === 'slow-2g' || conn.effectiveType === '2g')) ||
            navigator.saveData) concur = 2;
    } catch(e) {}

    if (total === 0)     { onAllDone(0, 0, 0, false); return; }
    if (realTotal === 0) {
        // 【v2.9.8】极端竞态：启动前一刻整批恰好被并行任务全部缓存完 —— 旧版直接收工，
        // 同名字幕校验一次都不会跑；与 _doStartBatchCache 的"全部已缓存"分支对齐，
        // 在线且开了字幕时仍整批排队后台校验字幕
        if (_subEnabled && navigator.onLine !== false) {
            for (var qi = 0; qi < urls.length; qi++) _queueSubPrefetch(urls[qi]);
        }
        onAllDone(0, 0, total, false);
        return;
    }

    function finish(aborted) {
        if (_onAllDoneCalled) return;
        _onAllDoneCalled = true;
        onAllDone(realSucc, realFail, skippedCached, !!aborted);   // 【v2.9.1】真实成败 + 跳过数
    }

    var yieldCount = 0;
    // 【v2.9.3】大文件互斥忙时暂缓的 URL：不堵 worker，先并行扫后面的小文件，
    // 小文件全部派发完后再串行收尾（旧版 cursor-- 原地排队：3 个 worker 全堵在
    // 同一个大文件上，其后的小文件无法并行 —— 并发塌缩到 1）
    var deferredBig = [];

    // 【v2.9.3】串行收尾暂缓的大文件：复用统一互斥/唤醒通道（_bigWaitQueue），
    // 与其他批次/动态发现的大文件互斥；一次只派一个，完成后再派下一个。
    // 每次被唤醒都重查互斥与缓存状态，多任务重复入队也安全（幂等）
    function _pumpDeferredBig() {
        if (batchId !== _batchSeq) return;
        while (deferredBig.length > 0 && _cacheStatus[deferredBig[0]] === 'cached') {
            var _dcUrl = deferredBig.shift();
            done++; skippedCached++;   // 等待期间被单独缓存了：直接计入跳过
            // 【v2.9.6】这类"已缓存跳过"同样顺带校验同名字幕（限流队列，不影响进度计数）
            if (navigator.onLine !== false) _queueSubPrefetch(_dcUrl);
        }
        if (deferredBig.length === 0) {
            if (done >= total) finish(false);
            return;
        }
        if (_bigFileActive > 0) {
            _bigWaitQueue.push({ id: batchId, fn: _pumpDeferredBig });   // 互斥忙：挂到统一唤醒队列
            return;
        }
        var bigUrl = deferredBig.shift();
        _bigFileActive++;   // 已知大文件：派发即登记互斥
        _downloadOne(bigUrl, function(p) {
            _dlProgress[bigUrl] = p;
            _throttledBadgeRefresh(bigUrl);
        }, function(ok) {
            _bigFileActive--;
            _wakeBigQueue();
            if (batchId !== _batchSeq) return;
            done++;
            if (ok) realSucc++; else realFail++;
            if (onProgress) onProgress(realSucc + realFail, realTotal);
            if (done === total) finish(false);
            else _pumpDeferredBig();   // 继续下一个暂缓的大文件
        }, function(len) {
            // 进暂缓队列的都是已知大文件，互斥已在派发时登记 —— onMeta 不再重复计数
            //（旧写法会再 +1，完成后只减一次 → _bigFileActive 永久残留 1，后续大文件全部卡死）
        });
    }

    function next() {
        if (batchId !== _batchSeq) return;   // 旧批次：静默退出（新批次已接管）
        if (cursor >= total) {
            // 【v2.9.3】首轮扫完 → 转入大文件串行收尾（旧版直接判 finish，
            // 暂缓中的大文件会被永久遗漏；真正收尾在 _pumpDeferredBig 里）
            _pumpDeferredBig();
            return;
        }
        var url = urls[cursor++];
        if (_cacheStatus[url] === 'cached') {
            done++; skippedCached++;   // 【v2.9.1】已缓存跳过不再冒充"成功"
            // 【v2.9.6】音频本体已缓存而跳过的曲目：在线时低优先级排队校验同名字幕
            //（借 SW 的 SWR 机制顺带同步服务器上更新过的字幕，限流队列派发，
            // 不阻塞、不占主下载进度计数；离线时 SW 也不会发起后台请求）
            if (navigator.onLine !== false) _queueSubPrefetch(url);
            if (done === total) finish(false);
            else setTimeout(next, 0);
            return;
        }
        // 播放优先：仅起播缓冲期（加载中且还没缓冲到可播）暂缓 600ms，上限 25 次；
        // 播放进入稳定期后不再让路，3 路全速下载（v2.8.0 收紧：此前缺 readyState 条件，
        // 长音频边下边播时下载最长空转 24 秒，观感上像"下载不动/失败"）
        if (!audio.paused && audio.src && audio.src.indexOf('blob:') !== 0 &&
            audio.networkState === 2 && audio.readyState < 3 && yieldCount < 25) {
            yieldCount++;
            cursor--;
            setTimeout(next, 600);
            return;
        }
        // 大文件互斥（事件驱动）：已知 >15MB 的文件同一时间只跑 1 个；
        // 大小未知时乐观开跑，响应头（onMeta）发现是大文件立即登记，后续大文件自动排队
        var isBig = (_fileSizeCache[url] || 0) > 15 * 1048576;
        if (isBig && _bigFileActive > 0) {
            deferredBig.push(url);   // 【v2.9.3】暂缓不堵路：继续扫后面的小文件（收尾见 _pumpDeferredBig）
            setTimeout(next, 0);
            return;
        }
        if (isBig) _bigFileActive++;
        var dynBig = false;
        _downloadOne(url, function(p) {   // v2.8.0：单文件百分比 → badge
            _dlProgress[url] = p;
            _throttledBadgeRefresh(url);
        }, function(ok) {
            if (isBig || dynBig) {
                _bigFileActive--;
                _wakeBigQueue();   // 【v2.9.1】只唤醒当前批次的排队任务（跨批次死锁修复）
            }
            if (batchId !== _batchSeq) return;   // 旧批次：不计数不收尾
            done++;
            if (ok) realSucc++; else realFail++;
            if (onProgress) onProgress(realSucc + realFail, realTotal);
            if (done === total) finish(false);
            else next();
        }, function(len) {
            if (!isBig && !dynBig && len > 15 * 1048576) {
                dynBig = true;   // 下载途中才发现的大文件：计入互斥，别让下一个大文件同时开跑
                _bigFileActive++;
            }
        });
    }

    for (var i = 0; i < Math.min(concur, total); i++) next();
}

function _badgeText(url, status) {
    if (status === 'cached')  return '✅ 已缓存';
    if (status === 'caching') {   // v2.8.0：显示单文件实时百分比
        var p = _dlProgress[url];
        return (typeof p === 'number' && p > 0.005) ? ('⬇️ ' + Math.min(99, Math.round(p * 100)) + '%') : '⏳ 缓存中';
    }
    if (status === 'error')   return '❌ 失败';
    return '';
}
function _badgeClass(status) {
    if (status === 'cached')  return 'cache-badge cached';
    if (status === 'caching') return 'cache-badge caching';
    if (status === 'error')   return 'cache-badge error';
    return 'cache-badge';
}

function _applyBadge(el, url) {
    var status = _cacheStatus[url] || '';
    el.style.display = status ? '' : 'none';
    if (status === 'error') {
        el.textContent = '❌ 重试';
        el.className   = 'cache-badge retry';
        el.onclick     = function(e) { e.stopPropagation(); _retrySingle(url); };
    } else {
        el.textContent = _badgeText(url, status);
        el.className   = _badgeClass(status);
        el.onclick     = null;
    }
}

// v2.8.0：下载进度 badge 节流刷新（400ms 一次，避免高频 DOM 抖动）
function _throttledBadgeRefresh(url) {
    var now = Date.now();
    if (_dlBadgeTs[url] && now - _dlBadgeTs[url] < 400) return;
    _dlBadgeTs[url] = now;
    _refreshBadge(url);
}

function _refreshBadge(url) {
    document.querySelectorAll('.cache-badge[data-url]').forEach(function(el) {
        if (el.getAttribute('data-url') === url) _applyBadge(el, url);
    });
}

function _retrySingle(url) {
    showToast('重试下载中…');
    _downloadOne(url, function(p) {
        _dlProgress[url] = p;
        _throttledBadgeRefresh(url);
    }, function(ok) {
        showToast(ok ? '重试成功 ✅' : '重试失败，请检查网络');
    });
}

function _refreshAllBadges() {
    // 【修复B3】与 _refreshBadge 逻辑一致：失败状态渲染为可点击的“❌ 重试”
    document.querySelectorAll('.cache-badge[data-url]').forEach(function(el) {
        _applyBadge(el, el.getAttribute('data-url'));
    });
}

function startBatchCache() {
    var tracks = browseAudioList.filter(function(t) { return t.url; });
    if (tracks.length === 0) { showToast('当前列表没有音频'); return; }
    
    var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    var isMobileNetwork = false;
    // [v2.9.5] effectiveType 是"等效网速等级"而非网络媒介：桌面/安卓 Chrome 连
    // Wi-Fi 时几乎恒为 '4g'，旧版每次点离线缓存都误弹流量警告。
    // 优先看 conn.type（'cellular' 才是蜂窝）；type 不可用时只有 slow-2g/2g/3g
    //（真正的高延迟弱网）才提醒，'4g' 不再误判
    if (conn) {
        if (conn.type) {
            isMobileNetwork = (conn.type === 'cellular');
        } else if (conn.effectiveType === 'slow-2g' || conn.effectiveType === '2g' || conn.effectiveType === '3g') {
            isMobileNetwork = true;
        }
    }
    
    if (isMobileNetwork) {
        var _netLabel = (conn && (conn.effectiveType || conn.type)) || '移动网络';
        if (!confirm('⚠️ 当前使用移动网络 (' + _netLabel + ')，缓存可能消耗较多流量，是否继续？')) {
            return;
        }
    }
    
    openCacheSelector(tracks);
}

var _csChecked = {};

function openCacheSelector(tracks) {
    _csChecked = {};
    var list    = document.getElementById('csList');
    list.innerHTML = '';

    tracks.forEach(function(track) {
        var isCached = (_cacheStatus[track.url] === 'cached');
        _csChecked[track.url] = true;

        var row = document.createElement('div');
        row.className = 'cs-item' + (isCached ? ' cached' : '');

        var cb = document.createElement('input');
        cb.type    = 'checkbox';
        cb.checked = true;
        (function(url) {
            cb.onchange = function() {
                _csChecked[url] = cb.checked;
                _csUpdateCount();
            };
            row.onclick = function(e) {
                if (e.target === cb) return;
                cb.checked = !cb.checked;
                _csChecked[url] = cb.checked;
                _csUpdateCount();
            };
        })(track.url);

        var info = document.createElement('div');
        info.className = 'cs-item-info';
        var nameEl = document.createElement('div');
        nameEl.className = 'cs-item-name';
        nameEl.textContent = track.name;
        var subEl = document.createElement('div');
        subEl.className = 'cs-item-sub';
        subEl.textContent = isCached ? '✅ 已缓存' : '未缓存';

        info.appendChild(nameEl);
        info.appendChild(subEl);
        row.appendChild(cb);
        row.appendChild(info);
        list.appendChild(row);
    });

    _csUpdateCount();
    _csUpdateEstimate(); // 【升级】批量缓存前展示设备剩余可用空间
    document.getElementById('csOverlay').classList.add('open');
    document.getElementById('csSheet').classList.add('open');
}

function _csUpdateEstimate() {
    var hint = document.getElementById('csStorageHint');
    if (!hint) return;
    if (navigator.storage && navigator.storage.estimate) {
        navigator.storage.estimate().then(function(est) {
            var usedMB  = est.usage ? (est.usage / 1048576).toFixed(0) : '0';
            var quotaMB = est.quota ? (est.quota / 1048576).toFixed(0) : '?';
            var freeMB  = est.quota ? Math.max(0, (est.quota - (est.usage || 0)) / 1048576).toFixed(0) : '?';
            hint.textContent = '💾 设备存储：已用 ' + usedMB + ' MB / 配额 ' + quotaMB + ' MB（剩余约 ' + freeMB + ' MB）';
            if (est.quota && (est.quota - (est.usage || 0)) < 300 * 1048576) {
                hint.textContent += ' ⚠️ 剩余空间偏低，建议先清理';
            }
        }).catch(function() { hint.textContent = ''; });
    } else {
        hint.textContent = '';
    }
}

function closeCacheSelector() {
    document.getElementById('csOverlay').classList.remove('open');
    document.getElementById('csSheet').classList.remove('open');
}

function _csUpdateCount() {
    var total    = Object.keys(_csChecked).length;
    var selected = Object.keys(_csChecked).filter(function(u) { return _csChecked[u]; }).length;
    document.getElementById('csCountLabel').textContent = '已选 ' + selected + ' / ' + total;
    var allSel = (selected === total);
    document.getElementById('csSelectAllBtn').textContent = allSel ? '取消全选' : '全选';
    var alreadyCached = Object.keys(_csChecked).filter(function(u) {
        return _csChecked[u] && _cacheStatus[u] === 'cached';
    }).length;
    var toDownload = selected - alreadyCached;
    document.getElementById('csSub').textContent =
        toDownload > 0 ? '将下载 ' + toDownload + ' 首（已缓存的自动跳过）' : '所选文件均已缓存';
}

function csToggleAll() {
    var selected = Object.keys(_csChecked).filter(function(u) { return _csChecked[u]; }).length;
    var total    = Object.keys(_csChecked).length;
    var toCheck  = (selected < total);
    Object.keys(_csChecked).forEach(function(u) { _csChecked[u] = toCheck; });
    document.getElementById('csList').querySelectorAll('input[type=checkbox]').forEach(function(cb) {
        cb.checked = toCheck;
    });
    _csUpdateCount();
}

function csConfirm() {
    var selectedUrls = Object.keys(_csChecked).filter(function(u) { return _csChecked[u]; });
    if (selectedUrls.length === 0) { showToast('请至少选择一首'); return; }
    closeCacheSelector();
    _doStartBatchCache(selectedUrls);
}

var _dlProgressEl = null;

function _showProgressBar() {
    _hideProgressBar();
    _dlProgressEl = document.createElement('div');
    _dlProgressEl.className = 'dl-progress-wrap';
    _dlProgressEl.id = 'dlProgressWrap';
    _dlProgressEl.innerHTML =
        '<div class="dl-progress-header">' +
            '<span class="dl-progress-label">⬇️ 缓存中</span>' +
            '<span class="dl-progress-count" id="dlProgressCount">0 / 0</span>' +
        '</div>' +
        '<div class="dl-progress-bar-bg">' +
            '<div class="dl-progress-bar-fill" id="dlProgressFill"></div>' +
        '</div>';
    var fileList = document.getElementById('fileList');
    if (fileList) fileList.insertBefore(_dlProgressEl, fileList.firstChild);
}

function _updateProgressBar(done, total) {
    var countEl = document.getElementById('dlProgressCount');
    var fillEl  = document.getElementById('dlProgressFill');
    var labelEl = _dlProgressEl && _dlProgressEl.querySelector('.dl-progress-label');
    if (countEl) countEl.textContent = done + ' / ' + total;
    if (fillEl)  fillEl.style.width  = (total > 0 ? Math.round(done / total * 100) : 0) + '%';
    if (labelEl && done === total) labelEl.textContent = '✅ 缓存完成';
}

function _hideProgressBar() {
    var old = document.getElementById('dlProgressWrap');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    _dlProgressEl = null;
}

function _doStartBatchCache(urls) {
    // 【v2.7.0·P1-3.3】批次令牌：新批次启动即令旧批次停止派发
    _batchSeq++;
    var batchId = _batchSeq;
    _downloadStartPath = currentPath;   // 仅展示用途
    var alreadyCached = urls.filter(function(u) { return _cacheStatus[u] === 'cached'; }).length;
    if (alreadyCached === urls.length) {
        // 【v2.9.8】全部已缓存不再直接 return：服务器上更新了字幕时，重点一次「离线缓存
        // 本页全集」就是最自然的同步入口 —— 在线且开了字幕则整批排进字幕校验队列
        //（借 SW 的 SWR 后台比对：有变化落盘+热替换，无变化零落盘），旧版提前 return
        // 根本走不到 _queueSubPrefetch
        if (_subEnabled && navigator.onLine !== false) {
            for (var si = 0; si < urls.length; si++) _queueSubPrefetch(urls[si]);
            showToast('所选音频已缓存 ✅，后台检查字幕更新');
        } else {
            showToast('所选文件全部已缓存 ✅');
        }
        return;
    }
    var toDownload = urls.length - alreadyCached;
    showToast('开始缓存 ' + toDownload + ' 首（3 路并行，大文件自动串行，切目录不中断）');

    // 【v2.7.0】WakeLock 跨批次共享：旧批次开启的锁由最新活跃批次统一回收，杜绝泄漏
    if (!isWakeLockEnabled && !_batchWakeLockOn) {
        _batchWakeLockOn = true;
        isWakeLockEnabled = true;
        _setWakeLockUI(true);
        _requestWakeLock(true);
    }
    if (!('wakeLock' in navigator)) noSleepV.play().catch(function(){}); // 老 iOS 用无声视频保活

    _showProgressBar();
    _updateProgressBar(0, toDownload);

    _batchDownload(urls, function(ok, fail, skipped, aborted) {
        if (batchId !== _batchSeq) return;   // 已被新批次取代：不动新批次的 UI 与锁
        if (aborted) {
            _hideProgressBar();
        } else {
            _updateProgressBar(toDownload, toDownload);
            setTimeout(_hideProgressBar, 2000);
            // 【v2.9.1】ok/fail 为本次真实下载结果；skipped 为此前已缓存自动跳过的数量
            var msg = '缓存完成：' + ok + ' 成功';
            if (fail > 0) msg += '，' + fail + ' 失败';
            if (skipped > 0) msg += '（' + skipped + ' 首此前已缓存）';
            showToast(msg);
        }
        if (_batchWakeLockOn) {
            _batchWakeLockOn = false;
            isWakeLockEnabled = false;
            _setWakeLockUI(false);
            if (wakeLockObj) { try { wakeLockObj.release(); } catch(e){} wakeLockObj = null; }
            noSleepV.pause();
        } else if (audio.paused && !isWakeLockEnabled) {
            noSleepV.pause();
        }
    }, function(doneSoFar, totalToDownload) {
        if (batchId !== _batchSeq) return;
        _updateProgressBar(doneSoFar, totalToDownload);
    }, batchId);
}

function _playFromCache(url, name) {
    var idx = -1;
    for (var i = 0; i < playList.length; i++) {
        if (playList[i].url === url) { idx = i; break; }
    }
    if (idx >= 0) {
        closeCacheManager();
        playTrack(idx);
        showToast('播放：' + name);
        return;
    }

    // 【v2.9.1】不在当前播放队列 → 以单曲队列完整接管会话状态。
    // 旧版只换 audio.src：currentTrackIndex 还指着旧队列 → 统计把时长记到旧曲目名下、
    // 锁屏显示旧歌名、❤️ 收藏进旧曲、播完按旧队列跳下一首
    _settleCurrentTrack();   // 【v2.9.5】先结算上一首（统计/断点归属正确），再接管队列
    _playSeq++;              // 【v2.9.5】本次播放请求令牌
    var seq = _playSeq;
    var track = { name: name || (String(url).split('/').pop() || '离线音频'), url: url, isAudio: true };
    playList = [track];
    currentTrackIndex = 0;
    if (playMode === 'shuffle') genShuffle();   // 【v2.9.3】重建随机序：旧队列的 shuffleOrder 残留会让"下一首"越界（playList 已换成单曲）
    _queueLabel = '离线缓存';
    _savePlayListCache();
    _sessionCounted = false;
    _sessionSec     = 0;
    resetAB();
    updateMediaSession(track);
    updateFavHeart();
    renderListHighlight();
    var savedTime = progressDB[url] || 0;   // 断点恢复（与 playTrack 一致）

    _latestPlayRequestUrl = url;
    _currentTrackOrigUrl = url;
    _revokeCurrentObjectUrl();
    _clearBookmarkDots();   // 【v2.9.5】旧曲书签点立即清除

    var doPlay = function(srcUrl) {
        if (seq !== _playSeq || _latestPlayRequestUrl !== url) return;   // 【v2.9.5】令牌 + URL 双保险
        _loadSubtitleForTrack(url, track.name);   // v2.6.0
        audio.src = (srcUrl.indexOf('blob:') === 0) ? srcUrl : _toNetworkUrl(srcUrl);   // v2.7.0：特殊字符安全
        _activeAudioOrigUrl = url;   // 【v2.9.6】audio.src 真正装载的曲目（saveProgress/saveSession 写入键）
        audio.playbackRate = playbackRate;
        var inner = document.getElementById('trackNameInner');
        if (inner) {
            inner.textContent = track.name;
            applyMarquee(inner);
        }
        setCompact(false);

        // 【v2.9.1】断点恢复须等元数据就绪（readyState>=1 才设 currentTime，Safari 才认）
        var _seekApplied = false;
        var cpHandler = function() {
            if (seq !== _playSeq || _latestPlayRequestUrl !== url) {
                audio.removeEventListener('canplay', cpHandler);
                audio.removeEventListener('loadedmetadata', cpHandler);
                return;
            }
            if (audio.readyState < 1) return;
            audio.removeEventListener('canplay', cpHandler);
            audio.removeEventListener('loadedmetadata', cpHandler);
            if (!_seekApplied && savedTime > 2 &&
                (!audio.duration || isNaN(audio.duration) || savedTime < audio.duration - 2)) {
                try { audio.currentTime = savedTime; } catch(e) {}
                if (document.visibilityState !== 'hidden') showToast('恢复进度: ' + fmtTime(savedTime));
            }
            _seekApplied = true;
            updateAudioInfo();
        };
        audio.addEventListener('canplay', cpHandler);
        audio.addEventListener('loadedmetadata', cpHandler);
        setTimeout(function() {
            if (_latestPlayRequestUrl === url) { try { startAudioInfoLoad(url); } catch(e) {} }
        }, 300);

        safePlay();
        closeCacheManager();
        showToast('离线播放：' + track.name);
    };

    // 离线空间点击的音频绝对在本地，直接生成 Blob URL
    _idbGet(url, function(buffer) {
        if (seq !== _playSeq) return;   // 【v2.9.5】期间已切歌：不再创建/覆盖 Blob URL（防泄漏）
        if (buffer && (buffer.size || buffer.byteLength) > 0) {   // v2.8.0：兼容 Blob 缓存
            var blob = new Blob([buffer], { type: _guessMime(url) });
            _currentObjectUrl = URL.createObjectURL(blob);
            doPlay(_currentObjectUrl);
        } else {
            doPlay(url);
        }
    });
}

function openCacheManager() {
    document.getElementById('cmOverlay').classList.add('open');
    document.getElementById('cmSheet').classList.add('open');
    _renderCacheList();
}

function closeCacheManager() {
    document.getElementById('cmOverlay').classList.remove('open');
    document.getElementById('cmSheet').classList.remove('open');
}

// v2.9.0：离线空间默认只显示音频文件 —— 字幕随音频自动管理（删除音频连带删除
// 同名字幕），正常使用无需关心字幕；万一有遗漏的字幕，点"显示所有文件"手动清理
var _cmShowAll = false;

function cmToggleShowAll() {
    _cmShowAll = !_cmShowAll;
    _renderCacheList();
}

function _renderCacheList() {
    var summary = document.getElementById('cmSummary');
    var list    = document.getElementById('cmList');
    var showBtn = document.getElementById('cmShowAllBtn');
    summary.textContent = '计算中…';
    list.innerHTML = '';

    _idbListAll(function(items) {
        var audioItems = items.filter(function(i) { return !i.isSub; });
        var subItems   = items.filter(function(i) { return !!i.isSub; });
        var shown      = _cmShowAll ? items : audioItems;

        if (showBtn) {
            if (subItems.length > 0) {
                showBtn.style.display = '';
                showBtn.textContent = _cmShowAll ? '🎧 仅显示音频'
                                                  : '📄 显示所有文件（含 ' + subItems.length + ' 个字幕）';
            } else {
                showBtn.style.display = 'none';
            }
        }

        if (shown.length === 0) {
            summary.textContent = subItems.length > 0 ? '暂无音频缓存' : '暂无离线缓存';
            list.innerHTML = '<div class="cm-empty">还没有缓存任何音频<br>在文件列表点击 ⬇️ 离线缓存 开始下载</div>';
            return;
        }

        var totalBytes = shown.reduce(function(s, i) { return s + i.size; }, 0);
        var totalMB    = (totalBytes / 1048576).toFixed(1);
        if (_cmShowAll) {
            summary.textContent = '共 ' + shown.length + ' 个文件（音频 ' + audioItems.length + ' · 字幕 ' + subItems.length + '），占用 ' + totalMB + ' MB';
        } else {
            summary.textContent = '共 ' + audioItems.length + ' 个音频，占用 ' + totalMB + ' MB' +
                (subItems.length > 0 ? '（另有 ' + subItems.length + ' 个字幕随音频自动管理）' : '');
        }

        var groups = {};
        shown.forEach(function(item) {
            try {
                var decoded = decodeURIComponent(item.url);
                var parts = decoded.replace(/^https?:\/\/[^\/]+\//, '').split('/');
                var folder = parts.length > 1 ? parts.slice(0, -1).join('/') : '根目录';
                var fname  = parts[parts.length - 1];
                if (!groups[folder]) groups[folder] = [];
                groups[folder].push({ url: item.url, name: fname, size: item.size, isSub: item.isSub });   // v2.9.0：isSub 透传（修复字幕行被当音频渲染的旧 bug）
            } catch(e) {
                if (!groups['其他']) groups['其他'] = [];
                groups['其他'].push({ url: item.url, name: item.url, size: item.size, isSub: item.isSub });
            }
        });

        Object.keys(groups).sort().forEach(function(folder) {
            var files    = groups[folder];
            var folderMB = (files.reduce(function(s,f){return s+f.size;},0)/1048576).toFixed(1);

            var header = document.createElement('div');
            header.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:10px 4px 4px;';
            var folderTitle = document.createElement('div');
            folderTitle.style.cssText = 'font-size:13px;font-weight:700;color:var(--ios-subtext);flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
            folderTitle.innerHTML = '📁 ' + escHtml(folder) + ' <span style="font-weight:400;">(' + folderMB + ' MB)</span>';
            var folderDelBtn = document.createElement('button');
            folderDelBtn.style.cssText = 'background:rgba(255,59,48,0.1);color:var(--ios-red);border:none;border-radius:6px;padding:4px 10px;font-size:12px;font-weight:600;cursor:pointer;flex-shrink:0;margin-left:8px;';
            folderDelBtn.textContent = '删除';
            (function(f) { folderDelBtn.onclick = function() { deleteFolderCache(f); }; })(folder);
            header.appendChild(folderTitle);
            header.appendChild(folderDelBtn);
            list.appendChild(header);

            files.forEach(function(f) {
                // v2.6.0：字幕条目 → 灰色小行（仅展示与删除）
                if (f.isSub) {
                    var srow = document.createElement('div');
                    srow.className = 'cm-item';
                    srow.dataset.url = f.url;
                    srow.innerHTML = '<span class="cm-play-icon" style="visibility:hidden">▶</span>' +
                        '<div class="cm-item-info"><div class="cm-item-name" style="font-size:12px;color:var(--ios-subtext)">📄 ' + escHtml(f.name) + '</div>' +
                        '<div class="cm-item-size">' + (f.size/1024).toFixed(0) + ' KB · 字幕</div></div>';
                    var sdel = document.createElement('button');
                    sdel.className = 'cm-del-btn';
                    sdel.textContent = '删除';
                    (function(u2) { sdel.onclick = function(e) { e.stopPropagation(); deleteSingleCache(u2); }; })(f.url);
                    srow.appendChild(sdel);
                    list.appendChild(srow);
                    return;
                }
                var item = document.createElement('div');
                item.className = 'cm-item playable';
                item.dataset.url = f.url;

                var playIcon = document.createElement('span');
                playIcon.className = 'cm-play-icon';
                playIcon.textContent = '▶';

                var infoDiv = document.createElement('div');
                infoDiv.className = 'cm-item-info';
                infoDiv.innerHTML =
                    '<div class="cm-item-name"><span class="marquee-inner">' + escHtml(f.name) + '</span></div>' +
                    '<div class="cm-item-size">' + (f.size/1048576).toFixed(2) + ' MB</div>';

                var fileDelBtn = document.createElement('button');
                fileDelBtn.className = 'cm-del-btn';
                fileDelBtn.textContent = '删除';
                (function(url, name) {
                    fileDelBtn.onclick = function(e) {
                        e.stopPropagation();
                        deleteSingleCache(url);
                    };
                    item.onclick = function() { _playFromCache(url, name); };
                })(f.url, f.name);

                item.appendChild(playIcon);
                item.appendChild(infoDiv);
                item.appendChild(fileDelBtn);
                list.appendChild(item);
            });
        });
    });
}

function deleteSingleCache(url) {
    // v2.9.0：按扩展名路由 —— 字幕条目走 subtitles store（旧版误删 audios store，
    // 字幕根本删不掉）；音频删除才连带清理同名字幕，字幕删除只删自己一个
    var fn = String(url).split('/').pop() || '';
    try { fn = decodeURIComponent(fn); } catch(e) {}
    var ext = (fn.indexOf('.') > -1 ? fn.split('.').pop() : '').toLowerCase();
    var isSub = SUBTITLE_EXTS.indexOf(ext) >= 0;
    var proceed = function() {
        _idbDeleteFromStore(isSub ? IDB_SUB_STORE : IDB_STORE, url, function() {
            delete _cacheStatus[url];
            delete _subTextCache[url];
            _notifySWCacheChange2(url, isSub);   // 【修复B4】删除后按类型同步失效 SW 内存缓存
            _refreshBadge(url);
            _renderCacheList();
            showToast('已删除缓存');
        });
    };
    // 【v2.9.1】先等同名字幕删完再删音频、再重绘列表：旧版两路异步并行，
    // 列表重绘常抢在字幕删除前 → "含 N 个字幕"计数残留已删条目
    if (!isSub) _deleteSiblingSubtitles(url, function() { proceed(); });
    else proceed();
}

function deleteFolderCache(folder) {
    if (!confirm('删除文件夹"' + folder + '"下的所有缓存（含同目录字幕）？')) return;
    _idbListAll(function(items) {
        var toDelete = items.filter(function(item) {
            try {
                var decoded = decodeURIComponent(item.url);
                var parts   = decoded.replace(/^https?:\/\/[^\/]+\//, '').split('/');
                var f       = parts.length > 1 ? parts.slice(0, -1).join('/') : '根目录';
                return f === folder;
            } catch(e) { return false; }
        });
        var done = 0;
        if (toDelete.length === 0) { _renderCacheList(); return; }
        toDelete.forEach(function(item) {
            // 【v2.7.0·P0-1.4】按条目类型分流：字幕走 subtitles store、音频走 audios store，
            // 并向 SW 发送对应的失效消息（此前字幕既删不掉又丢了体积记录 → “0 KB · 字幕”幽灵条目）
            var storeName = item.isSub ? IDB_SUB_STORE : IDB_STORE;
            _idbDeleteFromStore(storeName, item.url, function() {
                delete _cacheStatus[item.url];
                delete _subTextCache[item.url];
                _notifySWCacheChange2(item.url, item.isSub);
                _refreshBadge(item.url);
                done++;
                if (done === toDelete.length) {
                    _renderCacheList();
                    showToast('已删除 ' + done + ' 个缓存');
                }
            });
        });
    });
}

function clearAllCache() {
    if (!confirm('确定清空所有离线缓存？此操作不可恢复！')) return;
    // 【v2.9.8】字幕后台校验队列一并清空：刚批量缓存完时队列里可能还排着几十个待检字幕，
    // 不清的话 IDB 刚清完又被队列逐个跑一遍，把字幕字节重新写回 IDB（空间"清了又没清"）
    _subPrefetchQueue = [];
    if (_subPrefetchTimer) { clearTimeout(_subPrefetchTimer); _subPrefetchTimer = null; }
    _idbClear(function() {
        _cacheStatus = {};
        _subTextCache = {};    // 【v2.9.1】前端字幕内存缓存一并清空（旧版残留 → 重进 App 字幕"诈尸"）
        _dlProgress = {};      // 【v2.9.1】下载进度表残留一并清空
        _notifySWCacheChange(null); // 清空全部：SW 内存缓存一并失效
        _refreshAllBadges();
        _renderCacheList();
        showToast('已清空所有缓存');
        closeCacheManager();
    });
}

// 【v2.7.0·P1-3.2】页面 → SW：新音频缓存成功，同步维护 SW 的“已缓存键集合”
//（SW 据此对未缓存音频同步放行直连，对已缓存音频继续 IDB 合成）
function _notifySWAudioAdded(url) {
    try {
        if (navigator.serviceWorker && navigator.serviceWorker.controller) {
            navigator.serviceWorker.controller.postMessage({ type: 'cache-audio-added', url: url });
        }
    } catch(e) {}
}

// 【v2.7.0·P0-1.4】按类型发送失效消息：字幕条目发 invalidate-subtitle（联动 SW 字幕缓存与 IDB）
function _notifySWCacheChange2(url, isSub) {
    try {
        if (navigator.serviceWorker && navigator.serviceWorker.controller) {
            navigator.serviceWorker.controller.postMessage(
                url ? { type: isSub ? 'invalidate-subtitle' : 'invalidate-audio', url: url }
                    : { type: 'clear-audio-cache' }
            );
        }
    } catch(e) {}
}

// 页面 → SW：删除/清空离线缓存后，让 sw.js 同步丢弃内存缓存，防止返回旧数据
function _notifySWCacheChange(url) {
    try {
        if (navigator.serviceWorker && navigator.serviceWorker.controller) {
            navigator.serviceWorker.controller.postMessage(
                url ? { type: 'invalidate-audio', url: url } : { type: 'clear-audio-cache' }
            );
        }
    } catch(e) {}
}

var _PLAYLIST_CACHE_KEY = 'playlist_cache_v1';

function _savePlayListCache() {
    if (!playList || playList.length === 0) return;
    try {
        localStorage.setItem(_PLAYLIST_CACHE_KEY, JSON.stringify({
            path:  currentPath,
            label: _queueLabel,
            list:  playList,
            index: currentTrackIndex
        }));
    } catch(e) {}
}

function _restorePlayListCache() {
    try {
        var raw = localStorage.getItem(_PLAYLIST_CACHE_KEY);
        if (!raw) return;
        var data = JSON.parse(raw);
        if (data && data.list && data.list.length > 0) {
            playList = data.list;
            fileList = playList.slice();
            if (browseAudioList.length === 0) browseAudioList = playList.slice();
            if (currentTrackIndex < 0 && data.index >= 0) {
                currentTrackIndex = data.index;
            }
            console.log('[offline] playList/fileList 从缓存恢复，共', playList.length, '首');
        }
    } catch(e) {}
}

function escHtml(s) {
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
</script>

<script>
(function() {
    if (!('serviceWorker' in navigator)) return;
    var _swUpdateNotified = false;
    // 【v2.9.1】注册前先记录是否已有控制器：sw.js 的 clients.claim() 会让首次安装
    // 触发 controllerchange 时 controller 已非空，旧版仅靠 controller 判不住，
    // 新用户首次打开就误弹“播放器已更新，重启应用后生效”
    var hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('/sw.js', { scope: '/' })
        .then(function(reg) {
            console.log('[SW] 注册成功，scope:', reg.scope);
            reg.addEventListener('updatefound', function() {
                var newWorker = reg.installing;
                if (!newWorker) return;
                newWorker.addEventListener('statechange', function() {
                    if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                        showToast('发现新版本，正在准备…');
                    }
                });
            });
        })
        .catch(function(err) {
            console.warn('[SW] 注册失败（不影响正常使用）:', err);
        });
    // 【v2.7.0·P2-4.4】sw.js 采用 skipWaiting + clients.claim 立即接管：
    // controllerchange 时提示用户重启应用生效（与 SW 实际行为一致，不再误导“下次打开自动生效”）
    navigator.serviceWorker.addEventListener('controllerchange', function() {
        if (!hadController) return;   // 【v2.9.1】首次安装接管：无需提示
        if (_swUpdateNotified) return;                     // 防重复提示
        _swUpdateNotified = true;
        showToast('播放器已更新，重启应用后生效');
    });
    // 【v2.9.6】SW 字幕 SWR 广播：subtitle-updated → 清内存缓存、更新大小表、
    // 当前曲目正在用该字幕时静默热重载（见 _handleSWMessage）
    navigator.serviceWorker.addEventListener('message', function(ev) {
        try { _handleSWMessage(ev.data || {}); } catch (e) {}
    });
})();
</script>
</body>
</html>

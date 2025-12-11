// ==UserScript==
// @name         YouTube Pink Progress Bar Remover
// @namespace    https://github.com/IceCuBear/YtPinkBarRemover
// @author       IceCuBear
// @license      GNU AGPLv3
// @version      2025.12.11.2
// @description  Revert YouTube’s new pink progress accents back to classic red. Lightweight, resilient to SPA navigation.
// @downloadURL  https://raw.githubusercontent.com/IceCuBear/YtPinkBarRemover/refs/heads/main/YtPinkBarRemover.user.js
// @updateURL    https://raw.githubusercontent.com/IceCuBear/YtPinkBarRemover/refs/heads/main/YtPinkBarRemover.user.js
// @homepageURL  https://github.com/IceCuBear/YtPinkBarRemover
// @supportURL   https://github.com/IceCuBear/YtPinkBarRemover/issues
// @source       https://github.com/IceCuBear/YtPinkBarRemover
// @icon         https://www.youtube.com/favicon.ico
// @icon64       https://www.youtube.com/favicon.ico
// @run-at       document-start
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    ////////////////////////////////////////////////////////////////////////////
    // Overview
    // - YouTube introduced pink accents for the player progress bar and some
    //   UI swatches. This script restores the classic red using a small CSS
    //   stylesheet injected at document-start. It is resilient to SPA
    //   navigation and style removal.
    ////////////////////////////////////////////////////////////////////////////

    // Classic YouTube red. Feel free to tweak to taste.
    const RED = '#f00'; // #FF0000

    // A stable id so we can detect/reinsert our style if YT replaces <head>.
    const STYLE_ID = 'yt-pink-bar-remover-style';

    /**
     * Build the CSS that forces the red accents.
     * We scope the rules tightly to the YouTube player and known swatch classes.
     */
    function buildCSS() {
        return `
            /* Player progress (desktop + embed + theater) */
            .ytp-play-progress { background: ${RED} !important; }

            /* Some UI bits that may inherit the pink swatch in refreshed UIs */
            .ytp-cairo-refresh .ytp-swatch-background-color { background-color: ${RED} !important; }

            /* Hover/preview progress bar (thin line while scrubbing) */
            .ytp-hover-progress { background: ${RED}80 !important; }

            /* Scrubber (knob) accent ring can pick up brand color on some themes */
            .ytp-scrubber-button[aria-valuenow] { box-shadow: 0 0 0 2px ${RED} !important; }

            /* Shorts player progress (mobile and desktop shorts viewer) */
            ytd-reel-player-overlay-renderer .progress-bar-line { background-color: ${RED} !important; }
        `;
    }

    /**
     * Ensure our style tag exists in <head> with the latest CSS text.
     */
    function ensureStyle() {
        const head = document.head || document.querySelector('head');
        if (!head) return; // head not ready yet

        let el = document.getElementById(STYLE_ID);
        if (!el) {
            el = document.createElement('style');
            el.id = STYLE_ID;
            el.type = 'text/css';
            head.appendChild(el);
        }
        const nextCSS = buildCSS();
        if (el.textContent !== nextCSS) el.textContent = nextCSS;
    }

    /**
     * Observe <head> so if YouTube swaps it during SPA navigation or dynamic
     * theme updates, we re-insert our stylesheet.
     */
    function observeHead() {
        const head = document.head || document.querySelector('head');
        if (!head) return;
        const mo = new MutationObserver(() => ensureStyle());
        mo.observe(head, { childList: true, subtree: true });
    }

    /**
     * Wire into YouTube’s SPA events. These fire when navigating within the
     * same tab without full reload.
     */
    function hookSpaEvents() {
        document.addEventListener('yt-navigate-finish', ensureStyle, { passive: true });
        document.addEventListener('yt-page-data-fetched', ensureStyle, { passive: true });
    }

    // Bootstrap ASAP at document-start; delay only if <head> not yet present.
    if (document.head) {
        ensureStyle();
        observeHead();
        hookSpaEvents();
    } else {
        // Fallback: wait for DOMContentLoaded
        document.addEventListener('DOMContentLoaded', () => {
            ensureStyle();
            observeHead();
            hookSpaEvents();
        }, { once: true });
    }
})();
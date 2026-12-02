// ==UserScript==
// @name         JW Player 10s Forward Button
// @namespace    https://github.com/ilkersevli
// @version      0.3.0
// @description  Adds a 10-second forward button next to the JW Player rewind control with multiple XPath fallbacks.
// @author       ilkersevli
// @match        *://*/*
// @exclude      *://*.youtube.com/*
// @run-at       document-idle
// @grant        none
// @license      MIT
// ==/UserScript==

(function () {
  'use strict';

  const SEEK_SECONDS = 10;
  const POLL_INTERVAL_MS = 2000;
  const REWIND_XPATHS = [
    '/html/body/div/div[2]/div[13]/div[4]/div[2]/div[2]',
    '/html/body/div/div[2]/div[13]/div[4]/div[3]/div[2]'
  ];

  function getRewindButton() {
    for (const path of REWIND_XPATHS) {
      const button = document.evaluate(
        path,
        document,
        null,
        XPathResult.FIRST_ORDERED_NODE_TYPE,
        null
      ).singleNodeValue;

      if (button) {
        return button;
      }
    }
    return null;
  }

  function addForwardButton() {
    const rewindButton = getRewindButton();
    if (!rewindButton || !rewindButton.parentNode) return;

    // Buton zaten eklendiyse tekrar oluşturma
    if (rewindButton.parentNode.querySelector('.jw-icon-rewind.forward')) {
      return;
    }

    const forwardButton = rewindButton.cloneNode(true);
    forwardButton.classList.add('forward');
    forwardButton.setAttribute('aria-label', `${SEEK_SECONDS} Saniye ileri sar`);
    forwardButton.setAttribute('title', `+${SEEK_SECONDS}s`);

    const svgContainer = forwardButton.querySelector('.jw-icon.jw-icon-inline');
    if (svgContainer) {
      svgContainer.style.transform = 'scaleX(-1)';
    }

    rewindButton.parentNode.insertBefore(forwardButton, rewindButton.nextSibling);

    forwardButton.addEventListener('click', () => {
      const videoPlayer = document.querySelector('video');
      if (videoPlayer) {
        videoPlayer.currentTime += SEEK_SECONDS;
      }
    });
  }

  window.addEventListener('load', () => {
    addForwardButton();
    setInterval(addForwardButton, POLL_INTERVAL_MS);
  });
})();

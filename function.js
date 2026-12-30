/*
  function.js
  - Purpose: attach click handlers for page buttons.
  - Editing targets:
    * change redirect URLs below to update behavior
    * get-started-btn -> external URL
    * learn-more-btn  -> learnmore.html
*/

document.addEventListener('DOMContentLoaded', () => {
  const getStartedBtn = document.getElementById('get-started-btn');
  const learnMoreBtn = document.getElementById('learn-more-btn');
  const heroVideo = document.getElementById('hero-video');

  const openInNewTab = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  if (getStartedBtn) {
    getStartedBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openInNewTab('https://lyfjshsresearchvault.unaux.com/');
    });
  }

  if (learnMoreBtn) {
    learnMoreBtn.addEventListener('click', (e) => {
      e.preventDefault();
      open('learnmore.html');
    });
  }

  if (heroVideo) {
    heroVideo.pause();
    heroVideo.currentTime = 0;

    heroVideo.addEventListener('click', () => {
      if (heroVideo.paused) {
        heroVideo.play().catch(() => {});
      } else {
        heroVideo.pause();
      }
    });
  }
});


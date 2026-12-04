(() => {
  'use strict';

  const bootFlag = 'sevantoSwiperBooted';
  const root = document.documentElement;
  if (root.dataset[bootFlag] === 'true') return;
  root.dataset[bootFlag] = 'true';

  const moduleUrl = document.currentScript?.dataset.swiperModule;
  if (!moduleUrl) {
    delete root.dataset[bootFlag];
    console.error('[Sevanto] The Swiper lifecycle module URL is missing.');
    return;
  }

  import(moduleUrl)
    .then(({ initializeSwiperLifecycle }) => {
      initializeSwiperLifecycle(window.Swiper);
    })
    .catch((error) => {
      delete root.dataset[bootFlag];
      console.error('[Sevanto] Swiper component modules failed to load.', error);
    });
})();

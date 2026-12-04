import { mountSwiper, unmountSwiper } from './sevanto-swiper-component.js';

const COMPONENT_SELECTOR = '[data-sevanto-swiper]';

const forEachComponent = (scope, callback) => {
  if (!scope) return;
  if (scope.matches?.(COMPONENT_SELECTOR)) callback(scope);
  scope.querySelectorAll?.(COMPONENT_SELECTOR).forEach(callback);
};

export function initializeSwiperLifecycle(SwiperConstructor) {
  if (typeof SwiperConstructor !== 'function') {
    console.error('[Sevanto] Swiper vendor bundle was not available before initialization.');
    return;
  }

  const initialize = (scope = document) =>
    forEachComponent(scope, (element) => mountSwiper(element, SwiperConstructor));

  const destroy = (scope) =>
    forEachComponent(scope, unmountSwiper);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initialize(), { once: true });
  } else {
    initialize();
  }

  document.addEventListener('shopify:section:load', (event) => initialize(event.target));
  document.addEventListener('shopify:section:unload', (event) => destroy(event.target));
}

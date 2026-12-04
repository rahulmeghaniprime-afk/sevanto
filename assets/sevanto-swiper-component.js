import { createSwiperOptions } from './sevanto-swiper-config.js';
import { attachSwiperAutoplay } from './sevanto-swiper-autoplay.js';

const getSlides = (element) => {
  const wrapper = element.querySelector(':scope > .swiper-wrapper');
  return wrapper ? wrapper.querySelectorAll(':scope > .swiper-slide') : null;
};

export function mountSwiper(element, SwiperConstructor) {
  if (!element || element.swiper || typeof SwiperConstructor !== 'function') return null;

  const slides = getSlides(element);
  if (!slides || slides.length < 2) return null;

  try {
    const swiper = new SwiperConstructor(element, createSwiperOptions(element));
    element._sevantoSwiperAutoplayCleanup = attachSwiperAutoplay(swiper, element);
    return swiper;
  } catch (error) {
    console.error('[Sevanto] Could not initialize this Swiper component.', error);
    return null;
  }
}

export function unmountSwiper(element) {
  if (!element?.swiper) return;
  element._sevantoSwiperAutoplayCleanup?.();
  delete element._sevantoSwiperAutoplayCleanup;
  element.swiper.destroy(true, true);
}

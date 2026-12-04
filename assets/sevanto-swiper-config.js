const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

const readNumber = (value, fallback, minimum = 0) => {
  if (value === undefined || value === null || value === '') return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= minimum ? parsed : fallback;
};

const readSlidesPerView = (value, fallback) => {
  if (typeof value !== 'string' || value.trim() === '') return fallback;
  if (value.trim().toLowerCase() === 'auto') return 'auto';
  return readNumber(value, fallback, 0.1);
};

const findWithin = (scope, selector) => {
  if (!scope) return null;
  return scope.matches?.(selector) ? scope : scope.querySelector(selector);
};

const getControlScope = (element) =>
  element.closest('[data-swiper-component]') || element;

const getLabels = (element) => {
  const source = element.dataset;
  const labels = {
    containerRoleDescriptionMessage: source.swiperRoleDescription,
    itemRoleDescriptionMessage: source.swiperSlideRoleDescription,
    slideLabelMessage: source.swiperSlideLabel,
    prevSlideMessage: source.swiperPrevLabel,
    nextSlideMessage: source.swiperNextLabel,
    paginationBulletMessage: source.swiperBulletLabel,
  };

  return Object.fromEntries(
    Object.entries(labels).filter(([, value]) => typeof value === 'string' && value.trim() !== ''),
  );
};

const getBreakpoints = (element) => {
  const source = element.dataset;
  const breakpoints = {};
  const tabletSlides = readSlidesPerView(source.swiperSlidesTablet, null);
  const desktopSlides = readSlidesPerView(source.swiperSlidesDesktop, null);
  const tabletGap = readNumber(source.swiperGapTablet, null);
  const desktopGap = readNumber(source.swiperGapDesktop, null);

  if (tabletSlides !== null || tabletGap !== null) {
    breakpoints[750] = {};
    if (tabletSlides !== null) breakpoints[750].slidesPerView = tabletSlides;
    if (tabletGap !== null) breakpoints[750].spaceBetween = tabletGap;
  }

  if (desktopSlides !== null || desktopGap !== null) {
    breakpoints[990] = {};
    if (desktopSlides !== null) breakpoints[990].slidesPerView = desktopSlides;
    if (desktopGap !== null) breakpoints[990].spaceBetween = desktopGap;
  }

  return breakpoints;
};

export function createSwiperOptions(element) {
  const scope = getControlScope(element);
  const previousCandidate = findWithin(scope, '[data-swiper-prev]');
  const nextCandidate = findWithin(scope, '[data-swiper-next]');
  const previous = previousCandidate?.tagName === 'BUTTON' ? previousCandidate : null;
  const next = nextCandidate?.tagName === 'BUTTON' ? nextCandidate : null;
  const pagination = findWithin(scope, '[data-swiper-pagination]');
  const reducedMotion = window.matchMedia?.(REDUCED_MOTION_QUERY)?.matches === true;
  const motionDisabled = document.body?.dataset.motion === 'false';
  const breakpoints = getBreakpoints(element);

  const options = {
    slidesPerView: readSlidesPerView(element.dataset.swiperSlidesMobile, 1),
    spaceBetween: readNumber(element.dataset.swiperGap, 16),
    speed: reducedMotion || motionDisabled ? 0 : readNumber(element.dataset.swiperSpeed, 450),
    watchOverflow: true,
    resizeObserver: true,
    keyboard: {
      enabled: true,
      onlyInViewport: true,
    },
    a11y: {
      enabled: true,
      ...getLabels(element),
    },
  };


  if (Object.keys(breakpoints).length > 0) options.breakpoints = breakpoints;
  if (previous || next) {
    options.navigation = {};
    if (previous) options.navigation.prevEl = previous;
    if (next) options.navigation.nextEl = next;
  }
  if (pagination) {
    options.pagination = {
      el: pagination,
      clickable: true,
    };
  }
  if (element.dataset.swiperRewind === 'true') options.rewind = true;
  if (element.dataset.swiperGrab === 'true') options.grabCursor = true;
  if (element.dataset.swiperCentered === 'true') options.centeredSlides = true;

  return options;
}

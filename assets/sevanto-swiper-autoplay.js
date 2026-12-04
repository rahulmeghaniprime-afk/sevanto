const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export function attachSwiperAutoplay(swiper, element) {
  const scope = element.closest('[data-swiper-component]') || element;
  const toggle = scope.querySelector('[data-swiper-autoplay-toggle]');
  const autoplayEnabled = element.dataset.swiperAutoplay === 'true';

  if (!toggle || !autoplayEnabled || !swiper) return () => {};

  const delayValue = Number(element.dataset.swiperAutoplayDelay);
  const delay = Number.isFinite(delayValue) && delayValue >= 1000 ? delayValue : 5000;
  const announcer = document.getElementById('sr-announcer');
  const motionQuery = window.matchMedia?.(REDUCED_MOTION_QUERY);
  let timerId = null;
  let announceFrame = null;

  const state = {
    pointerPaused: false,
    focusPaused: false,
    reducedMotion: motionQuery?.matches === true,
    documentHidden: document.hidden,
    userPaused: false,
  };

  const motionBlocked = () => state.reducedMotion || document.body?.dataset.motion === 'false';
  const shouldPause = () => state.pointerPaused || state.focusPaused || state.reducedMotion || state.documentHidden || state.userPaused || motionBlocked();

  const updateSlides = () => {
    swiper.slides?.forEach((slide, index) => {
      const active = index === swiper.activeIndex;
      slide.setAttribute('aria-hidden', String(!active));
      slide.inert = !active;
    });
  };

  const announce = (message) => {
    if (!announcer || !message) return;
    if (announceFrame !== null) cancelAnimationFrame(announceFrame);
    announcer.textContent = '';
    announceFrame = requestAnimationFrame(() => {
      announcer.textContent = message;
      announceFrame = null;
    });
  };

  const stop = () => {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  };

  const start = () => {
    if (timerId !== null || shouldPause() || swiper.destroyed) return;
    timerId = window.setInterval(() => {
      if (!swiper.destroyed && !swiper.isEnd) {
        swiper.slideNext();
        return;
      }
      if (!swiper.destroyed) swiper.slideNext();
    }, delay);
  };

  const updateToggle = () => {
    const blocked = motionBlocked();
    const paused = shouldPause();
    toggle.disabled = blocked;
    toggle.dataset.state = paused ? 'paused' : 'running';
    toggle.setAttribute('aria-label', blocked
      ? toggle.dataset.swiperMotionDisabledLabel
      : paused
        ? toggle.dataset.swiperPlayLabel
        : toggle.dataset.swiperPauseLabel);
  };

  const sync = () => {
    if (shouldPause()) stop();
    else start();

    swiper.wrapperEl?.setAttribute('aria-live', shouldPause() ? 'polite' : 'off');
    updateSlides();
    updateToggle();
  };

  const onPointerEnter = () => {
    state.pointerPaused = true;
    sync();
  };

  const onPointerLeave = () => {
    state.pointerPaused = false;
    sync();
  };

  const onFocusIn = () => {
    state.focusPaused = true;
    sync();
  };

  const onFocusOut = (event) => {
    if (!element.contains(event.relatedTarget)) {
      state.focusPaused = false;
      sync();
    }
  };

  const onVisibilityChange = () => {
    state.documentHidden = document.hidden;
    sync();
  };

  const onMotionChange = (event) => {
    state.reducedMotion = event.matches;
    sync();
  };

  const onToggle = () => {
    state.userPaused = !state.userPaused;
    sync();
    announce(toggle.dataset[state.userPaused ? 'swiperPauseAnnouncement' : 'swiperPlayAnnouncement']);
  };

  element.addEventListener('pointerenter', onPointerEnter);
  element.addEventListener('pointerleave', onPointerLeave);
  element.addEventListener('focusin', onFocusIn);
  element.addEventListener('focusout', onFocusOut);
  document.addEventListener('visibilitychange', onVisibilityChange);
  toggle.addEventListener('click', onToggle);
  motionQuery?.addEventListener?.('change', onMotionChange);
  swiper.on('slideChange', updateSlides);
  swiper.on('transitionEnd', updateSlides);

  updateSlides();
  sync();

  return () => {
    stop();
    element.removeEventListener('pointerenter', onPointerEnter);
    element.removeEventListener('pointerleave', onPointerLeave);
    element.removeEventListener('focusin', onFocusIn);
    element.removeEventListener('focusout', onFocusOut);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    toggle.removeEventListener('click', onToggle);
    motionQuery?.removeEventListener?.('change', onMotionChange);
    swiper.off('slideChange', updateSlides);
    swiper.off('transitionEnd', updateSlides);
    if (announceFrame !== null) cancelAnimationFrame(announceFrame);
  };
}

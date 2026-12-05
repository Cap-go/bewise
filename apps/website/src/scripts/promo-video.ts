// The promo video only downloads once it is near the viewport, pauses when it
// scrolls away, and never starts by itself for people who prefer reduced motion.
const video = document.querySelector<HTMLVideoElement>('[data-promo-video]')
const toggle = document.querySelector<HTMLButtonElement>('[data-promo-toggle]')

if (video && toggle) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const portrait = window.matchMedia('(max-width: 767px)')
  // What the visitor asked for with the button; 'auto' follows the motion preference live.
  let intent: 'auto' | 'play' | 'pause' = 'auto'
  let inView = false
  const shouldAutoplay = () => intent === 'play' || (intent === 'auto' && !reduceMotion.matches)

  // Set from JS so each device fetches only the poster for the cut it plays.
  video.poster = (portrait.matches ? video.dataset.posterPortrait : video.dataset.poster) ?? ''

  const sync = () => {
    const playing = !video.paused
    toggle.setAttribute('aria-label', playing ? 'Pause video' : 'Play video')
    toggle.querySelector('[data-icon="play"]')?.classList.toggle('hidden', playing)
    toggle.querySelector('[data-icon="pause"]')?.classList.toggle('hidden', !playing)
  }
  video.addEventListener('play', sync)
  video.addEventListener('pause', sync)

  toggle.addEventListener('click', () => {
    if (video.paused) {
      intent = 'play'
      void video.play().catch(() => {})
    }
    else {
      intent = 'pause'
      video.pause()
    }
  })

  // Follow the motion preference live unless the visitor chose with the button.
  reduceMotion.addEventListener('change', () => {
    if (intent !== 'auto')
      return
    if (reduceMotion.matches)
      video.pause()
    else if (inView)
      void video.play().catch(() => {})
  })

  new IntersectionObserver(([entry]) => {
    inView = !!entry?.isIntersecting
    if (inView) {
      if (shouldAutoplay())
        void video.play().catch(() => {})
    }
    else if (!video.paused) {
      video.pause()
    }
  }, { rootMargin: '200px 0px' }).observe(video)
}

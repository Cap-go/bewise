// The promo video only downloads once it is near the viewport, pauses when it
// scrolls away, and never starts by itself for people who prefer reduced motion.
const video = document.querySelector<HTMLVideoElement>('[data-promo-video]')
const toggle = document.querySelector<HTMLButtonElement>('[data-promo-toggle]')

if (video && toggle) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const portrait = window.matchMedia('(max-width: 767px)')
  let userPaused = reduceMotion.matches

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
      userPaused = false
      void video.play().catch(() => {})
    }
    else {
      userPaused = true
      video.pause()
    }
  })

  new IntersectionObserver(([entry]) => {
    if (entry?.isIntersecting) {
      if (!userPaused)
        void video.play().catch(() => {})
    }
    else if (!video.paused) {
      video.pause()
    }
  }, { rootMargin: '200px 0px' }).observe(video)
}

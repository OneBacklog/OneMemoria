export default defineNuxtPlugin(() => {
  // Height left for overlays once the on-screen keyboard is open. Pinch zoom also shrinks the visual
  // viewport, so multiply by the scale to undo it; otherwise overlays stop covering the page.
  const setViewportHeight = () => {
    const vv = window.visualViewport
    const height = vv ? Math.round(vv.height * vv.scale) : window.innerHeight
    document.documentElement.style.setProperty('--app-vh', `${height}px`)
  }

  setViewportHeight()
  window.addEventListener('resize', setViewportHeight, { passive: true })
  window.addEventListener('orientationchange', setViewportHeight, { passive: true })
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', setViewportHeight, { passive: true })
    window.visualViewport.addEventListener('scroll', setViewportHeight, { passive: true })
  }
})

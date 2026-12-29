const LONG_PRESS_MS = 500
/** A finger that moves further than this (px) is scrolling, not pressing */
const MOVE_TOLERANCE_PX = 10

/**
 * Touch handlers (for `v-on`) that open a context menu on long press on iOS.
 * Other platforms fire a native `contextmenu` event for this, so there they do nothing.
 */
export const useLongPress = (onLongPress: (point: { clientX: number; clientY: number }) => void) => {
  let timer: ReturnType<typeof setTimeout> | undefined
  let start = { clientX: 0, clientY: 0 }
  let fired = false

  const cancel = () => clearTimeout(timer)

  const touchstart = (e: TouchEvent) => {
    cancel()
    fired = false
    // Only WebKit on iOS supports this property
    if (e.touches.length !== 1 || !CSS.supports('-webkit-touch-callout', 'none')) return
    const { clientX, clientY } = e.touches[0]!
    start = { clientX, clientY }
    timer = setTimeout(() => {
      fired = true
      onLongPress(start)
    }, LONG_PRESS_MS)
  }

  const touchmove = (e: TouchEvent) => {
    const touch = e.touches[0]
    if (touch && Math.hypot(touch.clientX - start.clientX, touch.clientY - start.clientY) > MOVE_TOLERANCE_PX) cancel()
  }

  const touchend = (e: TouchEvent) => {
    cancel()
    // Lifting the finger must not also count as a tap on the card
    if (fired) e.preventDefault()
  }

  onUnmounted(cancel)

  return { touchstart, touchmove, touchend, touchcancel: cancel }
}

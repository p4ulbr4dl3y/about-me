import '@testing-library/jest-dom/vitest'

// jsdom lacks IntersectionObserver used by RevealSection
class IntersectionObserverMock {
  private callback: IntersectionObserverCallback
  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback
  }
  observe(target: Element) {
    this.callback(
      [{ isIntersecting: true, target } as IntersectionObserverEntry],
      this as unknown as IntersectionObserver,
    )
  }
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
}
// @ts-expect-error assign mock to global
globalThis.IntersectionObserver = IntersectionObserverMock

// scrollIntoView not implemented in jsdom
Element.prototype.scrollIntoView = () => {}

// jsdom lacks requestAnimationFrame in some versions
if (!window.requestAnimationFrame) {
  window.requestAnimationFrame = (cb: FrameRequestCallback) => setTimeout(() => cb(Date.now()), 0)
  window.cancelAnimationFrame = (id: number) => clearTimeout(id)
}

// jsdom lacks scrollTo
window.scrollTo = () => {}

// Silence the jsdom "getContext is not implemented" noise from axe-core
HTMLCanvasElement.prototype.getContext = (() => null) as typeof HTMLCanvasElement.prototype.getContext

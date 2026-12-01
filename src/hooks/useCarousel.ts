import { useRef, useState, useSyncExternalStore } from 'react'

function subscribe(callback: () => void) {
  window.addEventListener('resize', callback)
  return () => window.removeEventListener('resize', callback)
}

function getWidth() {
  return window.innerWidth
}

// Mỗi lần chuyển là một nhóm, giống cách scrollTo của template gốc.
export function useCarousel<T>(items: T[], kind: 'brand' | 'product') {
  const width = useSyncExternalStore(subscribe, getWidth, () => 1200)
  const size = kind === 'brand'
    ? width > 910 ? 6 : width > 767 ? 4 : width > 365 ? 3 : 2
    : width > 767 ? 3 : 1
  const pages = Array.from({ length: Math.ceil(items.length / size) }, (_, i) =>
    items.slice(i * size, (i + 1) * size))
  const track = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ size, page: 0 })
  const page = position.size === size
    ? Math.max(0, Math.min(position.page, pages.length - 1)) : 0

  function onScroll() {
    const element = track.current
    if (!element || !element.clientWidth) return
    const next = Math.max(0, Math.min(pages.length - 1, Math.round(element.scrollLeft / element.clientWidth)))
    setPosition(old => old.size === size && old.page === next ? old : { size, page: next })
  }

  function step(direction: number) {
    const element = track.current
    if (!element || pages.length < 2) return
    const next = (page + direction + pages.length) % pages.length
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    element.scrollTo({ left: next * element.clientWidth, behavior: reduce || Math.abs(next - page) > 1 ? 'instant' : 'smooth' })
  }

  return { size, pages, page, track, onScroll, step }
}

import { useLayoutEffect } from 'react'

// The blocks that fade in as a whole: every section except the Hero and the Timeline
// (which is split in its own parts), each milestone except the first (which rises in on
// load, see the "Motion" section in index.css) and the layout breaker.
const SELECTOR =
  '.page-stack > section:not(.hero, .timeline), .timeline-item:not(.timeline-item--first), .timeline-break'

// Scroll reveal: each matching block starts hidden (.reveal) and gets .is-revealed
// once, when it crosses a line 70% of the way down the viewport, so it fades in a single
// time and never again. A MutationObserver also catches content added later (Moments).
export default function useReveal() {
  useLayoutEffect(() => {
    const main = document.querySelector('main')
    if (!main) return

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Fully above the viewport (e.g. after jumping to a #section): reveal it too.
          if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
            entry.target.classList.add('is-revealed')
            io.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -30% 0px' },
    )

    const scan = () => {
      main.querySelectorAll(SELECTOR).forEach((el) => {
        if (el.classList.contains('reveal')) return
        el.classList.add('reveal')
        io.observe(el)
      })
    }

    scan()
    const mutations = new MutationObserver(scan)
    mutations.observe(main, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mutations.disconnect()
    }
  }, [])
}

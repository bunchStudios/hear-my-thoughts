"use client"

import { useEffect, useRef, useState } from "react"

/** True once the element has entered the viewport (fires once). */
export function useInView<T extends Element>(options: IntersectionObserverInit = { rootMargin: "0px 0px -15% 0px" }) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || inView) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true)
        io.disconnect()
      }
    }, options)
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView])
  return { ref, inView }
}

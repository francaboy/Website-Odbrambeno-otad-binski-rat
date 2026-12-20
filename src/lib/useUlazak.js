import { useEffect, useRef, useState } from 'react'

// Mali hook: vraća true kad element prvi put uđe u ekran (za animacije pri skrolu).
export function useUlazak(opcije = { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }) {
  const ref = useRef(null)
  const [vidljiv, setVidljiv] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || vidljiv) return
    if (!('IntersectionObserver' in window)) {
      setVidljiv(true)
      return
    }
    const io = new IntersectionObserver(([unos]) => {
      if (unos.isIntersecting) {
        setVidljiv(true)
        io.disconnect()
      }
    }, opcije)
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vidljiv])

  return [ref, vidljiv]
}

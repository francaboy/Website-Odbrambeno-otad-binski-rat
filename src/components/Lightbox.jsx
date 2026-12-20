import { useCallback, useEffect, useRef } from 'react'
import { slika } from '../lib/slika.js'

export default function Lightbox({ slike, indeks, setIndeks, zatvori }) {
  const ukupno = slike.length
  const trenutna = slike[indeks]
  const dodir = useRef(null)
  const zatvoriDugme = useRef(null)

  const sljedeca = useCallback(() => setIndeks((i) => (i + 1) % ukupno), [ukupno, setIndeks])
  const prethodna = useCallback(() => setIndeks((i) => (i - 1 + ukupno) % ukupno), [ukupno, setIndeks])

  // tastatura + zaključan skrol
  useEffect(() => {
    const naTipku = (e) => {
      if (e.key === 'Escape') zatvori()
      if (e.key === 'ArrowRight') sljedeca()
      if (e.key === 'ArrowLeft') prethodna()
    }
    const staroPrelivanje = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', naTipku)
    zatvoriDugme.current?.focus()
    return () => {
      document.body.style.overflow = staroPrelivanje
      window.removeEventListener('keydown', naTipku)
    }
  }, [zatvori, sljedeca, prethodna])

  // unaprijed učitaj susjedne slike da listanje bude glatko
  useEffect(() => {
    ;[1, -1].forEach((pomak) => {
      const s = slike[(indeks + pomak + ukupno) % ukupno]
      if (!s) return
      const img = new Image()
      img.referrerPolicy = 'no-referrer'
      img.src = slika(s.src)
    })
  }, [indeks, slike, ukupno])

  // swipe na telefonu
  const pocetak = (e) => {
    dodir.current = e.touches[0].clientX
  }
  const kraj = (e) => {
    if (dodir.current === null) return
    const razlika = e.changedTouches[0].clientX - dodir.current
    if (Math.abs(razlika) > 50) (razlika < 0 ? sljedeca : prethodna)()
    dodir.current = null
  }

  if (!trenutna) return null

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Преглед фотографија"
      onClick={(e) => e.target === e.currentTarget && zatvori()}
    >
      <div className="lightbox__vrh">
        <span className="lightbox__brojac">
          {String(indeks + 1).padStart(2, '0')} <i>/</i> {String(ukupno).padStart(2, '0')}
        </span>
        <button ref={zatvoriDugme} className="lightbox__zatvori" onClick={zatvori} aria-label="Затвори">
          Затвори
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
      </div>

      <figure className="lightbox__figura" onTouchStart={pocetak} onTouchEnd={kraj}>
        <img
          key={trenutna.id}
          src={slika(trenutna.src)}
          alt={trenutna.opis}
          referrerPolicy="no-referrer"
        />
        <figcaption className="lightbox__opis">
          <p>{trenutna.opis}</p>
          <a href={trenutna.link} target="_blank" rel="noopener noreferrer">
            Извор: {trenutna.izvor}
          </a>
        </figcaption>
      </figure>

      <button className="lightbox__strelica lightbox__strelica--lijevo" onClick={prethodna} aria-label="Претходна фотографија">
        <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
          <path d="M18 4L8 14l10 10" stroke="currentColor" strokeWidth="1.6" fill="none" />
        </svg>
      </button>
      <button className="lightbox__strelica lightbox__strelica--desno" onClick={sljedeca} aria-label="Сљедећа фотографија">
        <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
          <path d="M10 4l10 10-10 10" stroke="currentColor" strokeWidth="1.6" fill="none" />
        </svg>
      </button>
    </div>
  )
}

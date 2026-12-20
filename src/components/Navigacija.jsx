import { useEffect, useState } from 'react'
import Ocilo from './Ocilo.jsx'

const linkovi = [
  { href: '#pocetna', tekst: 'Почетна' },
  { href: '#uvod', tekst: 'О пројекту' },
  { href: '#hronologija', tekst: 'Хронологија' },
  { href: '#galerija', tekst: 'Галерија' }
]

export default function Navigacija() {
  const [skrolovano, setSkrolovano] = useState(false)
  const [otvoren, setOtvoren] = useState(false)

  useEffect(() => {
    const onScroll = () => setSkrolovano(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // zaključaj skrol dok je mobilni meni otvoren
  useEffect(() => {
    document.body.style.overflow = otvoren ? 'hidden' : ''
  }, [otvoren])

  return (
    <header className={'nav' + (skrolovano ? ' nav--puna' : '') + (otvoren ? ' nav--otvorena' : '')}>
      <div className="nav__unutra">
        <a href="#pocetna" className="nav__znak" onClick={() => setOtvoren(false)}>
          <Ocilo visina={34} />
          <span>
            Чувајмо културу <b>сјећања</b>
          </span>
        </a>

        <nav className="nav__linkovi" aria-label="Главна навигација">
          {linkovi.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOtvoren(false)}>
              {l.tekst}
            </a>
          ))}
        </nav>

        <button
          className="nav__burger"
          aria-label={otvoren ? 'Затвори мени' : 'Отвори мени'}
          aria-expanded={otvoren}
          onClick={() => setOtvoren((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

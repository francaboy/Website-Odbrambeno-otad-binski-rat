import { useState } from 'react'
import { dogadjaji } from '../data/dogadjaji.js'
import { slika } from '../lib/slika.js'
import { useUlazak } from '../lib/useUlazak.js'

function Dogadjaj({ d, redni }) {
  const [ref, vidljiv] = useUlazak()
  const [greska, setGreska] = useState(false)
  const strana = redni % 2 === 0 ? 'lijevo' : 'desno'

  return (
    <li ref={ref} className={`dog dog--${strana}` + (vidljiv ? ' je-vidljiv' : '')}>
      <span className="dog__tacka" aria-hidden="true" />

      <div className="dog__tekst">
        <p className="dog__datum">
          <span className="dog__rb">{String(redni + 1).padStart(2, '0')}</span>
          {d.datum}
        </p>
        <h3 className="dog__naslov">{d.naslov}</h3>
        <p className="dog__opis">{d.tekst}</p>
      </div>

      {!greska && (
        <figure className="dog__slika">
          <div className="dog__ram">
            <img
              src={slika(d.slika.src)}
              alt={d.slika.opis}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setGreska(true)}
            />
          </div>
          <figcaption>
            {d.slika.opis}
            <a href={d.slika.link} target="_blank" rel="noopener noreferrer">
              {d.slika.izvor}
            </a>
          </figcaption>
        </figure>
      )}
    </li>
  )
}

export default function Hronologija() {
  // godina se ispisuje samo kad se promijeni u odnosu na prethodni događaj
  let prethodna = null

  return (
    <section id="hronologija" className="hronologija">
      <div className="omotac">
        <header className="sekcija-zaglavlje sekcija-zaglavlje--centar">
          <p className="oznaka oznaka--svijetla">02 — Хронологија</p>
          <h2>
            Од проглашења Републике
            <br />
            до егзодуса из Сарајева
          </h2>
          <p className="sekcija-zaglavlje__uvod">
            Тринаест датума који су обиљежили ратне године. Свака година имала је своја
            ратишта, своје губитке и своје мале побједе над страхом.
          </p>
        </header>

        <ol className="vremenska-linija">
          {dogadjaji.map((d, i) => {
            const novaGodina = d.godina !== prethodna
            prethodna = d.godina
            return (
              <FragmentGodina key={d.id} godina={novaGodina ? d.godina : null}>
                <Dogadjaj d={d} redni={i} />
              </FragmentGodina>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

function FragmentGodina({ godina, children }) {
  return (
    <>
      {godina && (
        <li className="vremenska-linija__godina" aria-hidden="true">
          <span>{godina}</span>
        </li>
      )}
      {children}
    </>
  )
}

import { useMemo, useState } from 'react'
import { galerija, kategorije } from '../data/galerija.js'
import { slika } from '../lib/slika.js'
import Lightbox from './Lightbox.jsx'

export default function Galerija() {
  const [filter, setFilter] = useState('sve')
  const [otvorena, setOtvorena] = useState(null) // indeks u filtriranoj listi
  const [pokvarene, setPokvarene] = useState(() => new Set())

  const prikaz = useMemo(
    () =>
      galerija.filter(
        (s) => (filter === 'sve' || s.kategorija === filter) && !pokvarene.has(s.id)
      ),
    [filter, pokvarene]
  )

  const brojPo = (k) =>
    galerija.filter((s) => (k === 'sve' || s.kategorija === k) && !pokvarene.has(s.id)).length

  // ako neka slika ne može da se učita, sklanjamo je iz galerije (i iz lightboxa)
  const oznaciPokvarenu = (id) =>
    setPokvarene((stare) => {
      const nove = new Set(stare)
      nove.add(id)
      return nove
    })

  return (
    <section id="galerija" className="galerija">
      <div className="omotac">
        <header className="sekcija-zaglavlje sekcija-zaglavlje--centar sekcija-zaglavlje--galerija">
          <div>
            <p className="oznaka">03 — Галерија</p>
            <h2>Лица и мјеста једног рата</h2>
          </div>
          <p className="sekcija-zaglavlje__uvod">
            Фотографије из ратних албума бригада, са колона избјеглица и са мјеста гдје данас
            палимо свијеће. Кликните на фотографију за преглед у пуној величини.
          </p>
        </header>

        <div className="filteri" role="tablist" aria-label="Филтер галерије">
          {kategorije.map((k) => (
            <button
              key={k.kljuc}
              role="tab"
              aria-selected={filter === k.kljuc}
              className={'filter' + (filter === k.kljuc ? ' filter--aktivan' : '')}
              onClick={() => setFilter(k.kljuc)}
            >
              {k.naziv}
              <sup>{brojPo(k.kljuc)}</sup>
            </button>
          ))}
        </div>

        <ul className="mreza">
          {prikaz.map((s, i) => (
            <li key={s.id} className="mreza__stavka">
              <button className="kartica" onClick={() => setOtvorena(i)}>
                <img
                  src={slika(s.src)}
                  alt={s.opis}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => oznaciPokvarenu(s.id)}
                />
                <span className="kartica__broj">{s.id.replace('g', '№ ')}</span>
                <span className="kartica__opis">{s.opis}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {otvorena !== null && prikaz[otvorena] && (
        <Lightbox
          slike={prikaz}
          indeks={otvorena}
          setIndeks={setOtvorena}
          zatvori={() => setOtvorena(null)}
        />
      )}
    </section>
  )
}

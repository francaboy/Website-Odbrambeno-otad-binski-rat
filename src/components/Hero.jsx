import { slika } from '../lib/slika.js'

const HERO_SLIKA = 'https://lpbr-prnjavor.info/wp-content/uploads/2020/11/1.lpb-IKM-scaled.jpg'

const godine = ['1992', '1993', '1994', '1995', '1996']

export default function Hero() {
  return (
    <section id="pocetna" className="hero">
      <div className="hero__foto" style={{ backgroundImage: `url("${slika(HERO_SLIKA)}")` }} />
      <div className="hero__zrno" aria-hidden="true" />
      <div className="hero__trobojka" aria-hidden="true">
        <i /><i /><i />
      </div>

      <div className="hero__sadrzaj">
        <p className="hero__nadnaslov">
          <span>Пројекат</span> Његовање успомене на Одбрамбено-отаџбински рат
        </p>

        <h1 className="hero__naslov">
          <span className="red red--1">Чувајмо</span>
          <span className="red red--2">културу</span>
          <span className="red red--3">сјећања</span>
        </h1>

        <p className="hero__podnaslov">
          Да имена не изблиједе. Да мјеста страдања не зарасту у коров.
          Да они који долазе знају по коју цијену је сачувано огњиште.
        </p>

        <div className="hero__akcije">
          <a href="#hronologija" className="dugme dugme--puno">Хронологија рата</a>
          <a href="#galerija" className="dugme">Погледај галерију</a>
        </div>
      </div>

      <div className="hero__dno">
        <ol className="hero__godine">
          {godine.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ol>
        <p className="hero__potpis">
          Истурено командно мјесто, Озрен 1994. — архива 1. лпбр Прњавор
        </p>
        <a href="#uvod" className="hero__strelica" aria-label="Помјери на увод">
          <span>Даље</span>
          <svg width="14" height="22" viewBox="0 0 14 22" aria-hidden="true">
            <path d="M7 0v20M1 14l6 6 6-6" stroke="currentColor" strokeWidth="1.5" fill="none" />
          </svg>
        </a>
      </div>
    </section>
  )
}

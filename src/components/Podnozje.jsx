import Ocilo from './Ocilo.jsx'

const izvoriFotografija = [
  'Архива 1. лаке пјешадијске бригаде Прњавор',
  'Радио Слободна Европа',
  'Култура сјећања (kulturasjecanja.org)',
  'РТРС, „Глас Српске“, „Политика“',
  'и други извори наведени уз сваку фотографију'
]

export default function Podnozje() {
  const godina = new Date().getFullYear()

  return (
    <footer className="podnozje">
      <div className="podnozje__svijeca omotac">
        <Ocilo visina={92} className="podnozje__ocilo" naslov="Српски крст са оцилима" />
        <p className="podnozje__poruka">
          <span className="podnozje__red">Вјечна слава и хвала</span>
          <span className="podnozje__red">
            <span>погинулим борцима</span> <span>и свим жртвама</span>
          </span>
          <span className="podnozje__red podnozje__red--cijeli">Одбрамбено-отаџбинског рата.</span>
        </p>
      </div>

      <div className="omotac podnozje__mreza">
        <div>
          <h4>Пројекат</h4>
          <p>
            „Чувајмо културу сјећања – његовање успомене на Одбрамбено-отаџбински рат“.
            Некомерцијални пројекат очувања историјског памћења.
          </p>
        </div>

        <div>
          <h4>Садржај</h4>
          <ul>
            <li><a href="#pocetna">Почетна</a></li>
            <li><a href="#uvod">О пројекту</a></li>
            <li><a href="#hronologija">Хронологија</a></li>
            <li><a href="#galerija">Галерија</a></li>
          </ul>
        </div>

        <div>
          <h4>Фотографије</h4>
          <ul className="podnozje__izvori">
            {izvoriFotografija.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <p className="podnozje__prava">Ауторска права припадају ауторима фотографија.</p>
        </div>
      </div>

      <div className="podnozje__dno">
        <div className="omotac podnozje__dno-unutra">
          <span>© {godina} Чувајмо културу сјећања</span>
          <span className="podnozje__trobojka" aria-hidden="true"><i /><i /><i /></span>
          <a
            className="podnozje__autor"
            href="https://www.linkedin.com/company/francatech"
            target="_blank"
            rel="noopener noreferrer"
          >
            Дизајн и израда: <b>FrancaTech</b>
          </a>
        </div>
      </div>
    </footer>
  )
}

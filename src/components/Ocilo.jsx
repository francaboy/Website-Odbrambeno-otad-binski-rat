// Српски крст са четири оцила (ССС С) на црвеном штиту.
// Путање преузете из Serbian_Cross.svg; <symbol>/<use> су развијени у обичне <g>
// да не би било дуплих id-ева кад се грб користи више пута на страници.

const OCILO =
  'M50.464,64.955V-64.956C22.143-72.561-46.82-100.027-50.409-39.811C-52.068-11.976-15.865,6.386-6.102-18.202C-1.481-29.839-6.515-38.08-13.32-40.74c-7.354-2.87-14.651,3.071-12.701,11.926C-55.336-44.129,0.17-76.65,25.235-34.326C32.533-22.001,12.914-9.151,12.889-0.01c-0.025,9.142,19.275,22.827,12.346,34.331c-25.378,42.123-80.571,9.809-51.256-5.51c-1.95,8.854,5.346,14.796,12.701,11.924C-6.514,38.078-1.481,29.836-6.102,18.2c-9.763-24.591-45.965-6.229-44.307,21.607C-46.819,100.027,22.144,72.561,50.464,64.955L50.464,64.955z'

const POLOZAJI = [
  'matrix(1 0 0 -1 99 121.5)',
  'matrix(1 0 0 -1 99 419)',
  'matrix(-1 0 0 -1 352 121.5)',
  'matrix(-1 0 0 -1 352 419)'
]

const STIT = 'M3.5,3.5v371c0,122.607,99.393,222,222,222c122.607,0,222-99.393,222-222V3.5H3.5z'

export default function Ocilo({ visina = 32, className = '', naslov }) {
  return (
    <svg
      className={className}
      height={visina}
      width={(visina * 451) / 600}
      viewBox="0 0 451 600"
      role={naslov ? 'img' : undefined}
      aria-label={naslov}
      aria-hidden={naslov ? undefined : 'true'}
      focusable="false"
    >
      <path fill="#C6363C" d={STIT} />
      <path fill="none" stroke="#21231E" strokeWidth="96" d="M4,270.5h443 M225.5,4V594" />
      <path fill="none" stroke="#FFF" strokeWidth="88" d="M4,270.5h443 M225.5,4V594" />
      <path fill="none" stroke="#21231E" strokeWidth="8" d={STIT} />
      {POLOZAJI.map((t) => (
        <g key={t} transform={t}>
          <path fill="#FFF" stroke="#21231E" strokeWidth="4" strokeLinejoin="round" d={OCILO} />
        </g>
      ))}
    </svg>
  )
}

import Navigacija from './components/Navigacija.jsx'
import Hero from './components/Hero.jsx'
import Uvod from './components/Uvod.jsx'
import Hronologija from './components/Hronologija.jsx'
import Galerija from './components/Galerija.jsx'
import Podnozje from './components/Podnozje.jsx'

export default function App() {
  return (
    <>
      <Navigacija />
      <main>
        <Hero />
        <Uvod />
        <Hronologija />
        <Galerija />
      </main>
      <Podnozje />
    </>
  )
}

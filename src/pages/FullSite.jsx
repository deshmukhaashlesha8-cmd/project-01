import Header from '../components/Header'
import Home from './Home'
import Memories from './Memories'
import About from './About'

export default function FullSite() {
  return (
    <>
      <Header />
      <main>
        <Home />
        <Memories />
        <About />
      </main>
    </>
  )
}
import Header from './components/Header'
import Home from './pages/Home'
import Memories from './pages/Memories'
import About from './pages/About.jsx'

export default function App() {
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
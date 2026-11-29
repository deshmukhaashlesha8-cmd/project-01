import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './header.jsx'
import Home from './home.jsx'
import Memories from './memories.jsx'
import About from './about.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/memories" element={<Memories />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}
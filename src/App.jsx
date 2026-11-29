import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Overview from './pages/Overview'
import Login from './pages/Login'
import FullSite from './pages/FullSite'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/login" element={<Login />} />
        <Route path="/app" element={<FullSite />} />
      </Routes>
    </BrowserRouter>
  )
}
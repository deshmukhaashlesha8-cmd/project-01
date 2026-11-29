import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Overview from './pages/Overview'
import Login from './pages/Login'
import FullSite from './pages/FullSite'
import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/app"
          element={
            <ProtectedRoute>
              <FullSite />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}
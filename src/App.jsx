import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Overview from './pages/Overview'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Discover from './pages/Discover'
import Privacy from './pages/Privacy'
import Splash from './components/Splash'
import Universe from './pages/Universe'
import MyUniverse from './pages/MyUniverse'
import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
  return (
    <>
    <Splash />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/u/:username" element={<Universe />} />
        <Route
          path="/app"
          element={
            <ProtectedRoute>
              <MyUniverse />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
    </>
  )
}

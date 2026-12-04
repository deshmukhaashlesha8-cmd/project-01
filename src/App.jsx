import './lib/themeMode'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Overview from './pages/Overview'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Discover from './pages/Discover'
import Privacy from './pages/Privacy'
import Forgot from './pages/Forgot'
import Reset from './pages/Reset'
import Splash from './components/Splash'
import RouteSurface from './components/RouteSurface'
import ScrollReveal from './components/ScrollReveal'
import Templates from './pages/Templates'
import Wish from './pages/Wish'
import Universe from './pages/Universe'
import MyUniverse from './pages/MyUniverse'
import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
  return (
    <>
    <Splash />
    <BrowserRouter>
      <RouteSurface />
      <ScrollReveal />
      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/forgot" element={<Forgot />} />
        <Route path="/reset" element={<Reset />} />
        <Route path="/u/:username" element={<Universe />} />
        <Route path="/w/:slug" element={<Universe kind="wish" />} />
        <Route path="/wish" element={<ProtectedRoute><Wish /></ProtectedRoute>} />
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

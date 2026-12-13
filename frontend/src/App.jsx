import { BrowserRouter as Router, Navigate, Routes, Route } from 'react-router-dom'
import { Box } from '@mui/material'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import LandingPage,{live} from './components/LandingPage'
import {lazy, Suspense} from 'react'
const Generator=lazy(()=>import('./components/Generator'))

function App() {
  return (
    <Router>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <Box sx={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/app" element={live?<Suspense fallback={<p>Cargando el generador…</p>}><Generator /></Suspense>:<LandingPage/>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Box>
        <Footer />
      </Box>
    </Router>
  )
}

export default App

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Health from './pages/Health'
import Emergency from './pages/Emergency'
import Grooming from './pages/Grooming'
import KittenGuide from './pages/KittenGuide'
import Boutique from './pages/Boutique'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/health" element={<Health />} />
          <Route path="/emergency" element={<Emergency />} />
          <Route path="/grooming" element={<Grooming />} />
          <Route path="/kitten-guide" element={<KittenGuide />} />
          <Route path="/boutique" element={<Boutique />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

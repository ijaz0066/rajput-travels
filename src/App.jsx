import { Routes, Route } from 'react-router-dom'
import { BookingProvider } from './BookingContext'
import Home from './pages/Home'
import SearchResults from './pages/SearchResults'
import SeatSelection from './pages/SeatSelection'
import Checkout from './pages/Checkout'
import Confirmation from './pages/Confirmation'
import Schedule from './pages/Schedule'
import Fares from './pages/Fares'
import About from './pages/About'
import Contact from './pages/Contact'

export default function App() {
  return (
    <BookingProvider>
      <Routes>
        <Route path="/"            element={<Home />} />
        <Route path="/results"     element={<SearchResults />} />
        <Route path="/seat"        element={<SeatSelection />} />
        <Route path="/checkout"    element={<Checkout />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/schedule"    element={<Schedule />} />
        <Route path="/fares"       element={<Fares />} />
        <Route path="/about"       element={<About />} />
        <Route path="/contact"     element={<Contact />} />
      </Routes>
    </BookingProvider>
  )
}

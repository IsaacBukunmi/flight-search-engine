import { Routes, Route } from 'react-router-dom'
import FlightDashboard from './features/flights/FlightDashboard'
import NavBar from './components/navigation/NavBar'
import SavedFlights from './pages/SavedFlights'

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<FlightDashboard />} />
        <Route path="/saved" element={<SavedFlights />} />
      </Routes>
    </>
  )
}

export default App

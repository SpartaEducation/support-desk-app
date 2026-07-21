import { Route, Routes } from 'react-router-dom'
import TicketList from './TicketList.jsx'
import TicketDetail from './TicketDetail.jsx'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<TicketList />} />
      <Route path="/tickets/:id" element={<TicketDetail />} />
    </Routes>
  )
}

export default App

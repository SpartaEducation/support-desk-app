import { useState } from 'react'
import TicketList from './TicketList.jsx'
import TicketDetail from './TicketDetail.jsx'
import './App.css'

function App() {
  const [selectedId, setSelectedId] = useState(null)

  if (selectedId !== null) {
    return <TicketDetail id={selectedId} onBack={() => setSelectedId(null)} />
  }

  return <TicketList onSelect={setSelectedId} />
}

export default App

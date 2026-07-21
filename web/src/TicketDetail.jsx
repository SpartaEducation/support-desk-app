import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { fetchTicket } from './api.js'

function TicketDetail() {
  const { id } = useParams()
  const [ticket, setTicket] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchTicket(id)
      .then(setTicket)
      .catch((err) => setError(err.message))
  }, [id])

  if (error) {
    return <p>{error}</p>
  }

  if (!ticket) {
    return null
  }

  return (
    <div>
      <h1>{ticket.subject}</h1>
      <p>Status: {ticket.status}</p>
      <p>Priority: {ticket.priority}</p>
      <p>Requester: {ticket.requester}</p>
    </div>
  )
}

export default TicketDetail

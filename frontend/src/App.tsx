import { useEffect, useState } from 'react'

function App() {
  const [status, setStatus] = useState('checking...')

  useEffect(() => {
    fetch('/api/health/')
      .then((response) => {
        if (!response.ok) throw new Error('Request failed')
        return response.json()
      })
      .then((data) => setStatus(data.status))
      .catch(() => setStatus('error'))
  }, [])

  return <h1>Backend: {status}</h1>
}

export default App
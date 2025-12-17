import { useEffect } from 'react'
import './App.css'
import { useMessageStore } from './store/useMessageStore'

function App() {
  const { message, loading, fetchMessage } = useMessageStore()

  useEffect(() => {
    fetchMessage()
  }, [fetchMessage])

  return (
    <>
      <h1>React + Spring Boot</h1>
      <div className="card">
        {loading ? (
          <p>Loading...</p>
        ) : (
          <p>Message from Backend: <strong>{message || 'No message yet (is backend running?)'}</strong></p>
        )}
        <button onClick={() => fetchMessage()}>
          Refresh Message
        </button>
      </div>
    </>
  )
}

export default App

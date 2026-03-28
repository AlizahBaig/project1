import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const [history, setHistory] = useState([])

  const handleIncrement = () => {
    setCount(count + 1)
    setHistory([...history, `Incremented: ${count} -> ${count + 1}`])
  }

  const handleDecrement = () => {
    setCount(count - 1)
    setHistory([...history, `Decremented: ${count} -> ${count - 1}`])
  }

  const handleReset = () => {
    setCount(0)
    setHistory([...history, `Reset: ${count} -> 0`])
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm text-center">
        <h1 className="text-2xl font-bold mb-4">Counter App</h1>
        <p className="text-5xl font-semibold mb-6">{count}</p>
        
        <div className="flex justify-center gap-2 mb-6">
          <button 
            onClick={handleIncrement} 
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            +1
          </button>
          <button 
            onClick={handleDecrement} 
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            -1
          </button>
          <button 
            onClick={handleReset} 
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Reset
          </button>
        </div>

        <div className="mt-4 border-t pt-4 text-left">
          <h2 className="text-lg font-semibold mb-2">History Log:</h2>
          <ul className="text-sm text-gray-600 max-h-40 overflow-y-auto">
            {history.length === 0 ? (
              <p>No history yet.</p>
            ) : (
              history.map((item, index) => (
                <li key={index} className="border-b py-1">
                  {item}
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default App

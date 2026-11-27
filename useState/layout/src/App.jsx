import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const handleIncrement=()=>{
    setCount(count+1)
  }

  const handleDecrement=()=>{
    setCount(count-1)
  }

  const handleReset=()=>{
    setCount(0)
  }


  return (
    <>
    <button onClick={handleDecrement}>-</button>
    <h1> count :{count}</h1>
    <button onClick={handleIncrement}>+</button>
    <button onClick={handleReset}>Reset</button>
    </>
    
  )
}

export default App

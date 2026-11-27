import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { useMemo } from 'react'



function App() {
  const [count, setCount] = useState(0)
  const [number,setNumber]=useState(2)

 const slowSquare = useMemo(() => {
console.log('Calculating square...')

for (let i = 0; i < 10000000; i++) {}

return number * number

}, [number])

  return (
    <div>
      <button onClick={()=>setCount(count+1)}>+</button>
      <h1>Count :{count}</h1>
      <button onClick={()=>setCount(count-1)}>-</button>
      <h1> Number : {number}</h1>
      
    </div>
  )
}

export default App

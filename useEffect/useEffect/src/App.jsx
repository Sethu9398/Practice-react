import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const[Name,setName]=useState("")

  const handleChange=(e)=>{
    setName(e.target.value)
  }

  useEffect(()=>{
    console.log("count number is "+count)

  },[count])


  return (

    <>
    <button onClick={()=>setCount(count+1)}>+</button>
    <button onClick={()=>setCount(count-1)}>-</button>
    <button onClick={()=>setCount(0)}>Reset</button>
    <h1>count:{count}</h1>
    <label htmlFor="Name">Name</label>
    <input name="Name" onChange={handleChange}></input>
    </>
  )
}

export default App

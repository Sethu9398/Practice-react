
import { useRef } from 'react'
import './App.css'
import { useState } from 'react';

function App() {
  const [user, setUser] = useState([])
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault()
    const name = inputRef.current.value

    if (name.trim() === '') return

    setUser(prevUser => [...prevUser, name])

    inputRef.current.value = ''
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label htmlFor="Name">Name:</label>
        <input ref={inputRef} name='Name' />
        <button type='submit'>Submit</button>
      </form>
      <h2>User List:</h2>
      <ul>
        {user.map((name, index) => (
          <li key={index}>{name}</li>
        ))}
      </ul>
    </>
  )
}

export default App

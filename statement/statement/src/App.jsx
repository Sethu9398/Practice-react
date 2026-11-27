import './App.css'

function App() {
  const isloggedin=true

  return (
   <div>
    <h1>Vanakkam Thala</h1>
    <h3>Pongal ku padam varuma thala .... ?</h3>
    {
      isloggedin && <p>release date pinnar aruvikkapadum</p>
    }
   </div>
  )
}

export default App

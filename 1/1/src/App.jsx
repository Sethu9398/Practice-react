import './App.css'

function App() {
  const a="thala"
  const b={
    "movie":"gladiator",
    "actor":"ajith kumar",
    "release":"pongal"
  }
  return (
    <>
    <h1>vanakkam {a}</h1>
    <div>
      <p>{b.release} ku , {b.actor} padam {b.movie} release</p>
    </div>
    </>
  )
}

export default App

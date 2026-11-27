import { BrowserRouter, Routes, Route } from 'react-router'
import './App.css'
import Home from './Component/Home'
import { About } from './Component/About'
import { Contact } from './Component/Contact'
import Layouts from './Layouts'

function App() {


  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layouts />}>
          <Route index element={<Home />} />
          <Route path='about' element={<About />} />
          <Route path='contact' element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App

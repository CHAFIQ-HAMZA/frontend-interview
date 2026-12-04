import { BrowserRouter, Link, Route, Routes } from 'react-router'
import './App.css'
import { Home } from '../Home/Home'
import { About } from '../About/About'


function Main() {

  return (
    <>
      <BrowserRouter>
        <nav>
          <Link to={"/"}>Main</Link>
          <Link to={"/home"}>Home</Link>
          <Link to={"/about"}>About</Link>
        </nav>
        <Routes>
          <Route path='/' element={<App />}></Route>
          <Route path='/home' element={<Home />}></Route>
          <Route path='/about' element={<About />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default Main

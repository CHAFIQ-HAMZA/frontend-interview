import { Link, Outlet } from 'react-router'
import './App.css'

function App() {
  return (
    <>
      <nav>
        <Link to="/">Main</Link> |{' '}
        <Link to="/home">Home</Link> |{' '}
        <Link to="/about">About</Link>
      </nav>

      <main>
        <Outlet />
      </main>
    </>
  )
}

export default App

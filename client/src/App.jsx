import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Register from './Componant/Register'

function App() {
  const [count, setCount] = useState(0)

  return (
   <>
   <h1>Hello, Vite!</h1>
    <Register />
   </>
  )
}

export default App

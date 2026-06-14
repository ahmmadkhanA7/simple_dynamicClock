import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { format } from "date-fns";


function App() {
  const [count, setCount] = useState(0)

  return ( 
  <p>
      {format(new Date(), "PPpp")}
  </p>
  )
}

export default App

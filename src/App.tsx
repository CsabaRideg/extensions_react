import { useState } from 'react'
import './App.css'
import ToggleSwitch from './componenst/ToggleSwitch'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>alma</h1>
      <ToggleSwitch/>
    </>
  )
}

export default App

import React from 'react'
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import FlowerWebsite from './assets/pages/FlowerWebsite'

function App() {
  const [count, setCount] = useState(0)

  return (
   <>
   <FlowerWebsite/>
   </>
  )
}

export default App

import { useState } from 'react'
import './App.css'
import Navbar from './Navbar'
import Footer from './Footer'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div class="app-wrapper">
      <Navbar />
      
    <div class="flex-grow-1">
     <h1>Hello, World!</h1>
    </div>

     <Footer/>
     </div>
     </>
  )
}

export default App

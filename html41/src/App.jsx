import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import { useCallback } from 'react'
function App() {
  const [count, setCount] = useState(0)
  const [count2, setCount2] = useState(0)
  const [adjective, setadjective] = useState("good")
  
  // const getAdjective=useCallback(
  //   () => {
  //     return "another"+count2
  //   },[])

  const getAdjective=useCallback(
    () => {
      return "another"+count2
    },[count2])
  //if you change count the nav component will not be rerenderd but if you change count2 it will
  return (
    <>
    <Navbar adjective={"good"} getAdjective={getAdjective}/>
   
      <div>
        <a href="https://vite.dev" target="_blank">
       </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div> 
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button><button onClick={() => setCount2((count2) => count2 + 1)}>
          count is {count2}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App

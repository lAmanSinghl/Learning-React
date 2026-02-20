import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [showbtn, setshowbtn] = useState(false)
  const [todos, settodos] = useState([{
    title: "Hey",
    desc: "I am a good todo"
  }, {
    title: "Hey  I am Another todo",
    desc: "I am a good todo too"
  }, {
    title: "Hey I am grocery todo",
    desc: "I am a good todo but i am also a grocery todo"
  }])
// making component
  // const Todo=({todo})=>{
  //   return(<><div className="m-4 border border-1 border-purple-500">
  //     {todo.title},{todo.desc}
  //   </div>

  //   </>)
  // }

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      {showbtn ? <button>Showbtn is true </button> : <button>Showbtn is false</button>}
      {/* {showbtn && <button>Showbtn is true</button>} */}


{/* With component */}
      {/* {todos.map(todo=>{
        return <Todo todo={todo}/>
      })} */}


{/* Without component */}
      {todos.map(todo => {
        return (<div key={todo.title} className="m-4 border border-1 border-purple-500">
          {todo.title},{todo.desc}
        </div>)
      })}
      
       
      <div className="card">
          <button onClick={() => setshowbtn(!showbtn)}>
            Toggle Showbtn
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

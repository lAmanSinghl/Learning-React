import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment, incrementByAmount, multiply } from './redux/counter/counterSlice'
function App() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()
  const [amount, setAmount] = useState("");
  return (
    <>
      <Navbar />
      <div>
        <button onClick={() => dispatch(decrement())}>-</button>
        <button onClick={() => dispatch(increment())}>+</button>
        <button onClick={() => dispatch(multiply())}>x<sup>2</sup></button>
        <div>
          <input type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder='Amount' />
          <br />
          <button type="button" onClick={() => dispatch(incrementByAmount(Number(amount)))}>incrementByAmount</button>
        </div>
      </div>
    </>
  )
}

export default App

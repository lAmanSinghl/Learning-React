import React, { useContext } from 'react'
import Component1 from './Component1'
import { counterContext } from '../context/context'
const Button = () => {
  const x=useContext(counterContext)
  return (
    <div>
        <button onClick={() => x.setCount((x) => x + 1)}><span><Component1/></span>I am a Button</button>
    </div>
  )
}

export default Button
import React from 'react'
import Component1 from './Component1'
const Button = ({count}) => {
  return (
    <div>
        <button><span><Component1 x={count}/></span>I am a Button</button>
    </div>
  )
}

export default Button
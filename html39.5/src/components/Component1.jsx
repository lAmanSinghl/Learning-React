import React,{useContext} from 'react'
import { counterContext } from '../context/context'

const Component1 = () => {
  const x=useContext(counterContext)
  return (
    <div>{x.count}</div>
  )
}

export default Component1
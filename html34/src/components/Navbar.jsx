import React from 'react'
import {useEffect } from 'react'
const Navbar = ({color}) => {

      //Case 1: Run on Evry render
      useEffect(() => {
        alert("Hey i will run on every render")
      })
      //Case 2:Runs only on First render
       useEffect(()=>{
        alert("Hey welcome to my page")
       },[])
       //Case 3:Runs only whena certain value changes
       useEffect(() => {
         alert("Count has ben changed")
       }, [color])
       //Example of clean up function 

  return ( 
    <div>I am Navbar of {color} color hehe</div>
  )
}

export default Navbar
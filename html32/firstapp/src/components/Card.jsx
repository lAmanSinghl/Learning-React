import React from 'react'
import "./Card.css"
const Card = (props) => {
  return (
    <div className="card">
        <img src="https://imgs.search.brave.com/GO8ZB_gMZoE28uWTwsOjitIQ-cvL5jrv1h_8nqpyG_g/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4t/ZnJvbnQuZnJlZXBp/ay5jb20vaG9tZS9h/bm9uLXJ2bXAvY3Jl/YXRpdmUtc3VpdGUv/c29jaWFsLW1lZGlh/L29uLWJyYW5kLndl/YnA" width={233} style={{border:"2px solid black",}} alt="" />
        <h1>{props.title}</h1>
        <p>{props.description}</p>
    </div>
  )
}

export default Card
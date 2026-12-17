import React from 'react'
import { useNavigate } from 'react-router-dom'

function Error() {
 const navigate=useNavigate()
  return (
    <div>

      <h2>404 ERRROR </h2>
      <button onClick={()=>{navigate("/")}}>Go Back</button>
    </div>
  )
}

export default Error

import React from 'react'
import { Link } from 'react-router-dom'

export default function Card({hajo,GetData}) {
  return (
    
       
        <div class="card" style={{width: "18rem"}}>
    <div class="card-body">
    <Link to={"/hajo/"+hajo.nev}> <h5 class="card-title">{hajo.nev}</h5></Link>  
    </div>
  </div>

  )
}

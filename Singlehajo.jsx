import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'


export default function Singlehajo() {
    const {nev} =useParams({})
    const [hajo,sethajo]=useState([])

   useEffect(()=>{

    fetch("https://localhost:7074/api/Hajo/ByName/"+nev)
    .then(response=>response.json())
    .then(data=>sethajo(data))
   })
    

  return (
    <div class="card" style={{width: "18rem"}}>
        <h5 class="card-title">{hajo.nev}</h5>
  <div class="card-body">
    <p class="card-text">Osztály:{hajo.osztaly}</p>
    <p class="card-text">Felavatva:{hajo.felavatva}</p>
    <p class="card-text">Ágyuk száma:{hajo.agyukSzama}</p>
    <p class="card-text">Klaiber:{hajo.kaliber}</p>
    <p class="card-text">Vizikiszorítás:{hajo.vizkiszoritas}</p>

    <Link to="/csatahajok"><button class="btn btn-sm btn-outline-secondary" type="button">Vissza a csatahajókhoz</button></Link> 
  </div>
</div>
  )
}

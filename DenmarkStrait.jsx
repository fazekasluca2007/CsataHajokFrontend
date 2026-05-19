import React, { useEffect, useState } from 'react'
import DenmarkCard from './DenmarkCard'

export default function DenmarkStrait() {
    const [denmark,setdenmark]=useState([])
    
    useEffect(()=>{
        fetch("https://localhost:7074/api/Csata/Resztvevok/Denmark%20Strait")
        .then(response=>response.json())
        .then(data=>setdenmark(data))
    })
    console.log(denmark)
  return (
    <div> 
        {
        denmark.map(function(denmark){
          return <DenmarkCard denmark={denmark}></DenmarkCard>
        })}

    </div>
  )
}

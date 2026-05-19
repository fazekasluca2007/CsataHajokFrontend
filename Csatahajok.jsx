import React, { useEffect, useState } from 'react'
import Card from './Components/Card'

export default function Allcsatahajo() {
  const[hajok,sethajok]=useState([])
  useEffect(()=>{
    GetData()
  },[])

  function GetData(){
    fetch("https://localhost:7074/api/Hajo/All")
    .then(response=> response.json())
    .then(data=>sethajok(data))
  }
  console.log(hajok)
  return (
    <div className='row'>
      {
        hajok.map(function(hajo){
          return <Card hajo={hajo} GetData={GetData}></Card>
        })}

    </div>
  )
}

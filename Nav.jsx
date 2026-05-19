import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Nav() {
  return (
    <div><nav class="navbar bg-body-tertiary">
    <form class="container-fluid justify-content-start">
     <NavLink to="csatahajok"> <button class="btn btn-outline-success me-2" type="button">Csatahajók</button></NavLink>
     <NavLink to="/denmarkstrait"><button class="btn btn-sm btn-outline-secondary" type="button">A Denmark Strait csata</button></NavLink> 
    </form>
  </nav></div>
  )
}

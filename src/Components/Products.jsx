import React from 'react'
import products from '../Data/Data.js'
import { Link, Outlet } from 'react-router-dom'
function Products() {
  return (
    <div className="productsnav">
        <ul className="categorylist"> 
             <li> <Link className="categorylink" to="Cameras"   >Cameras</Link> </li>
                    <li> <Link className="categorylink" to="Lenses"  >Lenses</Link> </li>
                    <li> <Link className="categorylink" to="Tripods" >Tripods</Link> </li>
                    <li> <Link className="categorylink" to="Lighting" >Lighting  </Link> </li>          
        </ul>
        <Outlet>  </Outlet>
      
    </div>
  )
}

export default Products

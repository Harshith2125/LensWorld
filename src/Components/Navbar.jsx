import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
function Navbar({cart}) {
     const navigate=useNavigate()    
    function change(){
    let r=document.getElementById("search").value
    navigate(`./products?search=${encodeURIComponent(r)}`)
}

    return (
        <div className="Div1">
            <nav>
                <ul style={{listStyle:"none"}}>
                   <Link className="logo" to="/">LensWorld</Link>
                    <li> <Link className="link1" to="/home">Home</Link> </li>
                    <li> <Link className="link1" to="/about">About</Link> </li>
                    <li> <Link className="link1" to="/contacts">Contacts</Link> </li>
                    <li> <Link className="link1" to="/products">Products</Link> </li>
                   <li><input type="text" placeholder="Search cameras, lenses..."id="search" /><button className="search" onClick={change}>Search</button></li>
                   <Link to="/cart" className="cart-icon"><i className="bi bi-cart3"></i> <span>{cart.length}</span></Link>

                </ul>


            </nav>
            
        </div>
    )
}

export default Navbar

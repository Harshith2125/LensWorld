import React from 'react'
import "../Components/cart.css"
function Cart({cart,setCart}) {
    function increase(id) {
        setCart(cart.map((item) =>
            item.id === id
            ? {...item, quantity: (item.quantity || 1) + 1}
            : item
        ))
    }

    function decrease(id) {
        setCart(cart.map((item) =>
            item.id === id
            ? {...item, quantity: Math.max(1, (item.quantity || 1) - 1)}
            : item
        ))
    }

    function remove(id) {
        setCart(cart.filter((item) => item.id !== id))
    }

    const totalPrice = cart.reduce((total,item) => {
        return total + Number(item.price) * (item.quantity || 1)
    },0)

  return (
    <>
    <div className="cartcontainer">
        {
            cart.map((item)=>(
                 <div key={item.id} className="productscard">
                <img src={item.image} alt={item.name} />
                <h2>{item.name}</h2>
                <p>₹{item.price}</p>
                 <div className="quantity">
                            <button id="cartminus" onClick={()=>decrease(item.id)}>-</button>

                            <span>{item.quantity || 1}</span>

                            <button id="cartplus" onClick={()=>increase(item.id)}>+</button>
                        </div>

                        <button id="cartremove" onClick={()=>remove(item.id)}>
                            Remove
                        </button>
      
                </div>
                
            ))
        }
        
    </div>
     <div className="carttotal">
            <h2>Total Price</h2>
            <h2>₹{totalPrice}</h2>
        </div>
    
    </>
    
  )
}



export default Cart

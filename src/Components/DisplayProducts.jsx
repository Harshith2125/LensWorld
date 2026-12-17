import React from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import products from '../Data/Data.js'
function DisplayProducts({cart,setCart}) {
    const [searchparams]=useSearchParams()
    const val=searchparams.get('search')
    // console.log(val);
    const {categoryname}=useParams();
    let data=[]
    if(categoryname=="Cameras"){
        data=products.Cameras

    }
    else if(categoryname=="Lenses"){
        data=products.Lenses


    }
    else if(categoryname=="Tripods"){

        data=products.Tripods

    }
    else if(categoryname=="Lighting"){
        data=products.Lighting


    }
    else{
        data=[...products.Cameras,...products.Lenses,...products.Tripods,...products.Lighting]
    }
    if(val){
        data=data.filter((x)=>x.name.toLowerCase().includes(val.toLowerCase()));
    }

    function cartitems(i){
        let obj=data.find((n)=>n.id===Number(i));
        let exist=cart.some((o)=>o.id==obj.id)
        if(exist){
            alert("product already added ")
        }
        else{
            alert("product added successfully")
            setCart([...cart,obj])
        }

    }
    if(data.length==0){
        return(
            <h1 style={{color:"white "}}>Product you are searching for is not available</h1>
        )
    }
    
  return (
 
    
    <div className="productscontainer">
    <h1 className="categorytitle">{categoryname}</h1>

    <div className="productsgrid">
        {data.map((x) => (
            <div key={x.id} className="productscard">
                <img src={x.image} alt={x.name} />
                <h2>{x.name}</h2>
                <p>₹{x.price}</p>
                <button className="addcartbtn" onClick={()=>{cartitems(x.id)}}>Add to cart</button>
                
            </div>
        ))}
    </div>
</div>
    
    
    
  )
}

export default DisplayProducts

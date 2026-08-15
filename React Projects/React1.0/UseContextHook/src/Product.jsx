import { useState,useContext } from "react";
import { ProductContext } from "./App";


function Product({item}){

    const[addtoCart,setAddtoCart]=useState(false);
    const {cartItem,setCartItem}=useContext(ProductContext);


    function removeitem()
    {
        setAddtoCart(false);
        setCartItem(cartItem=>cartItem-1)
    }
    function additem()
    {
        setAddtoCart(true);
        setCartItem(cartItem=>cartItem+1)
    }
    return(
        <>
        <div >
            <h1>Name: {item.name}</h1>
            <h2>Price: {item.price}</h2>
            {
                addtoCart ? <button onClick={removeitem}>Remove</button>:<button onClick={additem}>Add</button>
            }
        </div>
        </>
    )
}

export default Product;
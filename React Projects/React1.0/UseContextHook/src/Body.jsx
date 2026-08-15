import Counter from "./Counter";
import { CounterContext } from "./App";
import { useContext, useState } from "react";
import Product from "./Product";
function Body()
{   

    
    const [items,setItems]=useState([
        {id:1,name: "Milk",price:100},
        {id:2,name: "Protein",price:150},
        {id:3,name: "Almond",price:180},
        {id:4,name: "Coconut ",price:190},
        {id:5,name: " AmulGhee",price:200}
    ]);
    return(
        <>
        <h1>I am the blink it body.</h1>
        {/* <Counter count={count} setCount={setCount}></Counter> */}
        <div style={{display:"flex", gap: "50px"}}>
            {
                items.map((item)=><Product key={item.id} item={item}></Product>)
            }
        </div>
        </>
    )
}

export default Body;
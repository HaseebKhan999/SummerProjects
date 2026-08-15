import { useState } from "react";
import Counting from "./Counting";

function IncrClock()
{
    const [clocks,setClocks] = useState(["A","B","C"]);

    function handleChange(){
        setClocks(["D","B","A","C"]);
    }

    return(
        <>
        <button onClick={handleChange}>Increment Clocks</button>
        <div style={{display:"flex", justifyContent:"center", alignItems:"center", gap:"20px", flexWrap:"wrap"}}>
            {clocks.map(clock=><Counting name={clock} key={clock}></Counting>)} 
                                                     {/*If we dont explicitly add key index is considered as key */}
        </div>
        </>
    )
}

export default IncrClock;
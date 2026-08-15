import React from "react";

const Sum=React.memo(({number})=>  //Prevents extra rerenders when props remain unchanged.
{
    function calculateSum()
    {
        let sum=0;

        for(let i=0 ;i<=number;i++)
        {   
            sum+=i;

        } 
        
        return sum;
    }

    console.log("sum");
    const total =calculateSum();

    return(
        <>
        <h1>This is our Maths Library.</h1>
        <h2>Sum: {total}</h2>
        </>
    )
})

export default Sum;
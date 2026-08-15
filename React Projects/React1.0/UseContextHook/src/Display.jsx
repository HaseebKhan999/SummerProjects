
import { useContext } from "react";
import { CounterContext } from "./App";


function Display()
{
    const {count} = useContext(CounterContext)
    return(
        <>
        <h1>I am displaying Count: {count}</h1>
        </>
    )
}

export default Display;
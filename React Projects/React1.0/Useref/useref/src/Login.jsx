import { useRef, useState } from "react";



function Login()
{
    // const [email,setEmail]=useState("");    //This apporach is causing the browser to rerender again and again on 
    // const [password,setPassword]=useState(""); Each entry. We use useref to deal with this.

    const emailRef=useRef(null);
    const passRef=useRef(null);  //This helps the real dom to handle the ref
    console.log("render")

    function handleSubmit(e){
        e.preventDefault();

        console.log(emailRef.current.value);
        console.log(passRef.current.value);
    }
    return(
        <>
        <form onSubmit={handleSubmit}>
            <input type="email" ref={emailRef} />
            <input type="password" ref={passRef} />
            <button type="submit">Submit</button>
        </form>
        </>
    )
}

export default Login;
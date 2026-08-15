import Display from "./Display";
import Cart from "./Cart";

function Header({count}){

    return(
        <>
        <h1>I am BlikIt.</h1>
        {/* <Display count={count}></Display> */}
        <Cart/>
        </>
    )
}
export default Header;

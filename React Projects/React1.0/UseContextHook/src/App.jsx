import Header from "./Header";
import Body from "./Body"
import Footer from "./Footer";
import { useState ,createContext} from "react";

export const CounterContext= createContext();

export const ProductContext=createContext();

function App()
{

  // const [count,setCount] = useState(0);    
  /*This is the nearest common ancestor for Counter and Display 
  who requires count state then we have to pass it as a prop but the rerenders of setcount will
  cause those components to rerender again which even dont require it. They are just in the way of 
  passing the prop .So USECONTEXT HOOK saves us from these redundant renders caused by PROPDRILLING*/


  const [cartItem, setCartItem] = useState(0);

  return(
    <>
    {/*<CounterContext value={{count,setCount}}> Anyof child component can use this now*/}
    <ProductContext value={{cartItem,setCartItem}}>
    <Header/>
    <Body />
    <Footer/>
    </ProductContext>
    {/* </CounterContext> */}
    </>
  )
}

export default App;
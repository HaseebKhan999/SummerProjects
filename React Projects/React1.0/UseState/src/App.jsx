//We should never use direct dom manipulation in React.This approach is wrong;
// function App(){
//     let count=0;
//     function increaseNumber(){
//         count++;
//         const para=document.querySelector('p');
//         para.textContent=`Counter:${count}`;
//         console.log(count);
//     }
//     return(
//         <>
//         <p>Counter:{count}</p>
//         <button onClick={increaseNumber}>Increment</button>
//         </>
//     )
// }
// export default App;

//_____________________________HOOKS______________________________________
//Powerful Functions Provided by React

//___________________________USESTATE_____________________________________

import { useState } from "react";

function App() {
  let [count, setCount] = useState(0); //This zero is the vlaue for the first render only
  function increaseNumber() {
    setCount(count+1);    /*Back of the code what happens is that the function App is rerendered at the back with the 
                        updated value of count. This is done by setCount.*/
  }
  return (
    <>
      <p>Counter:{count}</p>
      <button onClick={increaseNumber}>Increment:{count}</button>
    </>
  );
}
export default App;

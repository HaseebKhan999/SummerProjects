import { useEffect, useState } from "react";

function App()
{

  const [user,setUsers] = useState([]);
  const [count,setCount] = useState(30);
  useEffect(()=>{     //The code written in use effect hook is executed in the last.
    async function GithubProfile() {
    const response=await fetch(`https://api.github.com/users?per_page=${count}`);
    const data=await response.json();   
    setUsers(data);
    }

    GithubProfile();

  },[count]) //Empty array ke case main sirf yay aik bar call hoga rerender ke time dubara call nhi hoga yay wala function
    /*As the value of this count is updated the useeffect function will execute again in re render*/
  
  return(
    <>
    <h1>Github User</h1>
    <input type="number" value={count} onChange={(e)=>setCount(e.target.value.toUpperCase())} />
    <div style={{display:"flex",justifyContent:"center", alignItems:"center",flexWrap:"wrap",gap:"10px"}}>
      { user.map(user=>(
          <img src={user.avatar_url} width={"100px"} height={"100px"} key={user.login}/>
        ))
      }
    </div>

    </>
  )
}


export default App;
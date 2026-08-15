import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setindex] = useState(1);

  useEffect(() => {
    async function getData() {
      const response = await axios.get(
        `https://picsum.photos/v2/list?page=${index}&limit=30`,
      );
      setUserData(response.data);
      console.log(response.data);
    }
    getData();
  }, [index]);

  const PrevPressed = () =>
  {
    if(index>1)
    {
      setindex(index-1);
      console.log("Previous Pressed")
    }
    
  }

  const NextPressed = () =>
  {
    setindex(index+1);
  }


  return (
    <>
      <div className="bg-black overflow-auto text-white h-screen p-6 flex flex-col items-center">
        <h1 className="bg-amber-400 text-center w-fit px-2 py-2 rounded-2xl font-bold">Page Number : {index}</h1>
        <br />
        <div className="flex flex-wrap gap-4 justify-center">
          {userData.length > 0 ? (
            userData.map((user) => (
              <div key={user.id}>
                <a href={user.url} target="_blank">
                  <div className="h-40 w-44 bg-white rounded-xl overflow-hidden">
                    <img
                      src={user.download_url}
                      alt="Picture"
                      className="h-full w-full object-cover "
                    />
                  </div>
                  <h2 className="font-bold text-lg">{user.author}</h2>
                </a>
              </div>
            ))
          ) : (
            <h1>No Users available</h1>
          )}
        </div>
        <div className="flex justify-center items-center p-4 gap-3">
          <button onClick={PrevPressed} className="bg-amber-400 cursor-pointer active:scale-95 text-black text-sm rounded px-4 py-2 font-semibold">
            Previous
          </button>
          <button onClick={NextPressed} className="bg-amber-400 cursor-pointer active:scale-95 text-black rounded text-sm px-4 py-2 font-semibold">
            Next
          </button>
        </div>
      </div>
    </>
  );
};

export default App;

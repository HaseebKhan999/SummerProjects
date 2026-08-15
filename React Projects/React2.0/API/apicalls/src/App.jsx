import React, { useState } from "react";
import axios from "axios";


const App = () => {
  
    const [data, setData] = useState([]);
  
    const getData = async () => {
    const response = await axios.get("https://picsum.photos/v2/list");
    setData(response.data);
  };

  return (
    <>
      <button onClick={getData}>Get Data</button>
      <div>
        {
            data.map((data,idx)=>(
                <h3>Hello</h3>
            ))
        }
      </div>
    </>
  );
};

export default App;

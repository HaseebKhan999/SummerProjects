import React from "react";
import { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    const copyTask = [...task];
    copyTask.push({ title, details });

    setTask(copyTask);

    setTitle("");
    setDetails("");
  };

  const handleDelete = (idx) =>
  { 
    const copyTask=[...task];

    copyTask.splice(idx,1);

    setTask(copyTask);

  };

  return (
    <>
      <div className="h-screen bg-black text-white lg: flex ">
        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
          className="flex items-start gap-2 flex-col p-10 lg:w-1/2 "
        >
          <h1 className="text-xl font-bold">Your Form</h1>
          <input
            type="text"
            placeholder="Enter Notes Heading"
            className="px-5 w-full py-2 font-medium outline-none border-2 rounded"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
          />
          <textarea
            type="text"
            placeholder="Enter Details"
            className="px-5 py-2 flex items-start  font-medium h-32 w-full outline-none border-2 rounded"
            value={details}
            onChange={(e) => {
              setDetails(e.target.value);
            }}
          />
          <button className="bg-white active:bg-gray-500 active:scale-95 font-medium w-full outline-none text-black px-5 py-2">
            Submit
          </button>
        </form>
        <div className=" p-10 lg:w-1/2 lg:border-l-2">
          <h1 className="text-xl font-bold">Your Notes</h1>
          <div className="flex flex-wrap gap-5 mt-5 h-full overflow-auto">
            {task.map((task, idx) => (
              <div
                className=" h-52 w-40 rounded-2xl bg-[url('https://www.nicepng.com/png/full/67-679001_notes-document-notepad-office-reminder-sticky-note-paper.png')] bg-cover flex flex-col justify-between items-start p-3 m-2 gap-3"
                key={idx}
              >
                <div>
                  <h3 className=" mt-7 text-white bg-gray-800 rounded-2xl px-2 py-1 font-medium">
                    {idx + 1} ) {task.title}
                  </h3>
                  <p className="text-gray-500 mb-10 px-2 ">{task.details}</p>
                </div>
                <button onClick={()=>{
                  handleDelete(idx)}} className="w-full bg-red-600 text-white text-xs rounded-3xl font-bold cursor-pointer active:scale-95">
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default App;

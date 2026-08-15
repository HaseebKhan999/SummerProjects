import React from 'react'

function RightCardContent({tag,status,id})  {
  return (
    <>
    <div className="absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between">
          <h2 className="bg-white rounded-full h-12 w-12 flex justify-center items-center text-1xl font-bold ">{id}</h2>
          <div>
            <p className="text-lg leading-relaxed text-white mb-16">
              {tag}
            </p>
            <div className="flex justify-between">
              <button className="bg-blue-600  font-medium px-8 py-2 rounded-full text-white ">{status}</button>
              <button className="bg-blue-600 text-white font-medium px-4 py-2 rounded-full">
                <i className="ri-arrow-right-line"></i>
              </button>
            </div>
          </div>
        </div>
    </>
  )
}

export default RightCardContent

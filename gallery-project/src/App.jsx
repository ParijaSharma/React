
import axios from 'axios';
import React, { useState } from 'react';
import  { useEffect } from 'react';
const App = () => {

  const [userdata, setuserdata] = useState([]);
  const [index, setindex] = useState(1);

  async function getData() {
   const response =  await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=15`)
   setuserdata(response.data)
  }

  useEffect(function () {
    getData()
  }, [index]);

  let printUserData= "No user Available "

  if (userdata.length>0) {
    printUserData=userdata.map((elem , idx)=> {
    return <div key={idx}>
      <a href={elem.url}>
      <div
      className="h-40 w-44 overflow-hidden bg-white rounded-2xl">
      <img className='h-full w-full  object-cover' src={elem.download_url}  />
      </div>
      <h2>{elem.author}</h2>
        </a>
    </div>
  
})
  }
    
  return (
    <div className='bg-black overflow-auto h-screen text-white'>
      {/* <button 
      onClick={getData}
      className='bg-green-600  px-5 py-4 font-bold rounded text-white mt-5 ml-5 hover:scale-95'>
        Get Data
        </button> */}
        <div className='text-white p-5 gap-4 flex flex-wrap'>
          {printUserData}
        </div>
        <div className='flex justify-center gap-6 p-4 items-center'>
          <button
          onClick={()=>{
              if (index>1) {
               setindex(index-1)
              }
            }}
           className='bg-amber-300 px-5 py-2 rounded-2xl cursor-pointer text-black hover:scale-95'>
            prev
            </button>

          <button
          onClick={()=>{
            setindex(index+1)
          }}
            className='bg-amber-300 px-5 py-2 rounded-2xl cursor-pointer text-black hover:scale-95 '>
              next
              </button>
        </div>
        
    </div>
  )
}

export default App

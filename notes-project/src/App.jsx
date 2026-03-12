// import React from 'react'
import { NotebookPen } from 'lucide-react';
import { BookHeart } from 'lucide-react';
import React, { useState } from "react";
const App = () => {
  const [Title, setTitle] = useState("");
  const [discription, setdiscription] = useState();
  const [task, settask] = useState([]);

  const submithandler=(e)=>{
    e.preventDefault();

    if (!Title.trim()|| !discription.trim()) {
      return;
    }
    const copytask=[...task];
    copytask.push({Title,discription});
    settask(copytask);
    setTitle("");
    setdiscription("");
  };
  const deleteNote=(idx)=>{
    const copytask = [...task];
    copytask.splice(idx,1)
    settask(copytask)
  }
 
  return (
      <div className=" bg-linear-to-br from-sky-200 via-sky-300 to-blue-400  text-cyan-50 lg:flex min-h-screen ">
        <form onSubmit={(e)=>{
          submithandler(e)
          
        }} className='bg-white/40 backdrop-blur-md shadow-xl  gap-5 p-10 lg:w-1/2 flex flex-col h-screen items-start border-white/30'>
          <h1 className='text-4xl text-blue-950 mb-2 font-bold'> <div className='flex gap-2 items-center'><NotebookPen />Add Notes</div> </h1>

          <input 
          type="text"
          placeholder='Enter Notes Heading'
          className='px-5 py-3 text-lg w-full border border-white/40 bg-white/40 placeholder-blue-900 focus:outline-none focus:ring-blue-400 rounded-xl shadow-sm text-blue-950'
          value={Title}
          onChange={(e)=>{
            setTitle(e.target.value);
          }}
           />

          <textarea 
          type="text"
          placeholder='Write details here' 
          className='px-5 py-3 w-full text-lg  border-white/40 bg-white/40 placeholder-blue-900 focus:outline-none focus:ring-blue-400 h-40 flex items-start border-2 rounded-xl outline-none text-blue-950'
          value={discription}
          onChange={(e)=>{
            setdiscription(e.target.value);
          }}
          />

           <button className='bg-linear-to-br from-sky-400 via-sky-500 to-blue-700  active:scale-95 transition-all text-white outline-none font-semibold px-5 py-3 rounded-xl shadow-lg w-full'>
            Add Note
            </button>
        </form>
        <div className='lg:w-1/2 lg:border-l-2  p-10'>
        <h1 className='text-4xl text-blue-950 font-bold p-5'>Recent Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-6 overflow-auto'>
          {task.map(function (elem, idx) {

            return <div key={idx} className=" flex justify-between flex-col items-start relative h-60 w-45 bg-cover rounded-xl text-black pt-9 pb-4 px-4 bg-[url('https://static.vecteezy.com/system/resources/previews/024/584/462/non_2x/blank-space-white-sticky-note-png.png')]">
              <div>
                <h3 className='leading-tight text-lg font-bold'>{elem.Title}</h3>
                <p className='mt-2 leading-tight text-xs font-semibold text-gray-600'>{elem.discription}</p>
              </div>
              <button onClick={() => {
                deleteNote(idx)
              }} className='w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white'>Delete</button>
            </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App

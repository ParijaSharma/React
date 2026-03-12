
import React from 'react'

const RightCardContent = ( props) => {
  return (
      
       <div className=' flex flex-col justify-between p-7 h-full w-full absolute top-0 bottom-0'>
        <h2 className='bg-white text-2xl font-semibold rounded-full h-12 w-12 flex justify-center items-center'>{props.id}</h2>
        <div className='flex  flex-col justify-between'>
           <p className='text-md leading-normal mb-6 text-white'>{props.intro}</p> 
           <div className='flex justify-between'>
            <button style={{backgroundColor:props.tagColor}} className=' text-white font-medium px-6 py-2 rounded-full' >{props.tag}</button>
            <button  style={{backgroundColor:props.tagColor}} className=' text-white font-medium px-3 py-2 rounded-full'><i className="ri-arrow-right-line"></i></button>
           </div>
        </div>
       </div>
  
  )
}

export default RightCardContent

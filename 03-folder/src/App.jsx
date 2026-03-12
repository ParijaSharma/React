// import React from 'react'
// import React, { useState } from 'react';
// const App = () => {
//   const a = 20;
//   const [num, setNum] = useState(10);
//   const [username, setUsername] = useState("parija");
//   function changeA() {
//     setNum(70)
//      setUsername("riya")
//   }
  
//   return (
//     <div>
//       <h1>Value of num is {num}</h1>
//       <h1>Value of username is {username}</h1>
//       <button onClick= {changeA} >Click</button>
       
//     </div>
//   )
// }

// export default App


//COUNTER
// import React from 'react'
// import { useState } from 'react';
// const App = () => {
// const [num, setNum] = useState(0);

// function increase() {
//   setNum(num+1)
// }
// function decrease(){
//   setNum(num-1)
// }
//   return (

//     <div>
//       <h1>{num}</h1>
//       <button onClick={increase}>increase</button>
//       <button onClick={decrease}>decrease</button>
//     </div>
//   )
// }

// export default App

// import React from 'react'
//  import { useState } from 'react';
// const App = () => {
//   const [u, setUser] = useState({user:'parija', age:20});
//   const btnclicked=()=>{
//     const newuser={...u};

//     newuser.user='aman'
//     newuser.age=24
//     setUser(newuser)
  
//   }
//   return (
//     <div>
//       <h1>{u.user},{u.age}</h1>
//       <button onClick={btnclicked}>click</button>
//     </div>
//   )
// }

// export default App


//...........................
//form handling
//...........................

import React from 'react'
import { useState } from 'react';
const App = () => {

  const [title, settitle] = useState('');

    function Submithandler(e) {
    e.preventDefault()
    console.log("form submitted by :",title)
    settitle('')
  }
  return (
    <div>
      <form onSubmit={(e)=>{
        Submithandler(e)
      }}>
        <input
         type="text" 
         placeholder='enter your name'
         value={title}
         onChange={(e)=>{
          settitle(e.target.value);
         }}
         />
        <button>submit</button>
      </form>
    </div>
  )
}

export default App


import React, { useState } from 'react';
import { useEffect } from 'react';
const App = () => {
  // const users={"parija":"14","hari":"76","rahul":"23"}
  // localStorage.setItem('user',JSON.stringify(users));
  // const [num, setnum] = useState(1);
  const[num1,setnum1]=useState(0);
  const[num2,setnum2]=useState(1);
  useEffect(() => {
    console.log('use effect is running');
 
},[num2]);
 fetch('https://jsonplaceholder.typicode.com/todos/1')
      .then(response => response.json())
      .then(json => console.log(json))
  
  // const handleClick=(e) =>{

  // }
  // function handleClick(e) {
  //  setnum(num+1)
  //   setnum(e.target.value)
  // }
  return (
    <div>
     {/* <h1>hello </h1>
     <button  onClick={handleClick}>click here to increament the value </button>
    <label>{num}</label> */}
    <h1>value of num1 is {num1}</h1>
    <h2>value of num2 is {num2}</h2>
    <button onClick={()=>{
      setnum1(num1+1);
      setnum2(num2-1);
    }}>click</button>
    </div>
  )
}

export default App

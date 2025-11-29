/*import { useState } from 'react';

export default function Form() {
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState(null);
  const [status, setStatus] = useState('typing');

  if (status === 'success') {
    return <h1>That's right!</h1>
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('submitting');
    try {
      await submitForm(answer);
      setStatus('success');
    } catch (err) {
      setStatus('typing');
      setError(err);
    }
  }

  function handleTextareaChange(e) {
    setAnswer(e.target.value);
  }

  return (
    <>
      <h2>City quiz</h2>
      <p>
        In which city is there a billboard that turns air into drinkable water?
      </p>
      <form onSubmit={handleSubmit}>
        <textarea
          value={answer}
          onChange={handleTextareaChange}
          
        />
        <br />
        <button disabled={
          answer.length === 0 
        }>
          Submit
        </button>
        {error !== null &&
          <p className="Error">
            {error.message}
          </p>
        }
      </form>
    </>
  );
}

function submitForm(answer) {
  // Pretend it's hitting the network.
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let shouldError = answer.toLowerCase() !== 'lima'
      if (shouldError) {
        reject(new Error('Good guess but a wrong answer. Try again!'));
      } else {
        resolve();
      }
    }, 5000);
  });
}*/
import ssn from "./assets/ssn.png";
import cit from "./assets/cit.png"
import bit from "./assets/bannai.png"


import React from 'react'
import Footer from "./Footer.jsx"
import { useState,createContext } from "react";
export const datacontext=createContext();

function App(){
  const data="hello";
  /*const [courselist,setcourselist]=useState([
    {name:"SNS",link:ssn ,price:30000,id:1},
    {name:"CIT CHENNAI",link:cit,price:150000,id:2},
    {name:"BANNARI AMMAN",link:bit,price:20000,id:3},
    {name:"ANNA UNIVERSITY",link:bit,price:20000,id:4},
    {name:"VIT",link:ssn,price:20000,id:5},
    {name:"Dr.KRISHNA VIKAS ",link:cit,price:20000,id:6},

  ]);
  function handledelete(id){
    const list=courselist.filter((course)=> course.id!=id);
    setcourselist(list);
  }
  courselist.sort((x,y)=>y.price-x.price)
  const f=courselist.filter((course)=>course.price<=400000)*/
  
  return(

    <>
    <datacontext.Provider value={data}>
   <Footer/>
    </datacontext.Provider>
   
    </>

  )
}
export default App

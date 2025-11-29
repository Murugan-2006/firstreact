import React ,{useState,useEffect} from "react";

function Digitalclock(){
  const [time ,setTime]=useState(new Date());
  useEffect(()=>{
  const intervalid=setInterval(()=>{
    setTime(new Date())
  },1000);
  return ()=>{
    clearInterval(intervalid);
  }
  },[]);
  function formattime(){
    let hour=time.getHours();
    const minutes=time.getMinutes();
    const second=time.getSeconds();
    const ampm=hour>=12 ?"PM":"AM";
    hour=hour%12;
    if(hour==0) hour =12;
    return `${padding(hour)}:${padding(minutes)}:${padding(second)}:${ampm}`; 
  }
  function padding(number){
    if(number<=9) return "0"+number;
    else return number
  }
    return (
     <div className="container">
        <span className="s">{formattime()}</span>
     </div>
    )
}
export default Digitalclock;
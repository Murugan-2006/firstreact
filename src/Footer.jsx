import "./App.css"
//import { useState ,useEffect} from "react";
import { useContext } from "react";
import { datacontext } from "./App";

function Footer(){
    //const [admit,setadmit]=useState(false);
  const data=useContext(datacontext);
       /* function getadmission(discount){
            console.log("THANK YOU FOR ADMISSION",props.name, discount,"% discount")
                setadmit(true);
            }*/
        //it is called automaticaly when the re rendering is happen 
        // in that useEffect hooks useEffect contain dependency on useState in this eg depepend on admit useState
       
        
    
    return (
          /*  props.name&&  <div className="card">
                    <img  src={props.link} alt="m"></img>
                    <h3>{props.name}</h3>
                    <p> COLLEGE FESS : {props.price}</p>
                    <p>EDUCATION IS MOST POWERFULL WEAPON -{props.name}</p>
                    <button  onClick={()=>getadmission(30)} style={{backgroundColor:"green"}}>GET ADMITTION</button>
                    <button  onClick={()=> props.delete(props.id)}style={{backgroundColor:"red"}}>Delete</button>
                <p> {admit?"already admitted":"now admitted"}</p>*/
        <p>{data}</p>
     
        ) }
      
export default Footer
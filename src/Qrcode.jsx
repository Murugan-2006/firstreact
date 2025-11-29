import cit from './assets/ssn.png';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { useState } from 'react';

import './Qrcode.css';
function Qrcode(){
    const [imgs,setimg]=useState();
    const [loading,setloading]=useState(false);
    const [data,setdata]=useState("murugan");
    const [size,setsize]=useState(0);
    function downloadqr(){
        fetch(imgs).then((response)=>response.blob())
        .then((blob)=>{
            const link=document.createElement("a");
            link.href=URL.createObjectURL(blob);
            link.download="qrcode.png";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

        });
    }

    async function generateqr(){
     setloading(true);
     try{
        const url=`https://api.qrserver.com/v1/create-qr-code/?size=${size}X${size}&data=${encodeURIComponent(data)}`;
        setimg(url);
     }catch(error){

     }
     finally{
        setloading(false);
     }

    }
    return (
  <div  className="main-container">
     <img src={imgs} alt="jcb"></img>
     <div className="sub-container">
        <label for="url" className="url">
            DATA FOR URL INPUT:
        </label>
        <input type="text"  onChange={(e)=>setdata(e.target.value)}placeholder="ENTER THE URL " id='urlid'></input>
        <br></br>
        <label for ="size" className="size">
            ENTER THE SIZE OF QR CODE:
        </label>
        <input type="number" id='urlid' onChange={(e)=>setsize(e.target.value)}placeholder="enter the size eg.. 150">
        </input>
        <br></br>
        <button className="btn btn-primary btn-lg" id="generate"  disabled={loading} onClick={generateqr}> GENERATE THE QR CODE</button>
        <button className="btn btn-success btn-lg" id="download" onClick={downloadqr}> DOWNLOAD  QR CODE</button>

     </div>
  </div>

    )
}
export default Qrcode;
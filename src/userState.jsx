import React,{useState} from 'react';
function UserState(){
    const [Name,setName]=useState("Murugan");
    const [age,setAge]=useState(0);
    const [Address,setAddress]=useState("");
    const [colors,setColor]=useState();

    function increment(event){
setName(event.target.value);
    }
    function decrement(event){
setAge(event.target.value);
    }
    function text(event){
        setAddress(event.target.value);
            }
            function color(event){
                setColor(event.target.value);
                    }
    return (
        <div className="main">
            <p className="para">i</p>
            <input value={Name} className="buttoni" onChange={increment} ></input>
           <p>Name is {Name}</p>
           <input value={age} className="buttoni" onChange={decrement} ></input>
           <p>Name is {age}</p>
           <textarea value={Address} className="buttoni" onChange={text} ></textarea>
           <p>Name is {Address}</p>
           <input  type="color" className="buttoni" onChange={color} ></input>
           <p style={{backgroundColor:colors}}>  the color is {colors}</p>

        </div>
    )
}

rafce
export default UserState;
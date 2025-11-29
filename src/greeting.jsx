function Greeting(props){
    if(props.islogging){
        return <h2 className="welcome">welcome to {props.name} </h2>
    }
    else{
     return <h2 className="login">please firstof login in </h2>
    }
}
export default Greeting
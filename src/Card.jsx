import cit from './assets/download.jpg'
function Card(props){
    const styles={
        backgroundColor:"blue",
        color:"white",
        padding :"10px",
       borderRadius:"10px",
       border: "none",
       fontFamily:"'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif",
       
    }
    return (
        <div className="card">
            <img className="card-img" src={cit} alt="cit chennai"></img>
            <h2 className="card-head">CHENNAI INSTITUTE OF TECHNOLOGY</h2>
            <p className="card-para">It is number one engineering college in Chennai </p>
         <button style={styles}> Click Admission</button>
         <div className="props">
          <p><u>props concept</u > </p>
          <p>Name:{props.name}</p>
          <p>Age:{props.age}</p>
          <p>Student:{props.isstudent? "YES" :"NO"}</p>
</div>
        </div>
        
    );
}
    

export default Card
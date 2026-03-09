
import "./Card.css";
const Card = ({title,text,image})=>{
    return(
      
        <div className="card" >
  <img src= {image} className="card-img-top" alt={title} />
  <div className="card-body text-center">
    <h5 className="card-title">{title}</h5>
    <p className="card-text">{text}</p>
    <a href="#" className="btn btn-primary">Go somewhere</a>
  </div>
</div>
    )
}
export default Card;
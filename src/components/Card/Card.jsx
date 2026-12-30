import "./Card.css"

function Card({ title , descripation , price , img}){
    return(
        <>
            <div className="card">

                <img  src={img} />

                <h2>{title}</h2>

                <p>{descripation}</p>

                <h3>{price}</h3>

                <button className="card-btn">Buy now</button>
            </div>
        </>
    )
}

export default Card;
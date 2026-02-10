import "./Card.css";

const Card = ({ name, price, description, image }) => {
  return (
    <div className="card">
      {image && <img className="card-img" src={image} alt={name} />}

      <h2 className="card-title">{name}</h2>
      <p className="card-price">${price}</p>
      <p className="card-desc">{description}</p>
    </div>
  );
};

export default Card;
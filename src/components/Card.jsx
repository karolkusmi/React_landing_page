import { useState } from "react";

function CardItem({ titulo, texto, imagen }) {
  const [liked, setLiked] = useState(false); 

  const toggleLike = () => setLiked(!liked); 

  
  const cardStyle = {
    border: liked ? "2px solid #28a745" : "1px solid #ddd",
    boxShadow: liked ? "0 0 10px rgba(40, 167, 69, 0.5)" : "none",
    transition: "all 0.3s",
    width: "18rem",
  };

  return (
    <div className="card" style={cardStyle}>
      <img src={imagen} className="card-img-top" alt={titulo} />
      <div className="card-body">
        <h5 className="card-title">{titulo}</h5>
        <p className="card-text">{texto}</p>

       
        <button className="btn btn-success" onClick={toggleLike}>
          {liked ? "❤️ Favorito" : "🤍 Me gusta"}
        </button>

        {liked && <p className="text-success mt-2">¡Añadido a favoritos!</p>}
      </div>
    </div>
  );
}

export default CardItem;

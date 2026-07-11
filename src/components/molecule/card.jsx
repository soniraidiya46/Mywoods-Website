function Card({ item }) {
  const imageSrc = item.image || item.imageUrl || item.img || item.photo;

  return (
    <div className="card">
      <img src={imageSrc} alt={item.name || item.title} className="card-image" />

      <div className="card-content">
        <span className="category">{item.type || item.category}</span>
        <h2>{item.name || item.title}</h2>
        <p>{item.description}</p>

        <div className="card-footer">
          <h3>${item.pricePerUnit || item.price}</h3>
          <button>Book Now</button>
        </div>
      </div>
    </div>
  );
}

export default Card;
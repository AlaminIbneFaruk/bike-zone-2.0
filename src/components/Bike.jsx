const Bike = ({ bike }) => {
  const { name, type, brand, price, image } = bike;
  return (
    <div className="card bg-base-100 min-h-[40vh] shadow-sm">
      <figure className="max-h-60 ">
        <img src={image} alt={name} className="h-full object-cover" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">
          {name}
          <div className="badge badge-secondary">{brand}</div>
        </h2>
        <div className="badge badge-outline">{type}</div>
        <p>
          A card component has a figure, a body part, and inside body there are
          title and actions parts
        </p>
        <div className="card-actions">
          <div className="badge badge-outline badge-success font-bold text-2xl px-8 py-4">
            {price}
          </div>
          <button className="btn btn-primary btn-block">Buy Now</button>
        </div>
      </div>
    </div>
  );
};

export default Bike;

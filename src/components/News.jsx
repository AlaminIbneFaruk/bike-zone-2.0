const News = ({ news }) => {
  const { title, description, date, category } = news;
  return (
    <div className="card card-side bg-base-100 min-h-[40vh] shadow-sm">
      <div className="card-body">
        <h2 className="card-title flex justify-between">{title}</h2>
        <div className="badge badge-secondary">{date}</div>
        <div className="badge badge-outline">{category}</div>
        <p className="">{description}</p>
        <div className="card-actions">
          <button className="btn btn-primary btn-block">Read More</button>
        </div>
      </div>
    </div>
  );
};

export default News;

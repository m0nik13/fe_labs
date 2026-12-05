function GoodsCard(props) {
  return (
    <article className="goods-card">
      <div className="goods-img-box">
        <img src={props.image} alt={props.name} />
      </div>
      <h4 className="goods-title">{props.name}</h4>
      <p className="goods-price">Ціна: {props.price} грн</p>
    </article>
  );
}

export default GoodsCard;
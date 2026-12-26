import { Link, useParams } from "react-router-dom";
import useFetch from "../useFetch";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const { data, loading, error } = useFetch(`https://dummyjson.com/products/${id}`);
  const { addToCart } = useCart();

  if (loading) return <p className="status">Loading product…</p>;
  if (error) return <p className="status error">Could not load product: {error}. <Link to="/">Back to shop</Link></p>;

  const { title, description, price, thumbnail, rating, stock, category, reviews = [] } = data;

  return (
    <>
      <Link to="/">Back to shop</Link>
      <div className="details">
        <img src={thumbnail} alt={title} />
        <div>
          <h1>{title}</h1>
          <p className="muted">{category}, ★ {rating}</p>
          <p>{description}</p>
          <p className="price">${price}</p>
          <p>{stock > 0 ? `${stock} in stock` : "Out of stock"}</p>
          <button disabled={stock === 0} onClick={() => addToCart(data)}>Add to cart</button>
        </div>
      </div>
      <h2>Reviews</h2>
      <ul>
        {reviews.map((r, i) => (
          <li key={i}><strong>{r.reviewerName}</strong> (★ {r.rating}): {r.comment}</li>
        ))}
      </ul>
    </>
  );
}

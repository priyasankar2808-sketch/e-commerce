import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        if (!response.ok) throw new Error("Product could not be found.");
        return response.json();
      })
      .then((data) => { if (active) setProduct(data); })
      .catch((err) => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  if (loading) return <Loading />;
  if (error || !product) return <ErrorMessage message={error || "Product not found."} />;
  return (
    <section className="details-page">
      <Link to="/" className="back-link">← Back to shop</Link>
      <div className="details-card">
        <div className="details-image"><img src={product.image} alt={product.title} /></div>
        <div className="details-copy">
          <span className="category-label">{product.category}</span>
          <h1>{product.title}</h1>
          <div className="rating detail-rating">★ {product.rating?.rate} <small>({product.rating?.count} reviews)</small></div>
          <p className="description">{product.description}</p>
          <div className="details-price">${product.price.toFixed(2)}</div>
          <button className="button button-primary" onClick={() => addToCart(product)}>Add to cart</button>
        </div>
      </div>
    </section>
  );
}
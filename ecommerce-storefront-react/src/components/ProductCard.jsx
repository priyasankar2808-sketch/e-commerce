import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-wrap" aria-label={`View ${product.title}`}>
        <img src={product.image} alt={product.title} loading="lazy" />
      </Link>
      <div className="product-info">
        <span className="category-label">{product.category}</span>
        <Link to={`/product/${product.id}`} className="product-title">{product.title}</Link>
        <div className="product-meta">
          <strong>${product.price.toFixed(2)}</strong>
          <span className="rating">★ {product.rating?.rate ?? "—"} <small>({product.rating?.count ?? 0})</small></span>
        </div>
        <button className="button button-primary add-button" onClick={() => addToCart(product)}>Add to cart</button>
      </div>
    </article>
  );
}
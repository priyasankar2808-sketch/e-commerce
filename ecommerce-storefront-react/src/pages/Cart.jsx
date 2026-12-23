import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, increase, decrease, removeFromCart, grandTotal, clearCart } = useCart();

  if (cart.length === 0) {
    return <section className="cart-page"><div className="empty-cart"><div className="empty-icon">🛍</div><h1>Your cart is empty</h1><p>Looks like you haven’t added anything yet.</p><Link className="button button-primary" to="/">Continue shopping</Link></div></section>;
  }

  return (
    <section className="cart-page">
      <div className="section-heading"><div><p className="eyebrow">YOUR SELECTION</p><h1>Shopping cart</h1></div><button className="text-button" onClick={clearCart}>Clear cart</button></div>
      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <article className="cart-item" key={item.id}>
              <Link to={`/product/${item.id}`} className="cart-item-image"><img src={item.image} alt={item.title} /></Link>
              <div className="cart-item-info"><Link to={`/product/${item.id}`} className="product-title">{item.title}</Link><span className="muted">${item.price.toFixed(2)} each</span><button className="remove-button" onClick={() => removeFromCart(item.id)}>Remove</button></div>
              <div className="quantity-control"><button onClick={() => decrease(item.id)} aria-label={`Decrease ${item.title} quantity`}>−</button><span>{item.quantity}</span><button onClick={() => increase(item.id)} aria-label={`Increase ${item.title} quantity`}>+</button></div>
              <strong className="item-total">${(item.price * item.quantity).toFixed(2)}</strong>
            </article>
          ))}
        </div>
        <aside className="summary-card"><h2>Order summary</h2><div className="summary-line"><span>Items</span><span>{cart.reduce((n, item) => n + item.quantity, 0)}</span></div><div className="summary-line"><span>Subtotal</span><strong>${grandTotal.toFixed(2)}</strong></div><div className="summary-line muted"><span>Shipping</span><span>Calculated at checkout</span></div><div className="summary-total"><span>Total</span><strong>${grandTotal.toFixed(2)}</strong></div><button className="button button-primary checkout-button" onClick={() => window.alert("Checkout is a demo feature for this frontend project.")}>Proceed to checkout</button><Link to="/" className="continue-link">← Continue shopping</Link></aside>
      </div>
    </section>
  );
}
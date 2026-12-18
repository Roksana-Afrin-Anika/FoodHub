import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const { items, increase, decrease, removeItem, clearCart, totalPrice } =
    useCart();
  const [ordered, setOrdered] = useState(false);

  const handleCheckout = () => {
    clearCart();
    setOrdered(true);
  };

  if (ordered) {
    return (
      <div className="message">
        <div className="emoji">🎉</div>
        <h2>Order placed!</h2>
        <p>This is a demo checkout, so no payment was taken.</p>
        <Link to="/" className="btn" style={{ marginTop: 20 }}>
          Back to recipes
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="message">
        <div className="emoji">🛒</div>
        <p>Your cart is empty.</p>
        <Link to="/" className="btn" style={{ marginTop: 20 }}>
          Browse recipes
        </Link>
      </div>
    );
  }

  return (
    <div className="detail">
      <Link to="/" className="back">
        ← Continue browsing
      </Link>
      <h1 className="cart-title">Your cart</h1>

      <div className="cart-layout">
        <div className="cart-list">
          {items.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.thumb} alt={item.name} />
              <div className="cart-info">
                <h3>{item.name}</h3>
                <p className="muted">${item.price.toFixed(2)} each</p>
                <div className="qty">
                  <button
                    onClick={() => decrease(item.id)}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span>{item.qty}</span>
                  <button
                    onClick={() => increase(item.id)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="cart-right">
                <strong>${(item.price * item.qty).toFixed(2)}</strong>
                <button className="remove" onClick={() => removeItem(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="panel summary">
          <h2>Order summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Delivery</span>
            <span>Free</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <button className="btn full" onClick={handleCheckout}>
            Checkout (demo)
          </button>
          <button className="link-btn" onClick={clearCart}>
            Clear cart
          </button>
        </aside>
      </div>
    </div>
  );
}

export default Cart;

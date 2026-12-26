import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CheckoutForm from "../components/CheckoutForm";

export default function Cart() {
  const { cart, changeQty, removeItem, clearCart, total } = useCart();
  const [customer, setCustomer] = useState("");

  const placeOrder = ({ name }) => {
    setCustomer(name);
    clearCart();
  };

  if (customer) return <p className="status">Thank you, {customer}. Your demo order is placed. <Link to="/">Keep shopping</Link></p>;
  if (cart.length === 0) return <p className="status">Your cart is empty. <Link to="/">Browse products</Link></p>;

  return (
    <div className="cart">
      <section>
        <h1>Your cart</h1>
        {cart.map(({ id, title, price, thumbnail, qty }) => (
          <div className="item" key={id}>
            <img src={thumbnail} alt={title} />
            <div>
              <h3>{title}</h3>
              <p>${price}</p>
              <div className="row">
                <button aria-label="Decrease" onClick={() => changeQty(id, -1)}>−</button>
                <span>{qty}</span>
                <button aria-label="Increase" onClick={() => changeQty(id, 1)}>+</button>
                <button className="link" onClick={() => removeItem(id)}>Remove</button>
              </div>
            </div>
          </div>
        ))}
        <p className="price">Total: ${total.toFixed(2)}</p>
      </section>
      <CheckoutForm onOrder={placeOrder} />
    </div>
  );
}

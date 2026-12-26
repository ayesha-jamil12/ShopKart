import { useState } from "react";

const empty = { name: "", email: "", address: "" };

export default function CheckoutForm({ onOrder }) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");

  const handleChange = ({ target: { name, value } }) => setForm({ ...form, [name]: value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Object.values(form).find((v) => !v.trim()) !== undefined)
      return setError("Please fill in all fields.");
    onOrder(form);
  };

  return (
    <form className="checkout" onSubmit={handleSubmit}>
      <h2>Checkout</h2>
      <input name="name" placeholder="Full name" value={form.name} onChange={handleChange} required />
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
      <textarea name="address" placeholder="Delivery address" value={form.address} onChange={handleChange} required />
      {error && <p className="error">{error}</p>}
      <button type="submit">Place order</button>
    </form>
  );
}

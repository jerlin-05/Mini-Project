export default function OrderSummary({ cart }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  return (
    <div>
      <h2>Order Summary</h2>
      {cart.map(item => (
        <p key={item.id}>{item.name} x {item.qty} = ₹{item.price * item.qty}</p>
      ))}
      <h3>Total: ₹{total}</h3>
      <p>✅ Order Placed! Thank you for ordering.</p>
    </div>
  );
}

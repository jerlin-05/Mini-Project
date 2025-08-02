export default function Cart({ cart, clearCart, goToSummary }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  return (
    <div className="cart">
      <h3>Cart</h3>
      {cart.length === 0 ? <p>Cart is empty</p> : (
        <>
          <ul>
            {cart.map(item => (
              <li key={item.id}>{item.name} x {item.qty} = ₹{item.price * item.qty}</li>
            ))}
          </ul>
          <p>Total: ₹{total}</p>
          <button onClick={clearCart}>Clear Cart</button>
          <button onClick={goToSummary}>Checkout</button>
        </>
      )}
    </div>
  );
}

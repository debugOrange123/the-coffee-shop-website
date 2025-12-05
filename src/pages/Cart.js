import React from "react";

const Cart = ({ cart, increment, decrement }) => {
  const grandTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cart.length === 0) return <h2>Your Cart is empty</h2>;

  return (
    <div>
      <h1>Your Cart</h1>
      <ul style={{listStyle:"none"}}>
        {cart.map(item => (
          <li key={item.id} style={{marginBottom:"20px"}}>
            <img src={item.img} width={80} alt={item.name} />
            
            <span>{item.name} – ₹{item.price}</span>
            <div>
              <button onClick={() => decrement(item.id)}>-</button>
              <span style={{margin:"0 10px"}}>{item.qty}</span>
              <button onClick={() => increment(item.id)}>+</button>
            </div>
            <p>Total: ₹{item.price * item.qty}</p>
          </li>
        ))}
      </ul>
      <h3>Grand Total: ₹{grandTotal}</h3>
    </div>
  );
};

export default Cart;

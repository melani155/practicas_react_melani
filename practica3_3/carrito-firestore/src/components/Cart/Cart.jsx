import React from "react";

function Cart({ cart, removeFromCart }) {
  return (
    <div>
      <h2>Carrito</h2>
      {cart.length === 0 ? (
        <p>Tu carrito está vacío</p>
      ) : (
        cart.map((item, index) => (
          <div key={index}>
            <h3>{item.name}</h3>
            <p>${item.price}</p>
            <button onClick={() => removeFromCart(index)}>Eliminar</button>
          </div>
        ))
      )}
    </div>
  );
}

export default Cart;

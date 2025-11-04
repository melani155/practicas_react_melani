import styles from "./CartSidebar.module.css";

export function CartSidebar({ cartItems }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className={styles.sidebar}>
      <h2>Tu Carrito</h2>

      {cartItems.length === 0 ? (
        <p>No hay productos en el carrito.</p>
      ) : (
        <ul>
          {cartItems.map((item, index) => (
            <li key={index}>
              {item.name} - ${item.price}
            </li>
          ))}
        </ul>
      )}

      <h3>Total: ${total}</h3>
    </div>
  );
}

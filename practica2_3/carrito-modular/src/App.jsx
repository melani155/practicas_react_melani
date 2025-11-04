import { useState } from "react";
import styles from "./App.module.css";
import { ProductList } from "./components/ProductList/ProductList.jsx";
import { CartSidebar } from "./components/CartSidebar/CartSidebar.jsx";

export function App() {
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Carrito de Compras</h1>
      <div className={styles.content}>
        <ProductList onAddToCart={handleAddToCart} />
        <CartSidebar cartItems={cartItems} />
      </div>
    </div>
  );
}

export default App;

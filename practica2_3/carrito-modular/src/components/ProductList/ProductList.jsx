import { ProductCard } from "../ProductCard/ProductCard.jsx";
import styles from "./ProductList.module.css";

export function ProductList({ onAddToCart }) {
  const products = [
    { id: 1, name: "Camisa Roja", price: 300, image: "/images/red-shirt.jpg" },
    { id: 2, name: "Camisa Azul", price: 250, image: "/images/blue-shirt.jpg" },
    { id: 3, name: "Camisa Negra", price: 280, image: "/images/black-shirt.jpg" },
  ];

  return (
    <div className={styles.grid}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}

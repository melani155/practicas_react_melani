import styles from './Main.module.css';
import ProductCard from '../ProductCard/ProductCard';

// Importamos tus imágenes locales desde src/assets/
import blanca from '../../assets/camisa_blanca.png';
import negra from '../../assets/camisa_negra.png';
import azul from '../../assets/camisa_azul.png';

const Main = () => (
  <main className={styles.main}>
    <ProductCard image={blanca} title="Camisa Blanca" price="19.99" />
    <ProductCard image={negra} title="Camisa Negra" price="24.99" />
    <ProductCard image={azul} title="Camisa Azul" price="15.00" />
  </main>
);

export default Main;

import { FaHome, FaSearch, FaPlus, FaUser } from "react-icons/fa";
import styles from "./BottomNav.module.css";

export default function BottomNav() {
  return (
    <nav className={styles.nav}>
      <FaHome className={styles.icon} />
      <FaSearch className={styles.icon} />
      <div className={styles.add}>
        <FaPlus />
      </div>
      <FaUser className={styles.icon} />
    </nav>
  );
}

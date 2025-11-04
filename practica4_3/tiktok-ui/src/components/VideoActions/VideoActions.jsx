import { FaHeart, FaCommentDots, FaShare } from "react-icons/fa";
import styles from "./VideoActions.module.css";

export default function VideoActions({ likes }) {
  return (
    <div className={styles.actions}>
      <div className={styles.action}>
        <FaHeart />
        <span>{likes}</span>
      </div>
      <div className={styles.action}>
        <FaCommentDots />
        <span>30</span>
      </div>
      <div className={styles.action}>
        <FaShare />
        <span>18</span>
      </div>
    </div>
  );
}

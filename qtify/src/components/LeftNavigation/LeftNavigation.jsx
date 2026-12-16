
import React from "react";
import styles from "../Carousel/Carousel.module.css";

function LeftNavigation({ onClick, hidden }) {
  if (hidden) return null;

  return (
    <button
      className={`${styles.navigation} ${styles.left}`}
      onClick={onClick}
      aria-label="Previous albums"
    >
      &#8249;
    </button>
  );
}

export default LeftNavigation;

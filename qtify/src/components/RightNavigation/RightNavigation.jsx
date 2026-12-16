
import React from "react";
import styles from "../Carousel/Carousel.module.css";

function RightNavigation({ onClick, hidden }) {
  if (hidden) return null;

  return (
    <button
      className={`${styles.navigation} ${styles.right}`}
      onClick={onClick}
      aria-label="Next albums"
    >
      &#8250;
    </button>
  );
}

export default RightNavigation;

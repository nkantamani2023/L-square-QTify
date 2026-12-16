
import React from "react";
import { Chip } from "@mui/material";
import styles from "./Card.module.css";

function Card({ image, follows, likes, title }) {
  const count = likes !== undefined ? likes : follows;
  const label = likes !== undefined ? "Likes" : "Follows";

  return (
    <div className={styles.card}>
      <div className={styles.cardImage}>
        <img src={image} alt={title} />

        <div className={styles.cardContent}>
          <Chip
            label={`${count} ${label}`}
            size="small"
            className={styles.followChip}
          />
        </div>
      </div>

      <p className={styles.cardTitle}>{title}</p>
    </div>
  );
}

export default Card;

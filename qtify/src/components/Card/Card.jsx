
import React from "react";
import { Chip } from "@mui/material";
import styles from "./Card.module.css";

function Card({ image, follows, title }) {
  return (
    <div className={styles.card}>
      <div className={styles.cardImage}>
        <img src={image} alt={title} />

        <div className={styles.cardContent}>
          <Chip
            label={`${follows} Follows`}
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

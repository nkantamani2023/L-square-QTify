
import React, { useState } from "react";
import styles from "./Section.module.css";
import Carousel from "../Carousel/Carousel";

function Section({ title, data, renderItem }) {
  const [showAll, setShowAll] = useState(false);

  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2>{title}</h2>

        <button onClick={() => setShowAll(!showAll)}>
          {showAll ? "Collapse" : "Show all"}
        </button>
      </div>

      {showAll ? (
        <div className={styles.cardGrid}>
          {data.map((item) => renderItem(item))}
        </div>
      ) : (
        <Carousel data={data} renderItem={renderItem} />
      )}
    </section>
  );
}

export default Section;

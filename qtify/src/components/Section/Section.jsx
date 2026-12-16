
import React, { useState } from "react";
import styles from "./Section.module.css";

function Section({ title, data, renderItem }) {
  const [showAll, setShowAll] = useState(false);

  const visibleData = showAll ? data : data.slice(0, 7);

  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2>{title}</h2>

        {data.length > 7 && (
          <button onClick={() => setShowAll(!showAll)}>
            {showAll ? "Collapse" : "Show all"}
          </button>
        )}
      </div>

      <div className={styles.cardGrid}>
        {visibleData.map((item) => renderItem(item))}
      </div>
    </section>
  );
}

export default Section;

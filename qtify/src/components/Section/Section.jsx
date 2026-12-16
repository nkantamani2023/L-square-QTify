
import React, { useState } from "react";
import styles from "./Section.module.css";
import Carousel from "../Carousel/Carousel";

function Section({
  title,
  data,
  renderItem,
  showToggle = true,
  headerContent,
}) {
  const [showAll, setShowAll] = useState(false);

  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2>{title}</h2>

        {showToggle && (
          <button onClick={() => setShowAll(!showAll)}>
            {showAll ? "Collapse" : "Show all"}
          </button>
        )}
      </div>

      {headerContent && (
        <div className={styles.sectionTabs}>
          {headerContent}
        </div>
      )}

      {showAll && showToggle ? (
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

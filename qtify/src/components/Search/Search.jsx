
import React from "react";
import styles from "./Search.module.css";
import SearchIcon from "../../assets/search-icon.svg";

function Search({ placeholder }) {
  return (
    <div className={styles.wrapper}>
      <input
        type="text"
        className={styles.search}
        placeholder={placeholder}
      />

      <button className={styles.searchButton} type="button">
        <img src={SearchIcon} alt="Search" />
      </button>
    </div>
  );
}

export default Search;

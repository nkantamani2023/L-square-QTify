
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Tabs, Tab } from "@mui/material";

import Card from "../Card/Card";
import Section from "../Section/Section";

function Songs() {
  const [songs, setSongs] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("all");

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const response = await axios.get(
          "https://qtify-backend.labs.crio.do/songs"
        );
        setSongs(response.data);
      } catch (error) {
        console.error("Error fetching songs:", error);
      }
    };

    const fetchGenres = async () => {
      try {
        const response = await axios.get(
          "https://qtify-backend.labs.crio.do/genres"
        );
        setGenres(response.data.data);
      } catch (error) {
        console.error("Error fetching genres:", error);
      }
    };

    fetchSongs();
    fetchGenres();
  }, []);

  const filteredSongs =
    selectedGenre === "all"
      ? songs
      : songs.filter(
          (song) => song.genre.key === selectedGenre
        );

  const orderedGenres = ["rock", "pop", "jazz", "blues"];

  const sortedGenres = [...genres].sort(
    (a, b) =>
      orderedGenres.indexOf(a.key) -
      orderedGenres.indexOf(b.key)
  );

  return (
    <Section
      title="Songs"
      data={filteredSongs}
      showToggle={false}
      headerContent={
        <Tabs
          value={selectedGenre}
          onChange={(event, newValue) =>
            setSelectedGenre(newValue)
          }
          sx={{
            minHeight: "40px",
            marginBottom: "16px",
            "& .MuiTabs-indicator": {
              backgroundColor: "#34C94B",
              height: "3px",
            },
            "& .MuiTab-root": {
              color: "white",
              textTransform: "none",
              fontFamily: "Poppins",
              fontWeight: 600,
              minWidth: "auto",
              minHeight: "40px",
              padding: "8px 16px",
            },
            "& .Mui-selected": {
              color: "#34C94B !important",
            },
          }}
        >
          <Tab label="All" value="all" />
          {sortedGenres.map((genre) => (
            <Tab
              key={genre.key}
              label={genre.label}
              value={genre.key}
            />
          ))}
        </Tabs>
      }
      renderItem={(song) => (
        <Card
          key={song.id}
          image={song.image}
          likes={song.likes}
          title={song.title}
        />
      )}
    />
  );
}

export default Songs;

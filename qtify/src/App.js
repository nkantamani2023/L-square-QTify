
import React, { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Card from "./components/Card/Card";
import Section from "./components/Section/Section";

import "./App.css";
import Songs from "./components/Songs/Songs";

function App() {
  const [topAlbums, setTopAlbums] = useState([]);
  const [newAlbums, setNewAlbums] = useState([]);

  useEffect(() => {
    const fetchTopAlbums = async () => {
      try {
        const response = await axios.get(
          "https://qtify-backend.labs.crio.do/albums/top"
        );

        setTopAlbums(response.data);
      } catch (error) {
        console.error("Error fetching albums:", error);
      }
    };

    const fetchNewAlbums = async () => {
    try {
      const response = await axios.get(
        "https://qtify-backend.labs.crio.do/albums/new"
      );

      setNewAlbums(response.data);
    } catch (error) {
      console.error("Error fetching new albums:", error);
    }
  };
    fetchTopAlbums();
    fetchNewAlbums();
  }, []);

return (
  <div className="App">
    <Navbar />
    <Hero />

    <Section
      title="Top Albums"
      data={topAlbums}
      renderItem={(album) => (
        <Card
          key={album.id}
          image={album.image}
          follows={album.follows}
          title={album.title}
        />
      )}
    />

    <Section
      title="New Albums"
      data={newAlbums}
      renderItem={(album) => (
        <Card
          key={album.id}
          image={album.image}
          follows={album.follows}
          title={album.title}
        />
      )}
    />
    <Songs />
  </div>
);
}

export default App;

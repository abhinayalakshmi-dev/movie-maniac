import React from "react";
import "./App.css";
import fire from "./assets/fire.png";
import star from "./assets/glowing-star.png";
import party from "./assets/partying-face.png";
import NavBar from "./Components/NavBar/NavBar";
import MovieList from "./Components/MovieList/MovieList";

const App = () => {
  return (
    <div className="app">
      <NavBar />
      <MovieList type="popular" title="popular" emoji={fire} />
      <MovieList type="top_rated" title="Top Rated" emoji={star} />
      <MovieList type="upcoming" title="Up Coming" emoji={party} />
    </div>
  );
};

export default App;

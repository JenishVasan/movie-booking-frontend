// import "../assets/card.css"

import { useEffect, useState } from "react";
// import "./movies.css";

function Movies() {
  const [movies, setMovies] = useState([]);

  
  useEffect(() => {
    fetch("http://localhost:3000/getMovies")
      .then(res => res.json())
      .then(data => setMovies(data.data))
      .catch(err => console.log(err));
  }, []);
  return (
    <div className="container">
      {movies.map((movie) => (
        <div className="card" key={movie._id}>
          
          <img src={movie.posterUrl} alt={movie.title} />

          <div className="card-body">
            <h2>{movie.title}</h2>
            <p className="desc">{movie.description}</p>

            <div className="info">
              <span>{movie.durationInMinutes} min</span>
              <span>{movie.genre.join(", ")}</span>
            </div>

            <div className="info">
              <span>{movie.language.join(", ")}</span>
              <span>{new Date(movie.releaseDate).toLocaleDateString()}</span>
            </div>
          </div>

        </div>
      ))}
    </div>
  );
}

export default Movies;
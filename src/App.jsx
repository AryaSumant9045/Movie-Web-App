import React from "react";
import Search from "./components/Search";
import { useState, useEffect } from "react";
import Spinner from "./components/Spinner";
import MovieCard from "./components/MovieCard";
import { useDebounce } from "react-use"; //for reducing api call in optimizing search
//API= Application programming interface - a set of rules that allow one software application to talk other
const API_BASE_URL = 'https://api.themoviedb.org/3';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY


const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

const App = () => {
  const [SearchTerm, setSearchTerm] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [debounceSearchTerm, setDebounceSearchTerm] = useState(' ')
  
  //Debounce the search term to prevent the too many API requests
  // by waiting for the user to stop typing for 500ms
  useDebounce(() => {
  setDebounceSearchTerm(SearchTerm);
  }, 500, [SearchTerm]);

  // console.log("ALL ENV:", import.meta.env);
  // console.log("TOKEN:", import.meta.env.VITE_TMDB_API_KEY?.slice(0,10));

  const fetchMovies = async (query = '') => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const endpoint =query ?`https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}`: `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;

      const response = await fetch(endpoint, API_OPTIONS);

      if (!response.ok) {
        throw new Error("Failed to fetch movies");
      }

      const data = await response.json();
      console.log(data);

      if (data.Response === "False") {
        setErrorMessage(data.error || "Failed to fetch movies");
        setMovieList([]);
        return;
      }
      setMovieList(data.results || []); // putting content to hook
    } catch (error) {
      console.error(`Error Fetching Movies: ${error}`);
      setErrorMessage("Error Fetching movies, please try again");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies(debounceSearchTerm);
  }, [debounceSearchTerm]);

  return (
    <main>
      <div className="pattern" />
      <div className="wrapper">
        <header>
          <img
            className="mx-auto h-[30vh] object-cover"
            src="./image.png"
            alt="Hero banner"
          />
          <h1>
            Find the <span className="gradient-text-shine">Movies</span> You
            will enjoy without the Hassle
          </h1>
          <Search SearchTerm={SearchTerm} setSearchTerm={setSearchTerm} />
        </header>

        <section className="all-movies mx-28 ">
          <h2 className="mt-[40px]">All Movies</h2>
          {isLoading ? (
            <Spinner/>
          ) : errorMessage ? (
            <p className="text-red-500">{errorMessage}</p>
          ) : (
            <ul className="grid grid-cols-4 place-items-left gap-4">
              {movieList.map((movie) => {
                return (
                  <MovieCard key={movie.id} movie = {movie}/>
                );
              })}
            </ul>
          )}
        </section>
      </div>
      <h1 className="text-white">{SearchTerm}</h1>
    </main>
  );
};

export default App;

// import { useEffect, useState } from "react";

// function Card({ title }) {
//   const [count, setCount] = useState(0)
//   const [hasLiked, setHasLiked] = useState(false);

// useEffect(() => {
//   console.log(`${title} has been liked: ${hasLiked}`)
// },[hasLiked])

//   return (
//     <div className="card" onClick={()=>setCount(count+1)}>
//       <h2>{title}<br/>{count || null}</h2>
//       <button onClick={() => setHasLiked(!hasLiked)}>
//         {hasLiked ? "❤️" : "🤍"}
//       </button>
//     </div>
//   );
// }

// function App() {
//   return (
//     <div className=" card-container">
//       <h2>Functional Arrow component</h2>
//       <Card title="Star Wars" rating={5} isCool={true} />
//       <Card title="Avatar" />
//       <Card title="The lion king" />
//     </div>
//   );
// }

// export default App;

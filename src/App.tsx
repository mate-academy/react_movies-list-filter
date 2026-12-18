import React, { useState } from 'react';
import './App.scss';
import { MoviesList } from './components/MoviesList';
import moviesFromServer from './api/movies.json';

export const App: React.FC = () => {
  const [searchedMovie, setSearchedMovie] = useState('');

  const filteredMovies = moviesFromServer.filter(movie => {
    return (
      movie.title
        .toLocaleLowerCase()
        .includes(searchedMovie.toLowerCase().trim()) ||
      movie.description
        .toLocaleLowerCase()
        .includes(searchedMovie.toLowerCase().trim())
    );
  });

  return (
    <div className="page">
      <div className="page-content">
        <div className="box">
          <div className="field">
            {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
            <label htmlFor="search-query" className="label">
              Search movie
            </label>

            <div className="control">
              <input
                type="text"
                id="search-query"
                value={searchedMovie}
                className="input"
                placeholder="Type search word"
                onChange={event => setSearchedMovie(event.target.value)}
              />
            </div>
          </div>
        </div>

        <MoviesList movies={filteredMovies} />
      </div>

      <div className="sidebar">Sidebar goes here</div>
    </div>
  );
};

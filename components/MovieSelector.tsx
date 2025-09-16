
import React from 'react';
import { Movie } from '../types';
import StarRating from './StarRating';

interface MovieSelectorProps {
  movies: Movie[];
  onSelectMovie: (movie: Movie) => void;
}

const MovieCard: React.FC<{ movie: Movie; onClick: () => void }> = ({ movie, onClick }) => (
  <div 
    className="group relative cursor-pointer overflow-hidden rounded-lg shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/20"
    onClick={onClick}
  >
    <img src={movie.posterUrl} alt={movie.title} className="w-full h-auto object-cover" />
    <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm rounded-full px-5 py-3 flex items-center gap-3 text-base font-bold">
        <StarRating rating={movie.rating} />
        <span className="text-white font-semibold text-xl">{movie.rating.toFixed(1)}</span>
    </div>
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"></div>
    <div className="absolute bottom-0 left-0 p-6 w-full">
      <h3 className="text-5xl font-bold text-white transition-transform duration-300 group-hover:translate-y-[-10px]">
        {movie.title}
      </h3>
      <p className="text-indigo-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        Book Now
      </p>
    </div>
  </div>
);

const MovieSelector: React.FC<MovieSelectorProps> = ({ movies, onSelectMovie }) => {
  return (
    <div className="flex flex-col items-center">
      <h2 className="text-5xl font-bold mb-12 text-center tracking-wide">Now Showing</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} onClick={() => onSelectMovie(movie)} />
        ))}
      </div>
    </div>
  );
};

export default MovieSelector;

import React, { useState } from 'react';
import { Movie } from './types';
import { MOVIES } from './constants';
import MovieSelector from './components/MovieSelector';
import BookingScreen from './components/BookingScreen';
import { TicketIcon } from './components/icons/TicketIcon';

const App: React.FC = () => {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const handleSelectMovie = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  const handleBackToHome = () => {
    setSelectedMovie(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <header className="bg-gray-800/50 backdrop-blur-sm p-4 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto flex justify-center items-center">
          <div className="flex items-center gap-3">
            <TicketIcon className="w-8 h-8 text-indigo-400" />
            <h1 className="text-3xl font-bold tracking-wider text-white">
              Cinematic Seats
            </h1>
          </div>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-8">
        {selectedMovie ? (
          <BookingScreen movie={selectedMovie} onBack={handleBackToHome} />
        ) : (
          <MovieSelector movies={MOVIES} onSelectMovie={handleSelectMovie} />
        )}
      </main>
      <footer className="text-center p-4 text-gray-500 text-sm mt-8">
        <p>&copy; {new Date().getFullYear()} Cinematic Seats. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;

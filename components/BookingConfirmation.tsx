
import React from 'react';
import { Movie, TicketClass } from '../types';
import { CheckCircleIcon } from './icons/CheckCircleIcon';

interface BookingConfirmationProps {
  details: {
    movie: Movie;
    seats: string[];
    ticketClass: TicketClass;
    totalPrice: number;
    showtime: string;
  };
  onClose: () => void;
}

const BookingConfirmation: React.FC<BookingConfirmationProps> = ({ details, onClose }) => {
  const { movie, seats, ticketClass, totalPrice, showtime } = details;

  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 transition-opacity duration-300"
        aria-labelledby="booking-confirmation-title"
        role="dialog"
        aria-modal="true"
    >
      <div className="bg-gray-800 rounded-xl shadow-2xl p-8 max-w-md w-full text-center transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale">
        <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h2 id="booking-confirmation-title" className="text-3xl font-bold mb-2 text-white">Booking Confirmed!</h2>
        <p className="text-gray-400 mb-6">Enjoy your movie experience.</p>
        <div className="text-left bg-gray-900/50 p-4 rounded-lg space-y-3 mb-8 border border-gray-700">
            <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm">Movie:</span>
                <p className="font-semibold text-lg">{movie.title}</p>
            </div>
             <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm">Showtime:</span>
                <p className="font-semibold">{showtime}</p>
            </div>
            <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm">Class:</span>
                <p className="font-semibold">{ticketClass}</p>
            </div>
            <div className="pt-2">
                <span className="text-gray-400 text-sm">Seats:</span>
                <div className="flex flex-wrap gap-2 mt-1">
                    {seats.sort().map(seat => (
                        <span key={seat} className="bg-indigo-400 text-white font-bold text-sm px-2 py-1 rounded-md">{seat}</span>
                    ))}
                </div>
            </div>
            <div className="pt-3 mt-3 border-t border-gray-700 flex justify-between items-baseline">
                <span className="text-gray-400 text-sm">Total Price:</span>
                <p className="font-bold text-2xl text-indigo-400">&#8377; {totalPrice.toLocaleString('en-IN')}</p>
            </div>
        </div>
        <button
            onClick={onClose}
            className="w-full bg-indigo-500 text-white font-bold py-3 rounded-lg text-lg hover:bg-indigo-400 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-opacity-75"
        >
            Awesome!
        </button>
      </div>
       <style>{`
        @keyframes fade-in-scale {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fade-in-scale {
          animation: fade-in-scale 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default BookingConfirmation;

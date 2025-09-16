
import React, { useMemo, useState } from 'react';
import { Movie, SeatStatus, TicketClass } from '../types';
import { TICKET_PRICES, SEAT_ROWS, SEATS_PER_ROW, MOCKED_BOOKED_SEATS } from '../constants';
import Seat from './Seat';
import { ChairIcon } from './icons/ChairIcon';
import BookingConfirmation from './BookingConfirmation';
import TrailerModal from './TrailerModal';
import { PlayIcon } from './icons/PlayIcon';

interface BookingScreenProps {
  movie: Movie;
  onBack: () => void;
}

interface ConfirmedBookingDetails {
    movie: Movie;
    seats: string[];
    ticketClass: TicketClass;
    totalPrice: number;
    showtime: string;
}

const BookingScreen: React.FC<BookingScreenProps> = ({ movie, onBack }) => {
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [bookedSeats, setBookedSeats] = useState<string[]>(MOCKED_BOOKED_SEATS);
  const [selectedClass, setSelectedClass] = useState<TicketClass>(TicketClass.Second);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [confirmedBookingDetails, setConfirmedBookingDetails] = useState<ConfirmedBookingDetails | null>(null);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);

  const handleSeatClick = (seatId: string) => {
    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((s) => s !== seatId)
        : [...prev, seatId]
    );
  };

  const totalPrice = useMemo(() => {
    return selectedSeats.length * TICKET_PRICES[selectedClass];
  }, [selectedSeats, selectedClass]);

  const handleBooking = () => {
    if (selectedSeats.length === 0) {
        alert("Please select at least one seat to book.");
        return;
    }
    if (!selectedTime) {
        alert("Please select a showtime.");
        return;
    }
    
    setConfirmedBookingDetails({
        movie,
        seats: [...selectedSeats],
        ticketClass: selectedClass,
        totalPrice: totalPrice,
        showtime: selectedTime,
    });

    setBookedSeats((prev) => [...prev, ...selectedSeats]);
    setSelectedSeats([]);
    setShowConfirmation(true);
  };

  const handleCloseConfirmation = () => {
      setShowConfirmation(false);
      setConfirmedBookingDetails(null);
  }

  const seatsGrid = useMemo(() => {
    const grid = [];
    for (let i = 0; i < SEAT_ROWS; i++) {
      const row = String.fromCharCode(65 + i);
      const rowSeats = [];
      for (let j = 1; j <= SEATS_PER_ROW; j++) {
        const seatId = `${row}${j}`;
        let status = SeatStatus.Available;
        if (bookedSeats.includes(seatId)) {
          status = SeatStatus.Booked;
        } else if (selectedSeats.includes(seatId)) {
          status = SeatStatus.Selected;
        }
        rowSeats.push(
          <Seat
            key={seatId}
            id={seatId}
            status={status}
            onClick={handleSeatClick}
          />
        );
      }
      grid.push(
        <div key={row} className="flex items-center justify-center gap-4">
          <span className="w-4 text-sm font-medium text-gray-400">{row}</span>
          <div className="flex gap-4">{rowSeats.slice(0, SEATS_PER_ROW / 2)}</div>
          <div className="w-12"></div> {/* Aisle */}
          <div className="flex gap-4">{rowSeats.slice(SEATS_PER_ROW / 2)}</div>
          <span className="w-4 text-sm font-medium text-gray-400">{row}</span>
        </div>
      );
    }
    return grid;
  }, [selectedSeats, bookedSeats]);


  return (
    <div>
        {/* Movie Header */}
        <div className="relative rounded-xl overflow-hidden mb-8 shadow-lg bg-gray-900">
            <img 
                src={movie.posterUrl} 
                alt="" 
                className="absolute inset-0 w-full h-full object-cover blur-md scale-110 opacity-20" 
                aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/70 to-transparent" />
            <div className="relative z-10 flex flex-col md:flex-row gap-6 p-6 sm:p-8 items-start md:items-center">
                <img 
                    src={movie.posterUrl} 
                    alt={`${movie.title} poster`} 
                    className="w-40 sm:w-48 h-auto rounded-lg shadow-2xl flex-shrink-0 border-4 border-gray-700" 
                />
                <div className="flex flex-col gap-3">
                    <button 
                        onClick={onBack} 
                        className="text-indigo-400 hover:text-indigo-300 transition-colors self-start text-sm"
                    >
                        &larr; Back to Movies
                    </button>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                        {movie.title}
                    </h2>
                    <button
                        onClick={() => setIsTrailerOpen(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 text-white rounded-lg hover:bg-white/20 transition-colors w-fit"
                    >
                        <PlayIcon className="w-5 h-5" />
                        <span>Watch Trailer</span>
                    </button>
                </div>
            </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
        {/* Left side: Seating Chart */}
        <div className="flex-grow bg-gray-800/50 p-6 rounded-xl shadow-lg flex flex-col items-center">
            {/* Screen */}
            <div className="w-full max-w-2xl h-2 bg-white mb-2 rounded-t-full shadow-[0_0_20px_white]"></div>
            <p className="text-gray-400 mb-6 text-sm tracking-widest">SCREEN</p>

            <div className="flex flex-col gap-4">{seatsGrid}</div>
            
            {/* Legend */}
            <div className="mt-8 w-full max-w-lg self-center border-t border-gray-700 pt-6">
                <div className="flex justify-around items-center flex-wrap gap-4">
                    <div className="flex items-center gap-3" aria-label="Legend for available seats">
                        <div className="w-6 h-6 border-2 border-indigo-500/50 rounded-md" />
                        <span className="text-sm font-medium text-gray-300">Available</span>
                    </div>
                    <div className="flex items-center gap-3" aria-label="Legend for selected seats">
                        <div className="w-6 h-6 bg-blue-800 border-2 border-blue-700 rounded-md" />
                        <span className="text-sm font-medium text-blue-400">Selected</span>
                    </div>
                    <div className="flex items-center gap-3" aria-label="Legend for booked seats">
                         <div className="w-6 h-6 bg-black border-2 border-gray-800 rounded-md flex items-center justify-center">
                            <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        </div>
                        <span className="text-sm font-medium text-gray-500">Booked</span>
                    </div>
                </div>
            </div>
        </div>

        {/* Right side: Booking Summary */}
        <div className="w-full lg:w-96 flex-shrink-0 bg-gray-800 p-6 rounded-xl shadow-lg flex flex-col">
            <h3 className="text-2xl font-bold mb-4 border-b-2 border-gray-700 pb-2">Booking Summary</h3>
            
            <div className="mb-4">
                <p className="text-lg text-gray-300 mb-2">Select Showtime</p>
                <div className="space-y-3">
                    {Object.entries(movie.showtimes).map(([period, times]) => (
                        <div key={period}>
                            <p className="text-sm font-medium text-gray-400 mb-1">{period}</p>
                            <div className="flex flex-wrap gap-2">
                                {times.map(time => (
                                    <button
                                        key={time}
                                        onClick={() => setSelectedTime(time)}
                                        className={`px-3 py-1 rounded-md text-sm font-semibold transition-colors duration-200 ${selectedTime === time ? 'bg-indigo-500 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}
                                    >
                                        {time}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
            <div className="mb-4">
                <p className="text-lg text-gray-300 mb-2">Select Class</p>
                <div className="flex flex-col gap-2">
                    {Object.values(TicketClass).map((tClass) => (
                        <button key={tClass}
                            onClick={() => setSelectedClass(tClass)}
                            className={`p-3 rounded-lg text-left transition-all duration-200 ${selectedClass === tClass ? 'bg-indigo-500 text-white font-bold shadow-md' : 'bg-gray-700 hover:bg-gray-600'}`}
                        >
                            <div className="flex justify-between items-center">
                                <span>{tClass}</span>
                                <span className="font-semibold">&#8377; {TICKET_PRICES[tClass]}</span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            <div className="mb-4">
            <p className="text-lg text-gray-300">Selected Seats</p>
            <div className="h-20 overflow-y-auto bg-gray-900/50 p-2 rounded-md mt-2">
                {selectedSeats.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                        {selectedSeats.sort().map(seat => (
                            <span key={seat} className="bg-indigo-400 text-white font-bold text-sm px-2 py-1 rounded-md">{seat}</span>
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-400 italic text-center pt-5">No seats selected</p>
                )}
            </div>
            </div>

            <div className="mt-auto pt-4 border-t-2 border-gray-700">
                <div className="flex justify-between items-center text-2xl font-bold mb-4">
                    <span>Total:</span>
                    <span>&#8377; {totalPrice.toLocaleString('en-IN')}</span>
                </div>
                <button 
                    onClick={handleBooking}
                    disabled={selectedSeats.length === 0 || !selectedTime}
                    className="w-full bg-green-600 text-white font-bold py-3 rounded-lg text-lg hover:bg-green-500 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed disabled:text-gray-400"
                >
                    Book Tickets
                </button>
            </div>
        </div>
        </div>
        {showConfirmation && confirmedBookingDetails && (
            <BookingConfirmation
                details={confirmedBookingDetails}
                onClose={handleCloseConfirmation}
            />
        )}
        {isTrailerOpen && (
            <TrailerModal 
                trailerUrl={movie.trailerUrl}
                onClose={() => setIsTrailerOpen(false)}
            />
        )}
    </div>
  );
};

export default BookingScreen;
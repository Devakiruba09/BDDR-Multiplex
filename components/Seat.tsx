
import React from 'react';
import { SeatStatus } from '../types';

interface SeatProps {
  id: string;
  status: SeatStatus;
  onClick: (id: string) => void;
}

const Seat: React.FC<SeatProps> = ({ id, status, onClick }) => {
  const baseClasses = 'w-6 h-6 rounded-md transition-all duration-200 flex items-center justify-center';

  const statusClasses: Record<SeatStatus, string> = {
    [SeatStatus.Available]: 'border-2 border-indigo-500/50 hover:bg-indigo-500/20 hover:border-indigo-400 cursor-pointer',
    [SeatStatus.Selected]: 'bg-blue-800 border-2 border-blue-700 shadow-lg shadow-blue-500/50 cursor-pointer',
    [SeatStatus.Booked]: 'bg-black border-2 border-gray-800 cursor-not-allowed',
  };

  const handleClick = () => {
    if (status !== SeatStatus.Booked) {
      onClick(id);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={status === SeatStatus.Booked}
      className={`${baseClasses} ${statusClasses[status]} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-400`}
      aria-label={`Seat ${id}, status ${status}`}
    >
        {status === SeatStatus.Booked && (
            <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
        )}
    </button>
  );
};

export default Seat;
import { Movie, TicketClass } from './types';

export const MOVIES: Movie[] = [
  {
    id: 1,
    title: 'War',
    posterUrl: 'https://image.tmdb.org/t/p/original/4Rj8lR0wWv2LhfiIsfCINSb2iX2.jpg',
    rating: 7.8,
    trailerUrl: 'https://www.youtube.com/embed/tQ0mz7o_n1A',
    showtimes: {
      "Morning": ["10:00 AM", "11:30 AM"],
      "Afternoon": ["01:00 PM", "03:30 PM"],
      "Evening": ["06:00 PM", "07:15 PM"],
      "Night": ["09:30 PM", "10:45 PM"],
    }
  },
  {
    id: 2,
    title: 'Tiger 3',
    posterUrl: 'https://image.tmdb.org/t/p/original/yovm53N0RUf9I5nIq1J2g268uY.jpg',
    rating: 7.1,
    trailerUrl: 'https://www.youtube.com/embed/vEjTUDjjU6A',
    showtimes: {
      "Morning": ["09:45 AM", "11:15 AM"],
      "Afternoon": ["02:00 PM", "04:30 PM"],
      "Evening": ["06:15 PM", "07:30 PM"],
      "Night": ["09:45 PM", "11:00 PM"],
    }
  },
  {
    id: 3,
    title: 'Dhoom 3',
    posterUrl: 'https://image.tmdb.org/t/p/original/21sCsaYtS3P43GXDCH4sSDO63i.jpg',
    rating: 6.9,
    trailerUrl: 'https://www.youtube.com/embed/A-b2Y8mS-dY',
    showtimes: {
      "Morning": ["10:30 AM"],
      "Afternoon": ["01:30 PM", "04:00 PM"],
      "Evening": ["06:45 PM"],
      "Night": ["10:00 PM"],
    }
  },
  {
    id: 4,
    title: 'Jawan',
    posterUrl: 'https://image.tmdb.org/t/p/original/z56bV3b5Wt1I5n2YJz2i5S7pA2Y.jpg',
    rating: 8.5,
    trailerUrl: 'https://www.youtube.com/embed/COv52Qyctws',
    showtimes: {
      "Morning": ["10:15 AM", "11:45 AM"],
      "Afternoon": ["01:15 PM", "03:45 PM"],
      "Evening": ["06:30 PM", "07:45 PM"],
      "Night": ["09:15 PM", "10:30 PM"],
    }
  },
  {
    id: 5,
    title: 'Pathaan',
    posterUrl: 'https://image.tmdb.org/t/p/original/9aKAl3mMA22b272fOKT2T1k7N1L.jpg',
    rating: 8.1,
    trailerUrl: 'https://www.youtube.com/embed/vqu4z34wENw',
    showtimes: {
      "Morning": ["09:30 AM", "11:00 AM"],
      "Afternoon": ["01:45 PM", "04:15 PM"],
      "Evening": ["07:00 PM"],
      "Night": ["09:00 PM", "11:15 PM"],
    }
  },
];

export const TICKET_PRICES: Record<TicketClass, number> = {
  [TicketClass.First]: 900,
  [TicketClass.Second]: 750,
  [TicketClass.Third]: 500,
};

export const SEAT_ROWS = 10;
export const SEATS_PER_ROW = 12;

// Generate some randomly booked seats for demonstration
export const MOCKED_BOOKED_SEATS: string[] = [];
const totalSeats = SEAT_ROWS * SEATS_PER_ROW;
const numberOfBookedSeats = Math.floor(totalSeats * 0.25); // Book 25% of seats

for (let i = 0; i < numberOfBookedSeats; i++) {
  const row = String.fromCharCode(65 + Math.floor(Math.random() * SEAT_ROWS));
  const number = Math.floor(Math.random() * SEATS_PER_ROW) + 1;
  const seatId = `${row}${number}`;
  if (!MOCKED_BOOKED_SEATS.includes(seatId)) {
    MOCKED_BOOKED_SEATS.push(seatId);
  }
}
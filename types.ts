
export interface Movie {
  id: number;
  title: string;
  posterUrl: string;
  rating: number;
  trailerUrl: string;
  showtimes: {
    [key: string]: string[];
  };
}

export enum SeatStatus {
  Available = 'available',
  Selected = 'selected',
  Booked = 'booked',
}

export enum TicketClass {
  First = '1st Class',
  Second = '2nd Class',
  Third = '3rd Class',
}
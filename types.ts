export interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  date: string;
  venue: string;
  priceStart: number;
  category: 'League' | 'Cup' | 'Friendly';
  image: string;
}

export interface SeatSection {
  id: string;
  name: string;
  price: number;
  available: number;
  capacity: number;
  type: 'VIP' | 'Premium' | 'Standard' | 'Ultra';
}

export interface Ticket {
  id: string;
  matchId: string;
  sectionId: string;
  seatNumber: string;
  holderName: string;
  qrCode: string;
}

export enum Page {
  HOME = 'HOME',
  MATCHES = 'MATCHES',
  DETAILS = 'DETAILS',
  CHECKOUT = 'CHECKOUT',
  TICKET = 'TICKET'
}

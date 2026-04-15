export interface Reservation {
  reservation_id: string;
  reservation_title: string;
  guest_name: string;
  email: string;
  date: string;
  time: string;
  party_size: number;
  address: string;
}

export interface RawReservationResponse {
  [key: string]: any;
  default: Reservation[];
  length: number;
}

export type ApiResponse<T> = {
  data: T | null;
  error: string | null;
};

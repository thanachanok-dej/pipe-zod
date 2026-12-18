import type { Room } from '../bookings.data.js';

export class CreateBookingDto {
  room: Room;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
}
import { Injectable, NotFoundException } from '@nestjs/common';
import { Booking, bookings } from './bookings.data.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';

@Injectable()
export class BookingsService {
  private items: Booking[] = bookings.map((b) => ({ ...b }));
  private nextId = 11;

  findAll(
    filter: { room?: string; date?: string },
    page: number,
    limit: number,
  ) {
    const filtered = this.items.filter(
      (b) =>
        (filter.room === undefined || b.room === filter.room) &&
        (filter.date === undefined || b.date === filter.date),
    );

    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: {
        page,
        limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
      },
    };
  }

  search(keyword: string) {
    const k = keyword.toLowerCase();
    return this.items.filter((b) => b.bookedBy.toLowerCase().includes(k));
  }

  findOne(id: number): Booking {
    const booking = this.items.find((b) => b.id === id);
    if (!booking) {
      throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    }
    return booking;
  }

  create(dto: CreateBookingDto): Booking {
    const booking: Booking = {
      id: this.nextId++,
      room: dto.room,
      bookedBy: dto.bookedBy,
      date: dto.date,
      startHour: dto.startHour,
      hours: dto.hours,
    };
    this.items.push(booking);
    return booking;
  }

  update(id: number, dto: UpdateBookingDto): Booking {
    const booking = this.findOne(id);
    if (dto.room !== undefined) booking.room = dto.room;
    if (dto.bookedBy !== undefined) booking.bookedBy = dto.bookedBy;
    if (dto.date !== undefined) booking.date = dto.date;
    if (dto.startHour !== undefined) booking.startHour = dto.startHour;
    if (dto.hours !== undefined) booking.hours = dto.hours;
    return booking;
  }

  remove(id: number): void {
    const booking = this.findOne(id);
    this.items.splice(this.items.indexOf(booking), 1);
  }
}
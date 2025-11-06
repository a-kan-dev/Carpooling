import { Booking } from "../domain/booking.domain";

export interface BookingRepository {
    findByUserId(userId: string): Promise<Booking[]>;

    save(booking: Booking): Promise<void>;
}
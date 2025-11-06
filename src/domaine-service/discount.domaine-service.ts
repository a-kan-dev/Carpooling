import { Booking } from "../domain/booking.domain";
import { DiscountCoupon, DiscountCouponPercentage, NoDiscountCoupon } from "../domain/discount-coupon.domaine";
import { BookingRepository } from "../ports/booking.repository";

export class Discount {

    private TRAVEL_COUNT_THRESHOLD = 2;

    constructor(private readonly travelHistoryRepository: BookingRepository){}

    async computeDiscountCoupon(userId: string): Promise<DiscountCoupon> {
        const booking = await this.travelHistoryRepository.findByUserId(userId);
        if(this.getTravelCountCurrentMonth(booking) > this.TRAVEL_COUNT_THRESHOLD){
            return DiscountCouponPercentage.of(10);
        }
        return new NoDiscountCoupon();
    }

    private getTravelCountCurrentMonth(booking: Booking[]): number {
        const now = new Date();
        return booking.filter(th => {
            return th.props.date.getMonth() === now.getMonth() && th.props.date.getFullYear() === now.getFullYear();
        }).length;
    }
}
import { Path } from "../domain/path.domain";
import { BookingRepository } from "../ports/booking.repository";
import { CurrencyRateProvider } from "../ports/currency-rate-provider";
import { GeocoderProvider } from "../ports/geocoder.provider";
import { ZoneRateProvider } from "../ports/zone-area-rate-provider";
import { CurrencyChange } from "./currency-change.domaine-service";
import { Discount } from "./discount.domaine-service";
import { ZonePricing } from "./zone-pricing.domain-service";

export type TravelBookingPayload = {
    path : Path
    currency: "EUR" | "USD",
    userId: string
};

export class TravelBooking {
    private discount: Discount;
    private zonePrincing: ZonePricing;

    constructor(private readonly bookingRepository: BookingRepository,
        private readonly zoneRateProvider: ZoneRateProvider,
        private readonly currencyRateProvider: CurrencyRateProvider,
        private readonly geocoderProvider: GeocoderProvider
    ) {
        this.discount = new Discount(this.bookingRepository);
        this.zonePrincing = new ZonePricing(this.zoneRateProvider);
    }

    async estimateTravel(data: TravelBookingPayload) {

        // Calculate price of the travel
        const price = (await data.path.computeItinerary(this.geocoderProvider))
                .computePrice(this.zonePrincing);

        // Apply discount if applicable
        const finalPrice = (await this.discount.computeDiscountCoupon(data.userId)).applyTo(price);

        // Convert to the requested currency
        const currencyChange = CurrencyChange.build(data.currency, this.currencyRateProvider);
        return finalPrice.to(currencyChange);
    }

    async bookTravel(data: TravelBookingPayload) {

        const price = await this.estimateTravel(data);

        // Business logic to payment processing

        this.bookingRepository.save({
            props: {
                userId: data.userId,
                date: new Date(),
                price: price
            }
        });
    }
}
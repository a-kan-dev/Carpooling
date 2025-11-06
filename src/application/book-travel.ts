import { TravelBooking, TravelBookingPayload } from "../domaine-service/travel-booking.domaine-service";
import { UserSerice } from "../domaine-service/user.service";
import { BookingRepository } from "../ports/booking.repository";
import { CurrencyRateProvider } from "../ports/currency-rate-provider";
import { TravelAreaRateProvider } from "../ports/zone-area-rate-provider";
import { UserRepository } from "../ports/user.repository";

export class bookTravelUseCase {
    private userService: UserSerice ;
    private travelBooking : TravelBooking;

    constructor(private readonly userRepository: UserRepository,
        private readonly travelHistoryRepository: BookingRepository,
        private readonly travelAreaRateProvider: TravelAreaRateProvider,
        private readonly currencyRateProvider: CurrencyRateProvider
    ) {
        this.userService = new UserSerice(this.userRepository);
        this.travelBooking = new TravelBooking(this.travelHistoryRepository, this.travelAreaRateProvider, this.currencyRateProvider);
    }
   
    async execute(data: TravelBookingPayload) {

        this.userService.checkExistanceAndApproval(data.userId);

        return this.travelBooking.bookTravel(data);
    }
}
import { Price } from "./price.domaine";

type BookingProps = {
    userId: string;
    date: Date;
    price: Price
}
export class Booking {
    constructor(
        public readonly props: BookingProps
    ){}
}

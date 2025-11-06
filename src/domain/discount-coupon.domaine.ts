import { Price } from "./price.domaine";

export abstract class DiscountCoupon {
    abstract applyTo(price: Price): Price;
}

export class DiscountCouponPercentage extends DiscountCoupon {
    static of(amount: number): DiscountCoupon {
        if (amount < 0 || amount > 100) {
            throw new Error("Invalid discount percentage");
        }

        return new DiscountCouponPercentage(amount);
    }

    constructor(private readonly amount: number) {
        super();
    }

    applyTo(price: Price): Price {
        const discountAmount = price.amount * (this.amount / 100);
        const discountedPrice = price.amount - discountAmount;

        return new Price(discountedPrice, price.currency);
    }
}

export class DiscountCouponFixed extends DiscountCoupon {
    static of(amount: number): DiscountCoupon {
        if (amount < 0) {
            throw new Error("Invalid discount amount");
        }
        return new DiscountCouponFixed(amount);
    }

    constructor(private readonly amount: number) {
        super();
    }
    applyTo(price: Price): Price {
        const discountedPrice = price.amount - this.amount;
        return new Price(discountedPrice < 0 ? 0 : discountedPrice, price.currency);
    }
}

export class NoDiscountCoupon extends DiscountCoupon {
    applyTo(price: Price): Price {
        return price;
    }   
}

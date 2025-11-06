import { CurrencyChange } from "../domaine-service/currency-change.domaine-service";

export class Price {
    constructor(
        public readonly amount: number,
        public readonly currency: CurrencyEnum
    ){}

    multiply(factor: number): Price {
        return new Price(this.amount * factor, this.currency);
    }

    add(other: Price): Price {
        if (this.currency !== other.currency) {
            throw new Error('Cannot add prices with different currencies');
        }   
        return new Price(this.amount + other.amount, this.currency);
    }

    static zero(currency: CurrencyEnum): Price {
        return new Price(0, currency);
    }

    static inEuroOf(amount: number): Price {
        return new Price(amount, CurrencyEnum.EUR);
    }

    static inUsdOf(amount: number): Price {
        return new Price(amount, CurrencyEnum.USD);
    }
    
   to(CurrencyChange: CurrencyChange): Price {
        return CurrencyChange.convert(this);
    }
}

export enum CurrencyEnum {
    EUR = "EUR",
    USD = "USD"
}


import { CurrencyEnum, Price } from "../domain/price.domaine";
import { CurrencyRateProvider } from "../ports/currency-rate-provider";

export class CurrencyChange {

    private constructor(protected readonly targetCurrency: CurrencyEnum,
        protected readonly rateProvider: CurrencyRateProvider) {
    }

    static build(toCurrency: any, rateProvider: CurrencyRateProvider): CurrencyChange {
        const targetCurrency: CurrencyEnum = this.parse(toCurrency);
        return new CurrencyChange(targetCurrency, rateProvider);
    }

    convert(price: Price): Price {
        if (price.currency === this.targetCurrency) {
            return price;
        } else {
            const rate = this.rateProvider.getConversionRate(price.currency, this.targetCurrency);
            return new Price(price.amount * rate, this.targetCurrency);
        }
    }

    static parse(currency: string): CurrencyEnum {
        if (currency === CurrencyEnum.EUR) return CurrencyEnum.EUR;
        if (currency === CurrencyEnum.USD) return CurrencyEnum.USD;
        throw new UnsupportedCurrency();
    }
}

class UnsupportedCurrency extends Error {
    constructor() {
        super(`Unsupported currency`);
    }
}


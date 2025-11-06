export interface CurrencyRateProvider {
    getConversionRate(fromCurrency: string, toCurrency: string): number;
}
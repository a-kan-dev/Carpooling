
import { CurrencyEnum, Price } from "../domain/price.domaine";
import { ZoneRouteEnum } from "../domain/zone.domaine";
import { ZoneRateProvider } from "../ports/zone-area-rate-provider";

export class ZonePricing {

  constructor(private readonly zoneRateProvider: ZoneRateProvider) {}

     calculUnitPrice(zoneRouteEnum : ZoneRouteEnum): Price {
        return new Price(
            this.zoneRateProvider.getMeterRateInEuro(zoneRouteEnum),
            CurrencyEnum.EUR
        );
    }
}




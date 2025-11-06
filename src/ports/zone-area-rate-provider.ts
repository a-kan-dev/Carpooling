import { ZoneEnum } from "../domain/zone.domaine";

export interface ZoneRateProvider {
    getMeterRateInEuro(zoneAreaEnum: ZoneEnum): number;
}
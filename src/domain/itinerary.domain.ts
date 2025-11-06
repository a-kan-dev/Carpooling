const MIN_DISTANCE_IN_METERS = 500;

const NB_METERS_IN_KILOMETER = 1000;

import { ZonePricing } from "../domaine-service/zone-pricing.domain-service";
import { CurrencyEnum, Price } from "./price.domaine";
import { RouteSegment, Segment, TollSegment } from "./segment.domaine";

export class Itinerary {

    segments: Segment[];

    constructor(private readonly segmments: Segment[]) {
    }

    computePrice(zonePricing: ZonePricing): Price {
        return this.calculateRouteSegmentPrice(zonePricing).add(this.calculateTollSegmentPrice());
    }

    private calculateRouteSegmentPrice(zonePricing: ZonePricing): Price {
        return this.segments.filter(segment => {
            segment instanceof RouteSegment
        }).map(segment => (segment as RouteSegment).calculatePrice(zonePricing)
        ).reduce((acc, price) => {
            return acc.add(price);
        }, Price.zero(CurrencyEnum.EUR));
    }

    private calculateTollSegmentPrice(): Price {
        return this.segments.filter(segment => {
            segment instanceof TollSegment
        }).map(segment => (segment as TollSegment).getPrice()
        ).reduce((acc, price) => {
            return acc.add(price);
        }, Price.zero(CurrencyEnum.EUR));
    }
}


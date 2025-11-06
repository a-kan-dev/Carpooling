import { ZonePricing } from "../domaine-service/zone-pricing.domain-service";
import { Distance } from "./distance.domaine";
import { Price } from "./price.domaine";
import { ZoneRouteEnum } from "./zone.domaine";

export abstract class Segment {
    abstract readonly type: string;
}

export class DepartureSegment extends Segment {
    readonly type = "departure";

    private constructor(private readonly city: string) {
        super();
    }
}

export class ArrivalSegment extends Segment {
    readonly type = "arrival";

    private constructor(private readonly city: string) {
        super();
    }
}

export abstract class RouteSegment extends Segment {
    readonly type: string;

    constructor(type: string) {
        super();
        this.type = type;
    } 

    abstract calculatePrice(zonePricing: ZonePricing): Price;
}
export class UrbanRoadSegment extends RouteSegment {
   
    private constructor(private readonly distance: Distance) {
        super("urban-road");
    }   

    calculatePrice(zonePricing: ZonePricing): Price {
        return zonePricing.calculUnitPrice(ZoneRouteEnum.URBAN_ROAD).multiply(this.distance.toMeters());
    }
}

export class HighwaySegment extends RouteSegment {
 
    private constructor(private readonly distance: Distance) {
        super("highway");
    }
    calculatePrice(zonePricing: ZonePricing): Price {
        return zonePricing.calculUnitPrice(ZoneRouteEnum.HIGHWAY).multiply(this.distance.toMeters());
    }
}

export class TollSegment extends Segment {
    readonly type = "toll";  

    private constructor(private readonly price: Price) {
        super();
    }
    getPrice(): Price {
        return this.price;
    }
}

export class EntranceSegment extends Segment {  
    readonly type = "entrance";  

    private constructor(private readonly city: string) {
        super();
    }
}

export class ExitSegment extends Segment {  
    readonly type = "exit";
    private constructor(private readonly city: string) {
        super();
    }
}

import { GeocoderProvider } from "../ports/geocoder.provider";
import { Itinerary } from "./itinerary.domain";

class GeoPoint {
    constructor(
      public readonly latitude: number,
      public readonly longitude: number
    ) {
    }
}

class Address {
    constructor(public readonly value: string) {
    }
}

abstract class Path {
    abstract readonly type: string;
    async computeItinerary(geocoderProvider: GeocoderProvider): Promise<Itinerary> {
        return await geocoderProvider.computeItinerary(this);
    }
}

class AddressPath extends Path {
    readonly type = "addresses";
  
    constructor(
      private readonly from: Address,
      private readonly to: Address
    ) {
      super();
    }
}

class GeoPointPath extends Path {
    readonly type = "geographic-points";
  
    constructor(
      private readonly from: GeoPoint,
      private readonly to: GeoPoint
    ) {
      super();
    }
}

export { GeoPoint, Address, Path, AddressPath, GeoPointPath };
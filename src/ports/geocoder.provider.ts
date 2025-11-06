import { Itinerary } from "../domain/itinerary.domain";
import { Address, GeoPoint, Path } from "../domain/path.domain";

export interface GeocoderProvider {
    computeItinerary(path: Path): Promise<Itinerary>;
}
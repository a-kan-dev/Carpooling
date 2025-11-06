export class Distance {
    private constructor(
      private readonly value: number,
      private readonly unit: DistanceUnitEnum
    ) {
      if (value < 0) {
        throw new Error('Distance cannot be negative');
      }
    }
  
    static fromMeters(meters: number): Distance {
      return new Distance(meters, DistanceUnitEnum.meters);
    }
  
    static fromKilometers(km: number): Distance {
      return new Distance(km, DistanceUnitEnum.kilometers);
    }
  
    toMeters(): number {
      return this.unit === DistanceUnitEnum.meters ? this.value : this.value * 1000;
    }
  
    toKilometers(): number {
      return this.unit === DistanceUnitEnum.kilometers ? this.value : this.value / 1000;
    }
  
    getValue(): number {
      return this.value;
    }
  
    getUnit(): string {
      return this.unit;
    }
  }

  export enum DistanceUnitEnum {
    meters = "meters",
    kilometers = "kilometers"
}
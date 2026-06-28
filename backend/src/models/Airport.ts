export interface Airport {
  readonly latitude: number;
  readonly longitude: number;
  readonly altitude: number;
  readonly name: string;
  readonly icao: string;
  readonly iata: string;
  readonly country: string;
  readonly countryCode: string;
  readonly city: string;
  readonly timezoneName: string;
  readonly timezoneOffset: number;
  readonly timezoneOffsetHours: string;
  readonly timezoneAbbr: string;
  readonly timezoneAbbrName: string;
  readonly visible: boolean;
  readonly website: string;
}
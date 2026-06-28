import {unofficialClient} from "./fr24.js"

// Get all airports in a given country
export async function getAirports(country: string) {
    return await unofficialClient.getAirports([country]);
}

// Get a specific airport by its ICAO code, with optional details
export async function getAirport(icao: string, details: boolean = true) {
    return await unofficialClient.getAirport(icao, details);
}

// Get details for a specific airport
export async function getAirportDetails(icao: string) {
    return await unofficialClient.getAirportDetails(icao);
}

// Get disruptions for a all airports
export async function getAirportDisruptions() {
    return await unofficialClient.getAirportDisruptions();
}
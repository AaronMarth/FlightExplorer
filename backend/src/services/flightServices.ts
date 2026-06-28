import {officialClient} from './fr24.js'

export async function getFlightsInBoundingBox(boundingBox: string) {
    return await officialClient.live.getLight({bounds: boundingBox});
}

export async function getFlightDetails(flightId: string) {
    return await officialClient.flightSummary.getLight({flight_ids: flightId});
}
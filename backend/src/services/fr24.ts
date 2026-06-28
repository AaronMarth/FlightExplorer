import dotenv from 'dotenv'
dotenv.config()

import FR24 from '@flightradar24/fr24sdk';
import { FlightRadar24API } from 'flightradarapi'; // Unofficial SDK

const officialClient = new FR24.Client({
  apiToken: process.env.FR24_API_TOKEN,
  apiVersion: 'v1'
});

const unofficialClient = new FlightRadar24API();
export{
  officialClient,
  unofficialClient
}
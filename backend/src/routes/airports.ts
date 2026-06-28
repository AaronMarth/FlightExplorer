import { Router } from 'express';
import {
    getAirport, 
    getAirports,
    getAirportDetails,
    getAirportDisruptions,
} from '../services/airportServices.js'

const router = Router();

router.get('/country/:country', async (req, res, next) => {
  try {
    const airports = await getAirports(req.params.country);

    if (!airports) {
      return res.status(404).json({
        message: 'Airport not found'
      });
    }

    res.json(airports);
  } catch (err) {
    next(err);
  }
});

router.get('/airport/:icao', async (req, res, next) => {
    try {
        const icao = req.params.icao;
        const detailed = req.query.detailed === 'true';

        const airport = await getAirport(icao, detailed);

        if (!airport) {
            return res.status(404).json({
                message: 'Airport not found'
            });
        }

        res.json(airport);
    } catch (err) {
        next(err);
    }
});

router.get('/details/:icao', async (req, res, next) => {
    try {
        const icao = req.params.icao;

        const airport = await getAirportDetails(icao);
        
        if (!airport) {
            return res.status(404).json({
                message: 'Airport not found'
            });
        }

        res.json(airport);
    } catch (err) {
        next(err);
    }
});

router.get('/disruptions', async (req, res, next) => {
    try {

        const airport = await getAirportDisruptions();
        
        if (!airport) {
            return res.status(404).json({
                message: 'Airport not found'
            });
        }

        res.json(airport);
    } catch (err) {
        next(err);
    }
});

export default router;
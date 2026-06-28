import { Router } from 'express';
import {
    getFlightsInBoundingBox,
    getFlightDetails
} from '../services/flightServices.js'

const router = Router();

router.get('/:boundingBox', async (req, res, next) => {
  try {
    const airports = await getFlightsInBoundingBox(req.params.boundingBox);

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

router.get('/details/:flightId', async (req, res, next) => {
  try {
    const flight = await getFlightDetails(req.params.flightId);

    if (!flight) {
      return res.status(404).json({
        message: 'Flight not found'
      });
    }

    res.json(flight);
  } catch (err) {
    next(err);
  }
});

export default router;
import express from 'express';

import airportRoutes from './routes/airports.js';
import flightRoutes from './routes/flights.js';

const app = express();

app.use(express.json());

app.use('/api/airports', airportRoutes);
app.use('/api/flights', flightRoutes);

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
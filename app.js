require('dotenv').config();

const express = require('express');
const app = express();
const port = process.env.PORT || 5002;

app.use(express.json());

const patientRoutes = require('./routes/patients');

app.get('/', (req, res) => {
  res.send('Hello from HealthDataSvc!'); // Basic test route
});

app.use('/patients', patientRoutes);

app.listen(port, () => {
  console.log(`HealthDataSvc listening at http://localhost:${port}`);
});
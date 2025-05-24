require('dotenv').config();

const express = require('express');
const app = express();
const port = process.env.PORT || 5001;
const auth = require('./src/auth');
const cors = require('cors');


app.use(cors());
app.use(express.json());

const patientRoutes = require('./routes/patients');


app.get('/', (req, res) => {
  res.send('Hello from HealthDataSvc!');
});

app.post('/register', auth.registerUser);
app.post('/login', auth.loginUser);

app.get('/protected', auth.authenticateToken, (req, res) => {
  res.json({ message: 'This is a protected route.' });
});

app.use('/api/patients', patientRoutes);

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.listen(port, () => {
  console.log(`HealthDataSvc listening at http://localhost:${port}`);
});
require('dotenv').config();

const express = require('express');
const session = require('express-session');
const { createClient } = require('redis');
const RedisStore = require('connect-redis').default;
const cors = require('cors');
const auth = require('./src/auth');

// Initialize app
const app = express();
const port = process.env.PORT || 5001;

// Initialize Redis client
const redisClient = createClient({
  url: process.env.REDIS_URL || 'redis://redis:6379'
});

// Connect to Redis
redisClient.connect().catch(console.error);
redisClient.on('error', (err) => console.log('Redis Client Error', err));
redisClient.on('connect', () => console.log('Connected to Redis'));

// Configure middleware
app.use(cors());
app.use(express.json());

// Set up session with Redis
app.use(
  session({
    store: new RedisStore({ client: redisClient }),
    secret: process.env.SESSION_SECRET || 'health_data_secret_key',
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === 'production',
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
  })
);

const patientRoutes = require('./routes/patients');

// Routes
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
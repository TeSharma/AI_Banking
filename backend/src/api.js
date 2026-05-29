const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./database/db');
const cors = require('cors');

dotenv.config({ path: __dirname + '/../.env' });

const app = express();
const port = process.env.PORT || 8000;

connectDB();

const corsOptions = {
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
};

app.use(cors(corsOptions));
app.use(express.json());

const authRoutes = require('./routes/authenticationRoute');
const report = require('./routes/reportRoute');
const user = require('./routes/userRoutes');

app.use('/auth', authRoutes);
app.use('/report', report);
app.use('/user', user);

app.get('/', (req, res) => {
  res.status(200).send('Server is running!');
});

// Global error-handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.message);
  res.status(500).json({ success: false, message: 'Internal server error' });
});

app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});
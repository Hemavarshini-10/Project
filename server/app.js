const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');

const app = express();

app.use(cors());
app.use(express.json());


connectDB();


app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/scores', require('./routes/scoreRoutes'));
app.use('/api/charities', require('./routes/charityRoutes'));
app.use('/api/draw', require('./routes/drawRoutes'));
app.use('/api/subscription', require('./routes/subscriptionRoutes'));

app.listen(5000, () => {
  console.log('Server running on port 5000');
});
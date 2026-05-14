const express = require('express');
const cors    = require('cors');
const morgan  = require('morgan');
const dotenv  = require('dotenv');
const path    = require('path');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000', credentials: true }));
app.use(express.json());
if (process.env.NODE_ENV === 'development') app.use(morgan('dev'));

// API Routes
app.use('/api/projects',     require('./routes/projects'));
app.use('/api/services',     require('./routes/services'));
app.use('/api/testimonials', require('./routes/testimonials'));
app.use('/api/journal',      require('./routes/journal'));
app.use('/api/clients',      require('./routes/clients'));
app.use('/api/contact',      require('./routes/contact'));
app.use('/api/auth',         require('./routes/auth'));

// Serve React build in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/build')));
  app.get('*', (req, res) => res.sendFile(path.resolve(__dirname, '../client/build/index.html')));
}

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).json({ success: false, message: err.message || 'Server Error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Heyou server running on port ${PORT} [${process.env.NODE_ENV}]`));

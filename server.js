// backend/server.js

// 1. Setup Required Modules
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Import Routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const weatherRoutes = require('./routes/weatherRoutes');

// 2. Configure Environment Variables
// This loads variables from your .env file into process.env
dotenv.config(); 

const app = express();
const PORT = process.env.PORT || 8000; // Use port from .env or default to 5000

// 3. Database Connection
const MONGO_URI = process.env.MONGO_URI;

// mongoose.connect(MONGO_URI)
mongoose.connect("mongodb://localhost:27017")
  .then(() => console.log('✅ MongoDB Connected Successfully'))
  .catch((err) => {
    console.error('❌ MongoDB Connection Error:', err.message);
    // Exit process if DB connection fails
    process.exit(1); 
  });

  // backend/server.js

// ... (requires section)

// 4. Middleware Setup
// Import required modules for CORS:
const cors = require('cors');

// Define the origins (URLs) that your backend will accept requests from
const allowedOrigins = [
  'http://localhost:5174',           // Your Frontend Development URL
  process.env.FRONTEND_URL           // If you use an environment variable for this
]; 

const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests if the origin is in the allowed list, or if the origin is undefined (e.g., non-browser tools like Postman)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      // If the origin is not allowed, reject the connection
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true, // Important for sending cookies/sessions
};

// Apply CORS middleware
app.use(cors(corsOptions));
// app.use(cors({
//   origin:'http://localhost:5174'
// }));
app.use(express.json()); // This must be applied before routes

// ... (routes and server start section)


// 5. Route Definitions
// Base route for the API
app.get('/', (req, res) => {
  res.send('Weather App Backend is running!');
});

// Use imported routes
app.use('/auth', authRoutes);     // Handles routes like /api/auth/register, /api/auth/login
app.use('/users', userRoutes);    // Handles user-related routes
app.use('/weather', weatherRoutes); // Handles weather data routes

// 6. Global Error Handler (Good practice)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Server Error',
  });
});


// 7. Start the Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

// This must be called BEFORE using any process.env variables
dotenv.config();
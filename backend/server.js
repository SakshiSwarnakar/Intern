import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/mongodb.js";
import authRoutes from './Route/userroute.js';
import adminRoutes from './Route/adminRoute.js';
import productRoutes from './Route/product.js';
import khaltiRoutes from './Route/khaltiRoute.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api', productRoutes);      // ✅ Make product route more RESTful
app.use('/api/khalti', khaltiRoutes);         // ✅ Corrected route prefix

// Home route
app.get('/', (req, res) => {
  res.send('✅ API is running...');
});

// Connect to MongoDB and start server
const port = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`✅ Server running on port ${port}`);
    });
  })
  .catch((err) => {
    console.error("❌ Failed to connect to DB. Server not started.", err);
  });

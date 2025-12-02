import dotenv from 'dotenv';
dotenv.config();
import cookieParser from 'cookie-parser';
import express from 'express';
import cors from 'cors';
import authRoute from './src/routes/authRoute.js'
import messageRoute from './src/routes/messageRoute.js'
import connectDB from './src/lib/db.js';
import {app, server } from './src/lib/socket.js'





const PORT = process.env.PORT || 5000;


// Middleware to parse JSON
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
  origin:"http://localhost:5173",
  credentials: true,
}));

//Routes
app.use('/api/auth',authRoute);
app.use('/api/message',messageRoute);


// Start the server
server.listen(PORT, () => {
  connectDB()
  console.log(`Server running at http://localhost:${PORT}`);
});

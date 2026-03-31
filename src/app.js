import express from 'express';
import authRoutes from './routes/authRoutes.js';

const app = express();

app.use(express.json());


// API routes
app.use('/api/auth', authRoutes);


export default app;

// import serverless from 'serverless-http';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

import videoRoutes from './routes/video.js';
import commentsRoutes from './routes/comments.js';
import notesRoutes from './routes/notes.js';
import authRoutes from './routes/auth.js';

dotenv.config();


const app = express();
app.use(cors({
    origin:"https://you-tube-companion-dashboard-rqwf.vercel.app"
}));
app.use(express.json());

app.use('/api/video', videoRoutes);
app.use('/api/comments', commentsRoutes);
app.use('/api/notes', notesRoutes);
app.use('/api/auth', authRoutes);

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB connected'))
.catch(err => console.error(err));

// export const handler = serverless(app);
app.listen(5000,()=>{
    console.log("app is running in 5000")
})
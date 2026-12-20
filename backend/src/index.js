import express from 'express';
import 'dotenv/config';
import { clerkMiddleware } from '@clerk/express';
import User from './models/user.model.js';
import { connectDb } from './lib/db.js';
import cors from 'cors';

const app = express();

console.log('DB_URL=', process.env.DB_URL);

const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(clerkMiddleware());
app.use(cors({ origin: FRONTEND_URL, credentials: true }));

app.get('/health', (req, res) => {
	res.status(200).json({ ok: true });
});

app.listen(PORT, () => {
	connectDb();
	console.log(`server started at port ${PORT}...`);
});

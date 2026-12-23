import express from 'express';
import 'dotenv/config';
import { clerkMiddleware } from '@clerk/express';
import User from './models/user.model.js';
import { connectDb } from './lib/db.js';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import job from './lib/cron.js';
import clerkWebhook from './webhooks/clerk.webhook.js';
import authRoutes from './routes/auth.route.js';
import messageRoutes from './routes/message.route.js';
import { app, server } from './lib/socket.js';

//const app = express();

console.log('DB_URL=', process.env.DB_URL);

const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';
const publicDir = path.join(process.cwd(), 'public');

app.use(
	'/api/webhooks/clerk',
	express.raw({ type: 'application/json' }),
	clerkWebhook,
);

const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(clerkMiddleware());
app.use(cors({ origin: FRONTEND_URL, credentials: true }));

app.get('/health', (req, res) => {
	res.status(200).json({ ok: true });
});

app.use('/api/auth', authRoutes);
app.use('/api/messages', messageRoutes);

if (fs.existsSync(publicDir)) {
	app.use(express.static(publicDir));

	app.get('/{*any}', (req, res, next) => {
		res.sendFile(path.join(publicDir, 'index.html'), (err) => next(err));
	});
}

server.listen(PORT, () => {
	connectDb();
	console.log(`server started at port ${PORT}...`);

	if (process.env.NODE_ENV === 'production') {
		job.start();
	}
});

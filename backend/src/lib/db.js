import mongoose from 'mongoose';

export async function connectDb() {
	try {
		const mongoUri = process.env.MONGO_URI;
		if (!mongoUri) {
			throw new Error('MONGO_URI is requored');
		}
		const conn = await mongoose.connect(mongoUri);
		console.log('MongoDb is now connected', conn.connection.host);
	} catch (error) {
		console.error('mongoDb connection error: ', error.message);
		process.exit(1); // 0 -success , 1-failed
	}
}

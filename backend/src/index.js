import express from 'express';
import 'dotenv/config';

const app = express();

console.log('DB_URL=', process.env.DB_URL);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
	console.log(`server started at port ${PORT}...`);
});

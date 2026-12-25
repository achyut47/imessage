import { getAuth, clerkClient } from '@clerk/express';
import User from '../models/user.model.js';

export async function protectRoute(req, res, next) {
	try {
		const { userId } = getAuth(req);

		if (!userId) {
			return res.status(401).json({ message: 'Unauthorized' });
		}

		let user = await User.findOne({ clerkId: userId });

		// Logged in with Clerk but not in MongoDB yet, so add them
		if (!user) {
			const clerkUser = await clerkClient.users.getUser(userId);

			user = await User.findOneAndUpdate(
				{ clerkId: userId },
				{
					$setOnInsert: {
						email: clerkUser.primaryEmailAddress?.emailAddress,
						fullName: clerkUser.fullName || 'New user',
						profilePic: clerkUser.imageUrl,
					},
				},
				{ upsert: true, new: true },
			);
		}

		req.user = user;
		next();
	} catch (error) {
		console.error('Error in the middleware:', error.message);
		res.status(500).json({ message: 'Internal Server Error' });
	}
}

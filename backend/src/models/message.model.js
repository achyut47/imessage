import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema(
	{
		senderId: {
			type: mongoose.schema.Types.ObjectId,
			ref: 'User',
			required: true,
		},
		recieverId: {
			type: mongoose.schema.Types.ObjectId,
			ref: 'User',
			required: true,
		},
		text: {
			type: String,
		},
		image: {
			type: String,
		},
		video: {
			type: String,
		},
	},
	{ timeStamps: true },
);

const Message = mongoose.model('Message', messageSchema);

export default Message;

import mongoose from 'mongoose';

const emailRegex = /^\S+@\S+\.\S+$/;

const newsletterSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [emailRegex, 'Enter a valid email address']
    }
  },
  {
    timestamps: {
      createdAt: 'subscribedAt',
      updatedAt: false
    },
    versionKey: false,
    collection: 'newsletters'
  }
);

const Newsletter = mongoose.model('Newsletter', newsletterSchema, 'newsletters');

export default Newsletter;

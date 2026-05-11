import mongoose from 'mongoose';

const emailRegex = /^\S+@\S+\.\S+$/;

const quoteSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      match: [emailRegex, 'Enter a valid email address']
    },
    phone: { type: String, required: true, trim: true },
    serviceRequired: { type: String, required: true, trim: true },
    budget: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true }
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false
    },
    versionKey: false,
    collection: 'quotes'
  }
);

const Quote = mongoose.model('Quote', quoteSchema, 'quotes');

export default Quote;

import mongoose from 'mongoose';

const emailRegex = /^\S+@\S+\.\S+$/;

const contactSchema = new mongoose.Schema(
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
    subject: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true }
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false
    },
    versionKey: false,
    collection: 'contacts'
  }
);

const Contact = mongoose.model('Contact', contactSchema, 'contacts');

export default Contact;

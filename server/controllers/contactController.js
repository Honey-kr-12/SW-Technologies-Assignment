import Contact from '../models/Contact.js';

export const createContact = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    const normalizedEmail = email?.trim().toLowerCase();

    if (!name?.trim() || !email?.trim() || !phone?.trim() || !subject?.trim() || !message?.trim()) {
      return res.status(400).json({ message: 'All contact fields are required' });
    }

    if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
      return res.status(400).json({ message: 'Enter a valid email address' });
    }

    const contact = await Contact.create({ name, email: normalizedEmail, phone, subject, message });

    res.status(201).json({
      message: 'Your message has been sent successfully',
      contact
    });
  } catch (error) {
    res.status(500).json({ message: 'Unable to send message right now' });
  }
};

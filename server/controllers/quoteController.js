import Quote from '../models/Quote.js';

export const createQuote = async (req, res) => {
  try {
    const { name, email, phone, serviceRequired, budget, message } = req.body;
    const normalizedEmail = email?.trim().toLowerCase();

    if (
      !name?.trim() ||
      !email?.trim() ||
      !phone?.trim() ||
      !serviceRequired?.trim() ||
      !budget?.trim() ||
      !message?.trim()
    ) {
      return res.status(400).json({ message: 'All quote fields are required' });
    }

    if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
      return res.status(400).json({ message: 'Enter a valid email address' });
    }

    const quote = await Quote.create({ name, email: normalizedEmail, phone, serviceRequired, budget, message });

    res.status(201).json({
      message: 'Quote request submitted successfully',
      quote
    });
  } catch (error) {
    res.status(500).json({ message: 'Unable to submit quote request right now' });
  }
};

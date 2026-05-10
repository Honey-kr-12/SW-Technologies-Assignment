import Newsletter from '../models/Newsletter.js';

export const subscribeNewsletter = async (req, res) => {
  try {
    const { email } = req.body;
    const normalizedEmail = email?.trim().toLowerCase();

    if (!email?.trim()) {
      return res.status(400).json({ message: 'Email is required' });
    }

    if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
      return res.status(400).json({ message: 'Enter a valid email address' });
    }

    const existingSubscriber = await Newsletter.findOne({ email: normalizedEmail });
    if (existingSubscriber) {
      return res.status(200).json({ message: 'You are already subscribed' });
    }

    await Newsletter.create({ email: normalizedEmail });
    res.status(201).json({ message: 'Thanks for subscribing to our newsletter' });
  } catch (error) {
    res.status(500).json({ message: 'Unable to subscribe right now' });
  }
};

import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import User from '../models/User.js';

dotenv.config();
await connectDB();

try {
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@swtechnologies.com').trim().toLowerCase();
  const existingAdmin = await User.findOne({ email: adminEmail });

  if (existingAdmin) {
    existingAdmin.name = process.env.ADMIN_NAME || existingAdmin.name;
    existingAdmin.role = 'admin';

    if (process.env.ADMIN_PASSWORD) {
      existingAdmin.password = process.env.ADMIN_PASSWORD;
    }

    await existingAdmin.save();
    console.log(`Admin account updated: ${adminEmail}`);
    process.exit(0);
  }

  await User.create({
    name: process.env.ADMIN_NAME || 'Admin User',
    email: adminEmail,
    password: process.env.ADMIN_PASSWORD || 'Admin@12345',
    role: 'admin'
  });

  console.log(`Admin account created: ${adminEmail}`);
  process.exit(0);
} catch (error) {
  console.error(`Admin seed failed: ${error.message}`);
  process.exit(1);
}

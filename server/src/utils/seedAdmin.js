import dotenv from 'dotenv';
import { connectDB } from '../config/db.js';
import User from '../models/User.js';
import Settings from '../models/Settings.js';

dotenv.config();

await connectDB();

const email = process.env.ADMIN_EMAIL || 'admin@bankikhata.local';
const existing = await User.findOne({ email });

if (!existing) {
  await User.create({
    name: 'BankiKhata Admin',
    email,
    password: process.env.ADMIN_PASSWORD || 'ChangeMe123!',
    role: 'admin'
  });
  console.log(`Created admin user: ${email}`);
} else {
  console.log(`Admin user already exists: ${email}`);
}

await Settings.findOneAndUpdate(
  {},
  { businessName: process.env.BUSINESS_NAME || 'BankiKhata Demo Store', currency: 'NPR' },
  { upsert: true }
);

process.exit(0);

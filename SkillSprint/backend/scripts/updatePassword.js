import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../src/models/User.js';

dotenv.config();

const MONGO = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/skillsprint';
const email = 'sanjay@gmail.com';
const newHash = '$2b$10$I13GnxOU4oh0xBZQg7v.ueT5WQzUD/DNur8w1wg7D4JeJCKCMBY3S';

const run = async () => {
  try {
    await mongoose.connect(MONGO);
    console.log('Connected to DB');
    const res = await User.updateOne({ email }, { $set: { password: newHash } });
    console.log('Update result:', res);
  } catch (e) {
    console.error(e);
  } finally {
    await mongoose.disconnect();
  }
};

run();

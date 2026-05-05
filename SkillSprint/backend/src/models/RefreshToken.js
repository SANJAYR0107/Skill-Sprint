import mongoose from "mongoose";

export const refreshTokenSchema = new mongoose.Schema(
  {
    // We persist only a hash to prevent DB leaks from turning into active session hijacks.
    tokenHash: { type: String, required: true },
    expiresAt: { type: Date, required: true },
  },
  { _id: false }
);

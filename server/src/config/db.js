import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/aau_biomedical_studio',
      { serverSelectionTimeoutMS: 10000 }
    );
    console.log(`[MongoDB] Connected successfully: ${conn.connection.host}`);
    return { ok: true, host: conn.connection.host };
  } catch (error) {
    console.error(`[MongoDB] Error: ${error.message}`);
    return { ok: false, error: error.message };
  }
};

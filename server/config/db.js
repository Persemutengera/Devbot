import mongoose from "mongoose";

export const connectDB = async (params) => {
  const mongodbUri = process.env.MONGODB_URI;
  if (!mongodbUri) {
    console.error("MONGODB_URI is not defined in environmeny variables.")
    process.exit(1)
  }
  try {
    mongoose.connection.on('connected', ()=>{
      console.log("MongoDB connected");
    })
    await mongoose.connect(mongodbUri)
  } catch (error) {
    console.error("Failed to connect to MongoDB:", error?.message || error);
    process.exit(1);
  }
}
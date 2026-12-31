import mongoose from "mongoose";
export async function conmdb() {
  const mongodb = process.env.MONGODB_URI;
  if (!mongodb) {
    throw new Error("MONGODB_URI is not set");
  }
  await mongoose.connect(mongodb);
}
export async function clsmdb() {
  try {
    await mongoose.connection.close();
  } catch (err) {
    console.log(err);
  }
}
export const userSchema = new mongoose.Schema({
  name: String,
  password: String,
  skey: Number
});
export const cUser = mongoose.model("cUser", userSchema);

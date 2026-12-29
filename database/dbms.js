import mongoose from "mongoose";
export function conmdb() {
  async function condb() {
    const mongodb = process.env.MONGODB_URI;
    if (!mongodb) {
      throw new Error("MONGODB_URI is not set");
    }
    await mongoose.connect(mongodb);
  }
  condb()
  .catch(function(err) {console.log(err);});
}
export function clsmdb() {
  async function clsdb() {
    await mongoose.connection.close();
    console.log("ce");
  }
  clsdb()
  .catch(function(err) {console.log(err);});
}
export const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
  password: String
});
export const User = mongoose.model("User", userSchema);

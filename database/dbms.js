import mongoose from "mongoose";
export function conmdb() {
  async function rundb() {
    const mongodb = "mongodb+srv://dmagonzales24:bxuCsn2TrOY2OGeP@cluster0.stfugwx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
    await mongoose.connect(mongodb);
    console.log("cs");
  }
  rundb()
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
  password: String
});
export const User = mongoose.model("User", userSchema);

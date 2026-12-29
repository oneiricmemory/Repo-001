import express from "express";
import path from "path";
import {conmdb} from "./database/dbms.js";
import router from "./main/router.js";
const app = express();
const port = process.env.PORT || 4000;
app.use(express.json());
app.use(express.static(path.join(import.meta.dirname, "public")));
app.use("/", router);
await conmdb();
app.listen(port, (err) => {
  if (err) throw err;
  console.log(`Listening on port ${port}`);
});
export default app;

import express from "express";
import path from "path";
import {conmdb} from "./database/dbms.js";
import router from "./main/router.js";
import session from "express-session";
const app = express();
const port = process.env.PORT || 4000;
app.use(session({
  secret: process.env.SECRET_KEY,
  resave: false,
  saveUninitialized: false
}));
app.use(express.json());
app.use(express.static(path.join(import.meta.dirname, "public")));
app.use("/", router);
await conmdb();
app.listen(port);
export default app;

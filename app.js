import express from "express";
import path from "path";
import {conmdb} from "./database/dbms.js";
import router from "./main/router.js";
import session from "express-session";
import MongoStore from "connect-mongo";
const app = express();
const port = process.env.PORT || 4000;
if (!process.env.SECRET_KEY) {
  throw new Error("SECRET_KEY is not set");
}
app.use(session({
  secret: process.env.SECRET_KEY,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({mongoUrl: process.env.MONGODB_URI}),
  cookie: {
    sameSite: "lax",
    maxAge: 1000 * 60 * 30,
    rolling: true
  }
}));
app.use(express.json());
app.use(express.static(path.join(import.meta.dirname, "public")));
app.use("/", router);
await conmdb();
app.listen(port);
export default app;

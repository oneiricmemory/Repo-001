import express from "express";
import path from "path";
import {conmdb} from "./database/dbms.js";
import router from "./main/router.js";
import {rateLimit} from 'express-rate-limit';
import session from "express-session";
import helmet from "helmet";
import createMemoryStore from "memorystore";
const MemoryStore = createMemoryStore(session);
const app = express();
app.set("trust proxy", 3);
const port = process.env.PORT || 4000;
const helm = helmet({
  contentSecurityPolicy: false
});
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
  standardHeaders: 'draft-8', // draft-6: `RateLimit-*` headers; draft-7 & draft-8: combined `RateLimit` header
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
  ipv6Subnet: 56, // Set to 60 or 64 to be less aggressive, or 52 or 48 to be more aggressive
  // store: ... , // Redis, Memcached, etc. See below.
});
const ses = session({
  secret: process.env.SECRET_KEY,
  resave: false,
  rolling: true,
  saveUninitialized: false,
  store: new MemoryStore({
      checkPeriod: 86400000 // prune expired entries every 24h
  }),
  cookie: {
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 1000 * 60 * 30
  }
});
if (!process.env.SECRET_KEY) {
  throw new Error("SECRET_KEY is not set");
}
app.use(helm);
app.use(limiter);
app.use(ses);
app.use(express.json());
app.use("/", router);
await conmdb();
app.listen(port);
export default app;

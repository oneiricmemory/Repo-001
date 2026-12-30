import express from "express";
import path from "path";
import {cUser} from "../database/dbms.js";
import bcrypt from "bcryptjs";
import {rateLimit} from "express-rate-limit";
const router = express.Router();
const loginLimiter = rateLimit({windowMs: 15 * 60 * 1000, limit: 10, skipSuccessfulRequests: true});
const indexCsp = [
  "default-src 'none'",
  "script-src 'self'" +
    " https://cdn.jsdelivr.net/npm/motion@15.0.2/dist/motion.js" +
    " https://unpkg.com/vue@3.5.46/dist/vue.runtime.global.prod.js" +
    " https://unpkg.com/htm@3.1.1/dist/htm.js",
  "connect-src 'self'",
  "img-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'"
].join("; ");
router.get("/", function(req, res) {
  res.set("Content-Security-Policy", indexCsp);
  res.sendFile(path.join(import.meta.dirname, "../files/index.html"));
});
router.get("/scraaa.js", function(req, res) {
  res.sendFile(path.join(import.meta.dirname, "../files/scraaa.js"));
});
router.get("/scrbbb.js", function(req, res) {
  res.sendFile(path.join(import.meta.dirname, "../files/scrbbb.js"));
});
router.get("/dashboard.php", function(req, res) {
  if (!req.session.isAuthenticated) {
    return res.redirect("/");
  }
  res.sendFile(path.join(import.meta.dirname, "../files/dash.html"));
});
router.post("/kek.php", loginLimiter, function(req, res) {
  async function kek() {
    const {name, password} = req.body ?? {};
    const obj = {name: name, password: password};
    if (typeof name !== "string" || typeof password !== "string" || !name.trim() || !password) {
      return {empty: 1};
    }
    const data = await cUser.findOne({name: name});
    const pcomp = {};
    if (data) {
      pcomp.val = await bcrypt.compare(password, data.password);
    } else {
      pcomp.val = false;
    }
    return {empty: 0, data: data, pcomp: pcomp.val};
  }
  kek()
  .then(function(jjj) {
    if (jjj.empty == 1) {
      return res.status(400).json({error: "Name and password required"});
    } else {
      if (jjj.data && jjj.pcomp) {
        const ttt = {name: jjj.data.name, hhh: "<p>Heh...</p>"};
        req.session.regenerate(function(err) {
          if (err) {
            console.log(err);
            return res.status(500).json({error: "Server error"});
          }
          req.session.userId = jjj.data.name;
          req.session.isAuthenticated = true;
          res.json(ttt);
        });
      } else {
        res.status(404).json({error: "Error"});
      }
    }
  })
  .catch(function(err) {
    console.log(err);
    return res.status(500).json({error: "Server error"});
  });
});
export default router;

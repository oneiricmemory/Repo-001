import express from "express";
import path from "path";
import {cUser} from "../database/dbms.js";
import bcrypt from "bcryptjs";
import {rateLimit} from "express-rate-limit";
import {indexCsp} from "./csp.js";
const router = express.Router();
const dummy = bcrypt.hashSync("random-dummy-password-that-is-never-used", 10);
const loginLimiter = rateLimit({windowMs: 15 * 60 * 1000, limit: 10, skipSuccessfulRequests: true});
function auth(req, res, next) {
  if (!req.session.isAuthenticated) {
    return res.redirect("/");
  }
  next();
}
router.get("/", indexCsp, function(req, res) {
  res.sendFile(path.join(import.meta.dirname, "../files/index.html"));
});
router.get("/scripti.js", function(req, res) {
  res.sendFile(path.join(import.meta.dirname, "../files/scripti.js"));
});
router.get("/vobi.js", function(req, res) {
  res.sendFile(path.join(import.meta.dirname, "../files/vobi.js"));
});
router.get("/42fb7c15-77a4-4659-8880-b92d9562d8db.js", auth, function(req, res) {
  res.sendFile(path.join(import.meta.dirname, "../files/42fb7c15-77a4-4659-8880-b92d9562d8db.js"));
});
router.get("/redroom.php", auth, function(req, res) {
  if (!(req.session.skey >= 2)) {
    res.sendStatus(403);
  } else {
    res.send("<div></div>");
  }
});
router.post("/lol.php", auth, function(req, res) {
  req.session.destroy(function (err) {
    if (err) {
      console.log(err);
      return res.status(500).json({error: "Server error"});
    }
    res.redirect("/");;
  });
});
router.post("/kek.php", loginLimiter, function(req, res) {
  async function kek() {
    const {name, password} = req.body ?? {};
    if (typeof name !== "string" || typeof password !== "string" || !name.trim() || !password) {
      return {empty: 1};
    }
    const data = await cUser.findOne({name: name});
    const pcomp = {};
    if (data) {
      pcomp.val = await bcrypt.compare(password, data.password);
    } else {
      pcomp.val = await bcrypt.compare(password, dummy);
    }
    return {empty: 0, data: data, pcomp: pcomp.val};
  }
  kek()
  .then(function(jjj) {
    if (jjj.empty == 1) {
      return res.status(400).json({error: "Name and password required"});
    } else {
      if (jjj.data && jjj.pcomp) {
        const ttt = {name: jjj.data.name, ddss: "./42fb7c15-77a4-4659-8880-b92d9562d8db.js"};
        req.session.regenerate(function(err) {
          if (err) {
            console.log(err);
            return res.status(500).json({error: "Server error"});
          }
          req.session.userId = jjj.data.name;
          req.session.isAuthenticated = true;
          req.session.skey = jjj.data.skey;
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

import express from "express";
import path from "path";
import {User} from "../database/dbms.js";
import bcrypt from "bcryptjs";
const router = express.Router();
router.get("/", function(req, res) {
/*
  res.header({"Content-Security-Policy": "script-src 'sha256-HmkOo24A+nc9vxtzeJpLjv6RxHwJ5Iv8dLovOyvuUsw=' 'sha384-ndDqU0Gzau9qJ1lfW4pNLlhNTkCfHzAVBReH9diLvGRem5+R9g2FzA8ZGN954O5Q' 'sha384-11ICvfzJyA0VGHPcqQjKX/glSUe/vF8ZfsuINcUcyVhuLXez0IwD/Y67oqsPa+Da' 'sha384-k7/PyxcXOQ/zfJq1v0TM/CcBLQ2m2NzGg2tfHehdgJGqcY7RBwIP4Ye+ssG+QK1I'; style-src https://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/css/bootstrap.min.css;"});
*/
  res.sendFile(path.join(import.meta.dirname, "index.html"));
});
router.post("/kek.php", function(req, res) {
  async function kek() {
    const {name, password} = req.body ?? {};
    const obj = {name: name, password: password};
    if (typeof name !== "string" || typeof password !== "string" || !name.trim() || !password) {
      return {obj: obj, data: null, empty: 1};
    }
    const data = await User.findOne({name: name});
    const salt = await bcrypt.genSalt(10);
    const sp = await bcrypt.hash(password, salt); 
    return {obj: obj, data: data, empty: 0, sp: sp};
    console.log(sp);
  }
  kek()
  .then(function(jjj) {
    if (jjj.empty == 1) {
      return res.status(400).json({error: "Name and password required"});
    } else {
      if (jjj.data && jjj.data.password == jjj.obj.password) {
        const ttt = {name: jjj.sp, hhh: "<p>Heh...</p>"};
        res.json(ttt);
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

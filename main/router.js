import express from "express";
import path from "path";
import {User} from "../database/dbms.js";
const router = express.Router();
router.get("/", function(req, res) {
/*
  res.header({"Content-Security-Policy": "script-src 'sha256-HmkOo24A+nc9vxtzeJpLjv6RxHwJ5Iv8dLovOyvuUsw=' 'sha384-ndDqU0Gzau9qJ1lfW4pNLlhNTkCfHzAVBReH9diLvGRem5+R9g2FzA8ZGN954O5Q' 'sha384-11ICvfzJyA0VGHPcqQjKX/glSUe/vF8ZfsuINcUcyVhuLXez0IwD/Y67oqsPa+Da' 'sha384-k7/PyxcXOQ/zfJq1v0TM/CcBLQ2m2NzGg2tfHehdgJGqcY7RBwIP4Ye+ssG+QK1I'; style-src https://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/css/bootstrap.min.css;"});
*/
  res.sendFile(path.join(import.meta.dirname, "index.html"));
});
router.post("/kek.php", function(req, res) {
  async function kek() {
    const {name, password} = req.body;
    const obj = {name: name, password: password};
    const empty = {val: 0};
    if (typeof name !== "string" || typeof password !== "string" || !name.trim() || !password) {
      empty.val = 1;
    }
    const data = await User.findOne({name: req.body.name});
    const jjj = {obj: obj, data: data, empty: empty.val}; 
    return jjj;
  }
  kek()
  .then(function(jjj) {
    if (jjj.empty == 1) {
      return res.status(400).json({error: "Name and password required"});
    } else {
      if (jjj.data && jjj.data.password == jjj.obj.password) {
        const ttt = {name: jjj.data.name}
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

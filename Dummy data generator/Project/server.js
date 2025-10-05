// importing mongoose and express
console.log("✅ This is the correct file being run.");

import mongoose from "mongoose";
import express from "express";
import fs from "fs"
// importing generator.js file which will create 10 dummy datas
import { generateAll } from "../Generator/generator.js";

// importing employee schema

import { employee } from "../model/employeeschema.js";

// connecting database
let connection = await mongoose.connect("mongodb://localhost:27017/employee");

const app = express();
const port = 3002;

// route 1

app.get("/",(req,res) => {
  const html=fs.readFileSync("./Project/index.html", "utf8");
  res.send(html)
})

// route 2
app.get("/insert", async (req, res) => {
  const dummy_data=generateAll()
  await employee.insertMany(dummy_data); //insertman
  res.send("10 Dummy Employees Inserted");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

// do it using insertmany

const express = require("express");
const mongoose = require("mongoose");
const cros = require("cors");
const routes = require("./routes/mainRoutes");

const app = express();
app.use(cros());
app.use(express.json());

app.use("/user", routes);

mongoose.connect("mongodb://127.0.0.1:27017/DB_CURD").then(()=>console.log("DB connected")).catch(err => console.log(err));

app.listen(5000, ()=>console.log("Server running on 5000"));

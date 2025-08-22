require("dotenv").config();

const path = require("node:path");

const express = require("express");
const indexController = require("./controllers/indexController");
const carpartRouter = require("./routes/carpartRouter");
const carpartItemRouter = require("./routes/carpartItemRouter");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));

app.use("/static", express.static(path.join(__dirname, "public")));

app.use("/car-part", carpartRouter);
app.use("/car-part-item", carpartItemRouter);

app.get("/", indexController.getCarpartsWithItems);

app.listen(process.env.APP_PORT, () =>
  console.log(`
    server is listening on APP_PORT: ${process.env.APP_PORT}`)
);

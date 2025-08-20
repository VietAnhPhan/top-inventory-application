const { configDotenv } = require("dotenv");
configDotenv();

const express = require("express");
const indexController = require("./controllers/indexController");

const app = express();

app.set("view engine", "ejs");
app.get("/", indexController.getCarpartsWithItems);

app.listen(process.env.APP_PORT, () =>
  console.log(`
    server is listening on APP_PORT: ${process.env.APP_PORT}`)
);

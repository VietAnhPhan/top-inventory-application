const { Router } = require("express");
const carpartController = require("../controllers/carpartsController");

const carpartRouter = Router();


carpartRouter.get("/create", carpartController.createcartpartGet);
carpartRouter.post("/create", carpartController.createcartpartPost);
carpartRouter.get("/:id", carpartController.getcartpartByID);

module.exports = carpartRouter;

const { Router } = require("express");
const carpartController = require("../controllers/carpartsController");

const carpartRouter = Router();

carpartRouter.get("/create", carpartController.createcartpartGet);
carpartRouter.post("/create", carpartController.createcartpartPost);

carpartRouter.post("/delete", carpartController.deletecarpartByID);
carpartRouter.post("/restore", carpartController.restoreCarpartByID);

carpartRouter.post("/update", carpartController.updatecarpartByID);

carpartRouter.get("/edit/:id", carpartController.editcarpartByIDGet);

carpartRouter.get("/all", carpartController.getAllcartparts);
carpartRouter.get("/:id", carpartController.getcartpartByID);

module.exports = carpartRouter;

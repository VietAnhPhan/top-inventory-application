const { Router } = require("express");
const carpartItemsController = require("../controllers/carpartItemsController");

const carpartItemsRouter = Router();

carpartItemsRouter.get("/all", carpartItemsController.getAllCarpartsItems);
carpartItemsRouter.get("/:id", carpartItemsController.getCarpartItemByID);

module.exports = carpartItemsRouter;

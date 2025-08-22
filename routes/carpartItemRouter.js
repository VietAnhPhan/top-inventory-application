const { Router } = require("express");
const carpartItemsController = require("../controllers/carpartItemsController");

const carpartItemsRouter = Router();

carpartItemsRouter.get("/all", carpartItemsController.getAllCarpartsItems);

carpartItemsRouter.get("/create", carpartItemsController.createCarpartItemGet);

carpartItemsRouter.post(
  "/create",
  carpartItemsController.createCarpartItemPost
);

carpartItemsRouter.get("/:id", carpartItemsController.getCarpartItemByID);

module.exports = carpartItemsRouter;

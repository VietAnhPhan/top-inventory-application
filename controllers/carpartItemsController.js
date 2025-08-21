const db = require("../db/queries");

async function getAllCarpartsItems(req, res) {
  const carpartItems = await db.getAllCarpartsItems();

  res.render("carpartItemList", {
    title: "Car part item list",
    carpartItems: carpartItems,
  });
}

async function getCarpartItemByID(req, res) {
  const { id } = req.params;
  const carpartItem = await db.getCarpartItemByID(id);

  res.render("carpartItemDetails", {
    title: "Car part item details",
    carpartItem: carpartItem,
  });
}

module.exports = {
  getAllCarpartsItems,
  getCarpartItemByID,
};

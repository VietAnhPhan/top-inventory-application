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

  console.log(carpartItem);

  res.render("carpartItemDetails", {
    title: "Car part item details",
    carpartItem: carpartItem,
  });
}

async function createCarpartItemPost(req, res) {
  const { item, description, category_id } = req.body;

  const carpart = {
    category_id: category_id,
    item: item,
    description: description,
  };

  await db.createCarpartItem(carpart);

  res.redirect("/car-part-item/all");
}

async function createCarpartItemGet(req, res) {
  const categories = await db.getAllCarpartCategories();
  res.render("createCarpartItem", {
    title: "Create new car part item",
    categories: categories,
  });
}

module.exports = {
  getAllCarpartsItems,
  getCarpartItemByID,
  createCarpartItemPost,
  createCarpartItemGet,
};

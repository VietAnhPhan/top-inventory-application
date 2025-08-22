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

async function editcarpartItemByIDGet(req, res) {
  const { id } = req.params;
  const carpartItem = await db.getCarpartItemByID(id);
  const carparts = await db.getAllCarpartCategories();
  console.log(carpartItem);

  res.render("carpartItemEdit", {
    title: "Edit Car part item",
    carpartItem: carpartItem,
    carparts: carparts,
  });
}

async function updatecarpartItemByID(req, res) {
  const { id, category_id, item, description } = req.body;

  const carpartItemUpdated = {
    id: id,
    category_id: category_id,
    item: item,
    description: description,
  };

  await db.updateCarpartItemByID(carpartItemUpdated);
  res.redirect("/car-part-item/all");
}

async function deletecarpartItemByID(req, res) {
  const { id } = req.body;

  await db.deleteCarpartItemByID(id);
  res.redirect("/car-part-item/all");
}

async function restoreCarpartItemByID(req, res) {
  const { id } = req.body;

  await db.restoreCarpartItemByID(id);
  res.redirect("/car-part-item/all");
}

module.exports = {
  getAllCarpartsItems,
  getCarpartItemByID,
  createCarpartItemPost,
  createCarpartItemGet,
  updatecarpartItemByID,
  editcarpartItemByIDGet,
  deletecarpartItemByID,
  restoreCarpartItemByID,
};

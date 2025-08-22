const db = require("../db/queries");

function createcartpartGet(req, res) {
  res.render("createCarpart", { title: "Create auto part" });
}

async function createcartpartPost(req, res) {
  const { car_part, car_partDescription } = req.body;

  const carpart = {
    category: car_part,
    description: car_partDescription,
  };

  await db.createCarpart(carpart);

  res.redirect("/");
}

async function getcartpartByID(req, res) {
  const { id } = req.params;

  const carpart = await db.getCartpartByID(id);

  res.render("carpartDetails", { title: "Car part details", carpart: carpart });
}

async function getAllcartparts(req, res) {
  const carparts = await db.getAllCarparts();

  res.render("carpartList", { title: "All auto parts", carparts: carparts });
}

async function deletecarpartByID(req, res) {
  const { carpartID } = req.body;

  await db.deleteCarpartByID(carpartID);
  res.redirect("/car-part/all");
}

async function restoreCarpartByID(req, res) {
  const { id } = req.body;

  await db.restoreCarpartByID(id);
  res.redirect("/car-part/all");
}

async function updatecarpartByID(req, res) {
  const { carpartID, car_part, car_partDescription } = req.body;

  const carpartUpdated = {
    id: carpartID,
    category: car_part,
    description: car_partDescription,
  };

  await db.updateCarpartByID(carpartUpdated);
  res.redirect("/car-part/all");
}

async function editcarpartByIDGet(req, res) {
  const { id } = req.params;
  const carpart = await db.getCartpartByID(id);

  res.render("carpartEdit", {
    title: "Edit Car part",
    carpart: carpart,
  });
}

module.exports = {
  createcartpartGet,
  createcartpartPost,
  getcartpartByID,
  getAllcartparts,
  deletecarpartByID,
  updatecarpartByID,
  editcarpartByIDGet,
  restoreCarpartByID,
};

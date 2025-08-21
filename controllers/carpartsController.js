const db = require("../db/queries");

function createcartpartGet(req, res) {
  res.render("createCarpart", { title: "Create Car Part" });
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
  console.log(carpart);
  res.render("carpartDetails", { title: "Car part details", carpart: carpart });
}

module.exports = { createcartpartGet, createcartpartPost, getcartpartByID };

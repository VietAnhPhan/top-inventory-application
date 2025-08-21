const db = require("../db/queries");

async function getCarparts(req, res) {
  const categories = await db.getCarparts();
  res.render("index", { title: "Car Parts", categories: categories });
}

async function getCarpartsWithItems(req, res) {
  const categoriesWithItems = await db.getCarpartsWithItems();
  console.log(categoriesWithItems);
  res.render("index", {
    title: "Car Parts",
    categoriesWithItems: categoriesWithItems,
  });
}

module.exports = { getCarparts, getCarpartsWithItems };

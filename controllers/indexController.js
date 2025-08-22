const db = require("../db/queries");

async function getCarparts(req, res) {
  const categories = await db.getCarparts();
  res.render("index", { title: "Auto parts", categories: categories });
}

async function getCarpartsWithItems(req, res) {
  const categoriesWithItems = await db.getCarpartsWithItems();

  res.render("index", {
    title: "Auto parts",
    categoriesWithItems: categoriesWithItems,
  });
}

module.exports = { getCarparts, getCarpartsWithItems };

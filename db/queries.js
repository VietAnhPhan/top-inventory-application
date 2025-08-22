const pool = require("./pool");

async function getCarpartsWithItems() {
  const { rows } = await pool.query(
    "SELECT c_p_c.id, c_p_c.category, c_p_i.item FROM car_parts_categories AS c_p_c LEFT JOIN car_parts_items AS c_p_i ON c_p_c.id = c_p_i.category_id ORDER BY c_p_c.created_at ASC"
  );

  return rows;
}

async function getCartpartByID(id) {
  const { rows } = await pool.query(
    "SELECT id, category, description, created_at FROM car_parts_categories WHERE id = ($1)",
    [id]
  );

  return rows[0];
}

async function getAllCarpartCategories() {
  const { rows } = await pool.query(
    "SELECT id, category FROM car_parts_categories WHERE is_active = true"
  );

  return rows;
}

async function getAllCarpartsItems() {
  const { rows } = await pool.query("SELECT * FROM car_parts_items");

  return rows;
}

async function getAllCarparts() {
  const { rows } = await pool.query(
    "SELECT * FROM car_parts_categories ORDER BY created_at"
  );

  return rows;
}

async function getCarpartItemByID(id) {
  const { rows } = await pool.query(
    "SELECT item.id, category.id AS category_id, item.item, category.category, item.description, item.created_at, item.is_active FROM car_parts_items AS item INNER JOIN car_parts_categories AS category ON item.category_id = category.id WHERE item.id = ($1)",
    [id]
  );

  return rows[0];
}

async function createCarpart(carpart) {
  await pool.query(
    "INSERT INTO car_parts_categories (category, description) VALUES (($1), ($2))",
    [carpart.category, carpart.description]
  );
}

async function createCarpartItem(carpartItem) {
  await pool.query(
    "INSERT INTO car_parts_items (category_id, item, description) VALUES (($1), ($2), ($3))",
    [carpartItem.category_id, carpartItem.item, carpartItem.description]
  );
}

async function deleteCarpartByID(id) {
  await pool.query(
    "UPDATE car_parts_categories SET is_active = false WHERE id = ($1)",
    [id]
  );
}

async function restoreCarpartByID(id) {
  await pool.query(
    "UPDATE car_parts_categories SET is_active = true WHERE id = ($1)",
    [id]
  );
}

async function updateCarpartByID(carpart) {
  await pool.query(
    "UPDATE car_parts_categories SET category = ($1), description = ($2)  WHERE id = ($3)",
    [carpart.category, carpart.description, carpart.id]
  );
}

async function updateCarpartItemByID(carpartItem) {
  await pool.query(
    "UPDATE car_parts_items SET category_id = ($1), item = ($2), description = ($3)  WHERE id = ($4)",
    [
      carpartItem.category_id,
      carpartItem.item,
      carpartItem.description,
      carpartItem.id,
    ]
  );
}

async function deleteCarpartItemByID(id) {
  await pool.query(
    "UPDATE car_parts_items SET is_active = false WHERE id = ($1)",
    [id]
  );
}

async function restoreCarpartItemByID(id) {
  await pool.query(
    "UPDATE car_parts_items SET is_active = true WHERE id = ($1)",
    [id]
  );
}

module.exports = {
  getCarpartsWithItems,
  createCarpart,
  getCartpartByID,
  getAllCarparts,
  deleteCarpartByID,
  restoreCarpartByID,
  updateCarpartByID,
  getAllCarpartsItems,
  getCarpartItemByID,
  createCarpartItem,
  getAllCarpartCategories,
  updateCarpartItemByID,
  deleteCarpartItemByID,
  restoreCarpartItemByID,
};

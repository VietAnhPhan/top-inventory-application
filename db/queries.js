const pool = require("./pool");

async function getCarparts() {
  const { rows } = await pool.query(
    "SELECT c_p_c.category, c_p_i.item FROM car_parts_categories AS c_p_c LEFT JOIN car_parts_items AS c_p_i ON c_p_c.id = c_p_i.category_id"
  );

  return rows;
}

module.exports = { getCarparts };

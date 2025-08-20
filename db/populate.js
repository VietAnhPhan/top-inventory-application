require("dotenv").config();
const { Client } = require("pg");

const sql = `
CREATE TABLE IF NOT EXISTS car_parts_categories (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  category VARCHAR ( 255 ),
  description text,
  is_active boolean DEFAULT TRUE,
  created_at timestamp DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS car_parts_items (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  category_id INTEGER references car_parts_categories(id),
  item VARCHAR ( 255 ),
  description text,
  is_active boolean DEFAULT TRUE,
  created_at timestamp DEFAULT NOW()

);


INSERT INTO car_parts_categories (category, description) 
VALUES
  ('Engine','The heart and soul of your vehicle is the internal combustion engine. The engine block features parts such as the timing chain, camshaft, crankshaft, spark plugs, cylinder heads, valves and pistons.'),
   ('Transmission','The transmission is a gearbox filled with gears and gear trains that makes effective use of the engine’s torque to change the gears and power the vehicle.');

INSERT INTO car_parts_items (category_id, item, description) 
VALUES
  (1, 'Internal petrol combustion engine (ESS)', 'low particulate emissions
significant reduction in emissions for the Euro6 standard
suitable for suburban travel and better tolerated in cities (LEZ zones)
new engine technologies have reduced fuel consumption
the fuel sold at the pump is lead-free and contains 10% bioethanol'),
   (1, 'Diesel internal combustion engine (DSL)','fossil fuel emitting less CO2 than petrol (-10%)
Euro6d standard ensures compliance with emission standards
LEZs will accept Euro6d Diesel until 2030
always an interesting choice if you make long regular journeys and a large annual mileage
Possibility of replacing fossil diesel with e-Diesel
fuel sold at the pump contains biodiesel.');

`;

async function setupDatabase() {
  console.log("seeding...");

  const client = new Client({
    connectionString: `postgresql://${process.env.USERNAME}:${process.env.PASSWORD}@${process.env.HOSTNAME}:${process.env.PORT}/${process.env.DATABASE}`,
  });

  await client.connect();
  await client.query(sql);
  await client.end();

  console.log("done...");
}

setupDatabase();

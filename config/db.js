const { Pool } = require("pg");

const pool = new Pool({
  user: "kareem",
  password: "user5",
  host: "localhost",
  port: 5433,
  database: "CRM",
});
module.exports =  pool ;

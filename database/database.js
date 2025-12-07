import mariadb from "mariadb";
import { fileURLToPath } from "node:url";
import path from "node:path";
import dotenv from "dotenv";
import process from "node:process";

 const __filename = fileURLToPath(import.meta.url);
 const __dirname = path.dirname(__filename);

 dotenv.config({path: __dirname + "/../.env"});

 const pool = await mariadb.createPool({
   host: process.env.DATABASE_HOST,
   port: process.env.DATABASE_PORT,
   user: process.env.DATABASE_USER,
   database: process.env.DATABASE_DATABASENAME
 });

 export default pool;

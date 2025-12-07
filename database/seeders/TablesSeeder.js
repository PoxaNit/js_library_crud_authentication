import pool from "../database.js";

class TablesSeeder {

    static async createTables() {

        const conn = await pool.getConnection();

        try {

            await conn.query(`
                CREATE TABLE IF NOT EXISTS users (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    name VARCHAR(255) NOT NULL,
                    email VARCHAR(255) NOT NULL UNIQUE,
                    password VARCHAR(255) NOT NULL
                );
            `);

            await conn.query(`
                CREATE TABLE IF NOT EXISTS books (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    user_id INT NOT NULL,
                    name VARCHAR(255) NOT NULL,
                    genre VARCHAR(255) NOT NULL,
                    \`read\` BOOLEAN DEFAULT false,
                    FOREIGN KEY (user_id) REFERENCES users(id)
                );
            `);

            console.log("Tables created successfully.");

        } catch (err) {

            console.error("Error while creating tables:", err);

            throw err;

        } finally {

            await conn.release();

            await pool.end();

        }
    }
}

TablesSeeder.createTables();

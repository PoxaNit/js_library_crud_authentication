import pool from "../database/database.js";

class UserModel
{
    static async getData(user_id)
    {
        const conn = await pool.getConnection();

        try {

            const query = `
                SELECT id, created_at, updated_at, name, email
                FROM users
                WHERE id = ?
                LIMIT 1
            `;

            const rows = await conn.query(query, [user_id]);

            return rows[0] || null;

        } catch (err) {

            throw err;

        } finally {

            await conn.release();

        }
    }



    static async createUser(dataObject)
    {
        const conn = await pool.getConnection();

        const dateNow = Date.now();

        try {

            const { name, email, password } = dataObject;

            const insertQuery = `
                INSERT INTO users (created_at, updated_at, name, email, password)
                VALUES (?, ?, ?)
            `;

            const result = await conn.query(insertQuery, [
                dateNow,
                dateNow,
                name,
                email,
                password
            ]);

            const selectQuery = `
                SELECT id, created_at, updated_at, name, email
                FROM users
                WHERE id = ?
                LIMIT 1
            `;

            const rows = await conn.query(selectQuery, [result.insertId]);

            return rows[0];

        } catch (err) {

            throw err;

        } finally {

            await conn.release();

        }
    }



    static async updateUser(user_id, dataObject)
    {
        const conn = await pool.getConnection();

        try {

            const validFields = {};

            if (dataObject.name) {
                validFields.name = dataObject.name;
            }

            if (dataObject.email) {

                validFields.email = dataObject.email;

            }

            if (dataObject.password) {

                validFields.password = dataObject.password;

            }

            const keys = Object.keys(validFields);

            if (keys.length === 0) {

                return await this.getData(user_id);

            }

            const setClause = keys.map(key => `${key} = ?`).join(", ");

            const values = keys.map(key => validFields[key]);

            const updateQuery = `
                UPDATE users
                SET ${setClause}, updated_at = CURRENT_TIMESTAMP
                WHERE id = ?
            `;

            await conn.query(updateQuery, [...values, user_id]);

            return await this.getData(user_id);

        } catch (err) {

            throw err;

        } finally {

            await conn.release();

        }
    }



    static async deleteUser(user_id)
    {
        const conn = await pool.getConnection();

        try {

            const deleteQuery = `
                DELETE FROM users
                WHERE id = ?
            `;

            await conn.query(deleteQuery, [user_id]);

            return true;

        } catch (err) {

            throw err;

        } finally {

            await conn.release();

        }
    }
}

export default UserModel;

import pool from "../database/database.js";

 class BookModel
{

    static async getAll(user_id)
    {

        const conn = await pool.getConnection();

        const books = await conn.query(
            `
            SELECT
                id,
                created_at,
                updated_at,
                user_id,
                name,
                genre,
                \`read\`
            FROM books
            WHERE user_id = ?
            `,
            [user_id]
        );

        conn.release();

        return books;

    }



    static async getBook(book_id)
    {

        const conn = await pool.getConnection();

        const [book] = await conn.query(
            `
            SELECT
                id,
                created_at,
                updated_at,
                user_id,
                name,
                genre,
                \`read\`
            FROM books
            WHERE id = ?
            `,
            [book_id]
        );

        conn.release();

        return book;

    }



    static async createBook(user_id, dataObject)
    {

        const conn = await pool.getConnection();

        const { name, genre } = dataObject;

        const result = await conn.query(
            `
            INSERT INTO books (user_id, name, genre)
            VALUES (?, ?, ?)
            `,
            [user_id, name, genre]
        );

        const inserted_id = result.insertId;

        const [book] = await conn.query(
            `
            SELECT
                id,
                created_at,
                updated_at,
                user_id,
                name,
                genre,
                \`read\`
            FROM books
            WHERE id = ?
            `,
            [inserted_id]
        );

        conn.release();

        return book;

    }



    static async updateBook(book_id, dataObject)
    {

        const conn = await pool.getConnection();

        const allowedFields = ["name", "genre", "read"];

        const fields = Object.keys(dataObject).filter(field => allowedFields.includes(field));

        if (fields.length === 0) {

            conn.release();

            return null;

        }

        const setClause = fields.map(f => `${f} = ?`).join(", ");

        const values = fields.map(f => dataObject[f]);

        values.push(book_id);

        await conn.query(
            `
            UPDATE books
            SET ${setClause}
            WHERE id = ?
            `,
            values
        );

        const [updatedBook] = await conn.query(
            `
            SELECT
                id,
                created_at,
                updated_at,
                user_id,
                name,
                genre,
                \`read\`
            FROM books
            WHERE id = ?
            `,
            [book_id]
        );

        conn.release();

        return updatedBook;

    }



    static async deleteBook(book_id)
    {

        const conn = await pool.getConnection();

        const result = await conn.query(
            `
            DELETE FROM books
            WHERE id = ?
            `,
            [book_id]
        );

        conn.release();

        return result.affectedRows > 0;

    }

}

 export default BookModel;

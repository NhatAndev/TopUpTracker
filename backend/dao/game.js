import connection from "../config/database.js";
import sql from "mssql";

export const getAllGame = async (req, res) => {
    const query = "select * from Game";

    try {
        const con = await connection.connect();

        const result = await con.request().query(query);

        return res.status(200).json({
            listGame: result.recordset
        });
    } catch (error) {
        throw new Error("loi ");
    }
};

export async function findBySlug(req, res) {
    const { slug } = req.params;
    const query = "select * from Game where slug = @slug";

    const con = await connection.connect();
    const result = await con
        .request()
        .input("slug", sql.VarChar, slug)
        .query(query);
    return res.status(200).json({
        game: result.recordset[0],
    });
}

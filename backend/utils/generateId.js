import connection from "../config/database.js";
import sql from "mssql";

export async function generateId(pre) {
    const query = `update IDCounter 
        set currentValue = currentValue + 1 output inserted.prefix, inserted.currentValue 
        where prefix = @prefix`;

    try {
        const con = await connection.connect();

        const result = await con
            .request()
            .input("prefix", sql.VarChar, pre)
            .query(query);

        const { prefix, currentValue } = result.recordset[0];
        return prefix + String(currentValue).padStart(3, "0");
    } catch (error) {
        console.log(error);
    }
}
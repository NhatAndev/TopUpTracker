import connection from "../config/database.js";
import sql from "mssql";

export async function findAccount(accountName) {
    const query =
        "select * from Account where accountName = @accountName";

    try {
        const con = await connection.connect();
        const result = await con
            .request()
            .input("accountName", sql.VarChar, accountName)
            .query(query);
        return result.recordset[0] || null;
    } catch (error) {
        throw new Error("loi truy van", error);
    }
}

export async function findUser(userId) {
    const query =
        "select * from Users where userId = @userId";

    try {
        const con = await connection.connect();
        const result = await con
            .request()
            .input("userId", sql.VarChar, userId)
            .query(query);
        return result.recordset[0] || null;
    } catch (error) {
        throw new Error("loi truy van", error);
    }
}
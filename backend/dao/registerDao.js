import connection from "../config/database.js";
import sql from "mssql";

export async function registerAccount(
    userId,
    userName,
    accountName,
    password,
    role,
    createAt,
    phoneNumber
) {
    const sqlUser = `insert into Users values(@userId, @userName, @phoneNumber)`;
    const sqlAccount = `insert into Account values(@accountName, @password, @userId, @role, @createAt)`;
    try {
        const con = await connection.connect();
        await con
            .request()
            .input("userId", sql.VarChar, userId)
            .input("userName", sql.NVarChar, userName)
            .input("phoneNumber", sql.VarChar, phoneNumber)
            .query(sqlUser);

        await con
            .request()
            .input("accountName", sql.VarChar, accountName)
            .input("password", sql.VarChar, password)
            .input("userId", sql.VarChar, userId)
            .input("role", sql.VarChar, role)
            .input("createAt", sql.DateTime2, createAt)
            .query(sqlAccount);
    } catch (error) {
        throw new Error(error);
    }
}

export async function checkAccountExist(accountName) {
    const query =
        "select accountName from Account where accountName = @accountName";

    try {
        const con = await connection.connect();

        const result = await con
            .request()
            .input("accountName", sql.VarChar, accountName)
            .query(query);

        return result.recordset[0] || null;
    } catch (error) {
        throw new Error("Không truy xuất được database");
    }
}


export async function checkPhoneNumberExist(phoneNumber) {
    const query =
        "select phoneNumber from Users where phoneNumber = @phoneNumber";

    try {
        const con = await connection.connect();

        const result = await con
            .request()
            .input("phoneNumber", sql.VarChar, phoneNumber)
            .query(query);

        return result.recordset[0] || null;
    } catch (error) {
        throw new Error("Không truy xuất được database");
    }
}
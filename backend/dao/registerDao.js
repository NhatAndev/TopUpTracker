import connection from "../config/database.js";

export async function registerAccount(
    userId,
    userName,
    accountName,
    password,
    role,
    createAt,
    phoneNumber,
) {
    const client = await connection.connect();
    const sqlUser = `insert into "Users" values($1, $2, $3)`;
    const sqlAccount = `insert into "Account" values($1, $2, $3, $4, $5)`;
    try {
        await client.query("begin");
        await client.query(sqlUser, [userId, userName, phoneNumber]);

        await client.query(sqlAccount, [
            accountName,
            password,
            userId,
            role,
            createAt,
        ]);

        await client.query("commit");
    } catch (error) {
        await client.query("rollback");
        throw error;
    } finally {
        client.release();
    }
}

export async function checkAccountExist(accountName) {
    const query = 'select "accountName" from "Account" where "accountName" = $1';

    try {
        const result = await connection.query(query, [accountName]);

        return result.rows[0] || null;
    } catch (error) {
        throw error;
    }
}

export async function checkPhoneNumberExist(phoneNumber) {
    const query = 'select "phoneNumber" from "Users" where "phoneNumber" = $1';

    try {
        const result = await connection.query(query, [phoneNumber]);

        return result.rows[0] || null;
    } catch (error) {
        throw error;
    }
}

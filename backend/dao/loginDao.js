import connection from "../config/database.js";

export async function findAccount(accountName) {
    const query = 'select * from "Account" where "accountName" = $1';

    try {
        const result = await connection.query(query, [accountName]);
        return result.rows[0] || null;
    } catch (error) {
        throw error;
    }
}

export async function findUser({
    userId = "",
    phoneNumber = "",
    accountName = "",
} = {}) {
    const queries = [
        {
            key: userId,
            query: `select * from "Users" where "userId" = $1`,
            valueParameter: userId,
        },
        {
            key: phoneNumber,
            query: `select * from "Users" where "phoneNumber" = $1`,
            valueParameter: phoneNumber,
        },
        {
            key: accountName,
            query: `select u."userId" from "Account" a join "Users" u on a."userId" = u."userId" where a."accountName" = $1`,
            valueParameter: accountName,
        },
    ];

    const findQuery = queries.find((item) => item.key !== "");

    if (!findQuery) return;

    const query = findQuery.query;
    try {
        const result = await connection.query(query, [
            findQuery.valueParameter,
        ]);
        return result.rows[0] || null;
    } catch (error) {
        throw error;
    }
}

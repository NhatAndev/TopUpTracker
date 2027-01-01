import connection from "../config/database.js";
import { generateId } from "../utils/generateId.js";

export const getGame = async () => {
    const query = 'select * from "Game"';

    const result = await connection.query(query);
    return result.rows;
};

export async function findGameByCondition({ slug = "", gameId = "" }) {
    const queries = [
        {
            key: slug,
            query: 'select * from "Game" where "slug" = $1',
            input: slug,
        },
        {
            key: gameId,
            query: 'select * from "Game" where "gameId" = $1',
            input: gameId,
        },
    ];
    const findQuery = queries.find((query) => query.key !== "");

    const result = await connection.query(findQuery.query, [findQuery.input]);

    return result.rows[0] || null;
}

export async function findByServer(gameId) {
    const query = `select "serverId", "serverName" from "Server" where "gameId" = $1`;

    const result = await connection.query(query, [gameId]);

    return result.rows;
}

export async function getPack(gameId) {
    const result = await connection.query(
        'select * from "TopUpPackGame" where "gameId" = $1',
        [gameId],
    );

    return result.rows;
}

async function getServerId(gameId, serverName) {
    const query = `select s."serverId" 
            from "Game" g join "Server" s on g."gameId" = s."gameId"
            where g."gameId" = $1 and s."serverName" = $2`;
    const result = await connection.query(query, [gameId, serverName]);
    return result.rows[0];
}

export async function insertGameAccount(
    userId,
    gameId,
    serverName,
    uid,
    formName,
) {
    const server = await getServerId(gameId, serverName);
    if (!server) return;
    const gameAccountId = await generateId("GA");

    const query = `insert into "GameAccount" values($1, $2, $3, $4, $5, $6)`;

    await connection.query(query, [
        gameAccountId,
        userId,
        gameId,
        server.serverId,
        uid,
        formName,
    ]);
}

export async function checkFormExist(userId, formName) {
    const query = `select * from "GameAccount" where "userId" = $1 and "formName" = $2`;

    const result = await connection.query(query, [userId, formName]);

    return result.rows;
}

export async function getSavedForm(userId, gameId) {
    const sql = `select "gameAccountId", "formName", "serverId", "uid" from "GameAccount" where "userId" = $1 and "gameId" = $2`;
    const result = await connection.query(sql, [userId, gameId]);

    return result.rows || null;
}

export const deleteForm = async (formId, userId) => {
    const query = `delete from "GameAccount" where "gameAccountId" = $1 and "userId" = $2`;

    const result = await connection.query(query, [formId, userId]);

    return result.rowCount > 0 ? true : false;
};

export const updateForm = async (formId, formName, uid, server, userId) => {
    const query = `
        UPDATE "GameAccount"
        SET
            "formName" = $1,
            "uid" = $2,
            "serverId" = $3
        WHERE "gameAccountId" = $4 and "userId" = $5;
    `;

    const result = await connection.query(
        query,
        [formName, uid, server, formId, userId]
    )

    return result.rowCount > 0;
};

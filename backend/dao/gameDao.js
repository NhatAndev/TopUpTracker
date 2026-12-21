import connection from "../config/database.js";
import { generateId } from "../utils/generateId.js";
import { findUser } from "./loginDao.js";

export const getGame = async () => {
    const query = 'select * from "Game"';

    const result = await connection.query(query);
    return result.rows;
};

export async function findGameByCondition({ slug = "", gameId = "" }) {

    const queries = [
        {key: slug, query: 'select * from "Game" where "slug" = $1', input: slug},
        {key: gameId, query: 'select * from "Game" where "gameId" = $1', input: gameId}
    ]
    const findQuery = queries.find(query => query.key !== "");

    const result = await connection.query(findQuery.query, [findQuery.input]);

    return result.rows[0] || null;
}

export async function findByServer(gameId) {
    const query = `select "serverName" from "Server" where "gameId" = $1`;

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

export async function insertGameAccount(accountName, gameId, serverName, uid) {
    const user = await findUser({ accountName: accountName });
    const server = await getServerId(gameId, serverName);
    if (!user || !server) return;
    const gameAccountId = await generateId("GA");

    const query = `insert into "GameAccount" values($1, $2, $3, $4, $5)`;

    await connection.query(query, [
        gameAccountId,
        user.userId,
        gameId,
        server.serverId,
        uid,
    ]);
}

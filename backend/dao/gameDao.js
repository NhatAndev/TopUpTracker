import connection from "../config/database.js";

export const getGame = async () => {
    const query = 'select * from "Game"';

    const result = await connection.query(query);
    return result.rows;
};

export async function findBySlug(slug) {
    const query = 'select * from "Game" where "slug" = $1';

    const result = await connection.query(query, [slug]);

    return result.rows[0] || null;
}

export async function getPack(gameId) {
    const result = await connection.query(
        'select * from "TopUpPackGame" where "gameId" = $1',
        [gameId],
    );

    return result.rows;
}

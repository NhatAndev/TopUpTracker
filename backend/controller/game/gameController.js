import {
    findByServer,
    findGameByCondition,
    getGame,
    getPack,
} from "../../dao/gameDao.js";

export async function getAllGame(_, res) {
    const listGame = await getGame();
    return res.json({
        listGame: listGame,
    });
}

export async function getDataGameBySlug(req, res) {
    const { slug } = req.params;

    const game = await findGameByCondition({ slug: slug });
    const packGame = await getPack(game.gameId);
    const server = await findByServer(game.gameId);

    return res.status(200).json({
        status: true,
        game: game,
        pack: packGame,
        server: server,
    });
}

import { findBySlug, getGame, getPack } from "../../dao/gameDao.js";

export async function getAllGame(_, res) {
    const listGame = await getGame();
    return res.json({
        listGame: listGame,
    });
}

export async function getDataGameBySlug(req, res) {
    const { slug } = req.params;

    const game = await findBySlug(slug);
    const packGame = await getPack(game.gameId);


    return res.status(200).json({
        status: true,
        game: game,
        pack: packGame,
    });
}

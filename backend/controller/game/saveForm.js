import { findGameByCondition, insertGameAccount } from "../../dao/gameDao.js";

export async function createGameForm(req, res) {
    const { accountName, gameId, server, uid } = req.body;

    try {
        await insertGameAccount(accountName, gameId, server, uid);

        const game = await findGameByCondition({ gameId: gameId });

        return res.status(200).json({
            status: true,
            mess: `Tạo form ${game.gameName} thành công`,
        });
    } catch (error) {
        return res.status(500).json({
            status: false,
            mess: "Không thể tạo form",
        });
    }
}

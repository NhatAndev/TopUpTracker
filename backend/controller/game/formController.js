import {
    checkFormExist,
    deleteForm,
    findGameByCondition,
    getSavedForm,
    insertGameAccount,
    updateForm,
} from "../../dao/gameDao.js";

export async function createGameForm(req, res) {
    const { gameId, server, uid, formName } = req.body;
    const userId = req.session.user.userId;
    const existForm = await checkFormExist(userId, formName);
    const game = await findGameByCondition({ gameId: gameId });

    if (existForm.length !== 0) {
        return res.status(500).json({
            status: false,
            mess: `Form ${formName} đã tồn tại, vui lòng đặt tên khác!`,
        });
    }

    await insertGameAccount(userId, gameId, server, uid, formName);

    return res.status(200).json({
        status: true,
        mess: `Tạo form ${game.gameName} thành công`,
    });
}

export async function getListFormGame(req, res) {
    const { slug } = req.params;
    const userId = req.session.user.userId;
    const game = await findGameByCondition({ slug: slug });

    const listForm = await getSavedForm(userId, game.gameId);

    if (listForm) {
        return res.json({
            data: listForm,
        });
    }

    return res.json({
        data: null,
    });
}

export const removeForm = async (req, res) => {
    const { formId } = req.params;

    const userId = req.session.user.userId;

    const dltForm = await deleteForm(formId, userId);

    return res.json({
        status: dltForm ? true : false,
    });
};

// sửa điều kiện
export const editForm = async (req, res) => {
    const { formId, formName, uid, server } = req.body;
    const userId = req.session.user.userId;
    const existForm = await checkFormExist(userId, formName);

    // biến valid dùng check những form không sửa gì cả
    // tránh truy cập property khi existForm undefined
    let valid = false;
    if(existForm && existForm.length !== 0)
        valid = formId === existForm[0].gameAccountId;

    if (valid || !existForm) {
        const updatedForm = await updateForm(formId, formName, uid, server, userId);

        if (updatedForm)
            return res.json({
                status: true,
                mess: `Cập nhật thông tin form thành công`,
            });
        else
            return res.json({
                status: true,
                mess: `Không thể cập nhật thông tin`,
            });
    }

    return res.json({
        status: false,
        mess: `Form ${formName} đã tồn tại, vui lòng đặt tên khác!`,
    });
};

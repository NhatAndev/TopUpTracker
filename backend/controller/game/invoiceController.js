import { insertInvoice } from "../../dao/invoiceDao.js";

export const createInvoice = async (req, res) => {
    const {formId, serverId, uid, cart } = req.body;
    const userId = req.session.user.userId;

    const existInvoice = await insertInvoice(userId, formId, serverId, uid, cart);

    return res.json({
        status: existInvoice,
    })
}
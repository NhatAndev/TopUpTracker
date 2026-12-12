import { findUser } from "../../dao/loginDao.js";
import { updateNewPass } from "../../dao/resetPassDao.js";

export async function resetPass(req, res) {
    const { phoneNumber, password } = req.body;

    const user = await findUser({ phoneNumber: phoneNumber });
    if (!user)
        return res.json({
            status: false,
            mess: "Không tìm thấy người dùng này",
        });
    await updateNewPass(password, user.userId);
}

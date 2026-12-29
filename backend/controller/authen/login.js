
import bcrypt from "bcrypt";
import { findAccount, findUser } from "../../dao/loginDao.js";

export async function login(req, res) {
    const { accountName, password } = req.body;

    const account = await findAccount(accountName);

    if (accountName === "" || password === "") {
        return res.json({
            status: false,
            isEmpty: true,
        });
    }

    if (!account) {
        return res.json({
            status: false,
            isEmpty: false,
        });
    }

    const user = await findUser({userId: account.userId});
    let solvePassword = await bcrypt.compare(password, account.password);

    if (solvePassword) {
        req.session.user = {
            userId: account.userId,
            userName: user.userName,
            accountName: account.accountName,
            role: account.role,
            createDate: account.createAt,
        };

        return res.json({
            status: true,
            isEmpty: false,
        });
    }
    return res.json({
        status: false,
        isEmpty: false,
    });
}

export function checkLogin(req, res) {
    if (!req.session.user) {
        return res.status(401).json({
            status: false,
            mess: "that bai",
        });
    }
    return res.status(200).json({
        status: true,
        user: req.session.user,
    });
}

import { findAccount, findUser } from "../dao/loginDao.js";
import bcrypt from "bcrypt";

export async function login(req, res) {
    const { accountName, password } = req.body;

    const account = await findAccount(accountName);
    const user = await findUser(account.userId);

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

    let solvePassword = await bcrypt.compare(password, account.password);

    if (solvePassword) {
        req.session.user = {
            userName: user.userName,
            accountName: account.accountName,
            role: account.role,
            createDate: account.createAt,
        };

        return res.json({
            user: account,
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

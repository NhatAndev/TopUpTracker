import {
    checkAccountExist,
    checkPhoneNumberExist,
    registerAccount,
} from "../../dao/registerDao.js";
import { generateId } from '../../utils/generateId.js';
import bcrypt from "bcrypt";

export default async function register(req, res) {
    const { userName, accountName, password, phoneNumber } = req.body;
    let isValid = true;

    const regexUserName = /^[A-ZÀ-ỸĐ][a-zà-ỹđ]+( [A-ZÀ-ỸĐ][a-zà-ỹđ]+)*$/;
    const regexAccountName = /^[a-zA-Z0-9]+$/;
    const regexPassword = /^[a-zA-Z0-9!@#$%^&]{9,15}$/;
    const regexPhone = /^(01|02|03|04|05|06|07|08|09)\d{8}$/;

    const checkRegex = [
        {
            regex: regexUserName,
            regexType: userName,
            mess: "Tên hiển thị sai định dạng",
            errorType: "errorUserName",
        },
        {
            regex: regexAccountName,
            regexType: accountName,
            mess: "Tên đăng nhập sai định dạng",
            errorType: "errorAccountName",
        },
        {
            regex: regexPassword,
            regexType: password,
            mess: "Mật khẩu sai định dạng",
            errorType: "errorPassword",
        },
        {
            regex: regexPhone,
            regexType: phoneNumber,
            mess: "Số điện thoại sai định dạng",
            errorType: "errorPhoneNumber",
        },
    ];

    const checkInput = [];

    if (
        userName === "" ||
        accountName === "" ||
        password === "" ||
        phoneNumber === ""
    ) {
        return res.json([
            {
                isEmpty: true,
                mess: "Chưa điền đầy đủ thông tin",
            },
        ]);
    }
    const existAccount = await checkAccountExist(accountName);
    const existPhoneNumber = await checkPhoneNumberExist(phoneNumber);

    if (existAccount) {
        isValid = false;
        checkInput.push({
            errorType: "existAccount",
            mess: "Tài khoản này đã tồn tại",
        });
    }
    if (existPhoneNumber) {
        isValid = false;
        checkInput.push({
            errorType: "existPhoneNumber",
            mess: "Số điện thoại này đã tồn tại",
        });
    }

    checkRegex.forEach((regex) => {
        if (!regex.regex.test(regex.regexType)) {
            isValid = false;
            checkInput.push(regex);
        }
    });

    if (!isValid) {
        return res.json(checkInput);
    }

    if (isValid) {
        const role = "user";
        const userId = await generateId("U");
        const today = new Date();
        let passwordHashed = await bcrypt.hash(password, 12);

        await registerAccount(
            userId,
            userName,
            accountName,
            passwordHashed,
            role,
            today,
            phoneNumber,
        );

        return res.json({
            isRegistered: true,
            mess: "Tạo tài khoản thành công",
        });
    }
}

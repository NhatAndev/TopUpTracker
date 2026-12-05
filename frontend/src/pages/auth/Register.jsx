import { Link } from "react-router-dom";
import { useState } from "react";
import API_URL from "../../../config/api.js";
import { Icon } from "@iconify/react";

export default function Register() {
    const [userName, setUserName] = useState("");
    const [accountName, setAccountName] = useState("");
    const [password, setPassword] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");

    const [errorUserName, setErrorUserName] = useState("");
    const [errorAccountName, setErrorAccountName] = useState("");
    const [errorPassword, setErrorPassword] = useState("");
    const [errorPhoneNumber, setErrorPhoneNumber] = useState("");
    const [isEmpty, setIsEmpty] = useState("");

    const [isRegistered, setIsRegistered] = useState("");
    const [isClickRegister, setIsClickRegister] = useState(false);
    const [isEyeSlash, setIsEyeSlash] = useState(true);

    const handleRegister = async () => {
        setIsClickRegister(true);
        try {
            const respone = await fetch(`${API_URL}/auth/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    userName: userName,
                    accountName: accountName,
                    password: password,
                    phoneNumber: phoneNumber,
                }),
            });

            const data = await respone.json();
            setErrorUserName("");
            setErrorAccountName("");
            setErrorPassword("");
            setErrorPhoneNumber("");

            if (data.isRegistered) {
                setIsRegistered(data.mess);
                setAccountName("");
                setPassword("");
                setUserName("");
                setPhoneNumber("");
            } else {
                setIsRegistered("");
                data.forEach((d) => {
                    setIsEmpty("");
                    if (d.isEmpty) {
                        setErrorUserName("");
                        setErrorAccountName("");
                        setErrorPassword("");
                        setErrorPhoneNumber("");
                        setIsEmpty(d.mess);
                    }
                    if (d.errorType === "errorUserName")
                        setErrorUserName(d.mess);
                    if (d.errorType === "errorAccountName")
                        setErrorAccountName(d.mess);
                    if (d.errorType === "existAccount")
                        setErrorAccountName(d.mess);
                    if (d.errorType === "errorPassword")
                        setErrorPassword(d.mess);
                    if (d.errorType === "errorPhoneNumber")
                        setErrorPhoneNumber(d.mess);
                    if (d.errorType === "existPhoneNumber")
                        setErrorPhoneNumber(d.mess);
                });
            }
        } finally {
            setIsClickRegister(false);
        }
    };

    return (
        <div className="register-form-container">
            <div className="register-title">
                <h3 className="text-white text-center">Đăng ký</h3>
            </div>
            <div className="register-form ms-3 me-3 mb-2">
                <p className="text-white mb-0">Họ Và Tên</p>
                <div className="input-wrapper">
                    <input
                        type="text"
                        className="form-control mb-2"
                        style={{ padding: "6px 50px" }}
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                    />
                    <p className="input-icon">
                        <Icon icon="bi-person-vcard" width="30px"></Icon>
                    </p>
                </div>
                {errorUserName && (
                    <small
                        className="mb-1"
                        style={{ color: "var(--check-status-error)" }}
                    >
                        {errorUserName}
                    </small>
                )}
                <p className="text-white mb-0">Tên đăng nhập</p>
                <div className="input-wrapper">
                    <input
                        type="text"
                        className="form-control mb-2"
                        style={{ padding: "6px 50px" }}
                        value={accountName}
                        placeholder="viết liền, không dấu"
                        onChange={(e) => setAccountName(e.target.value)}
                    />
                    <p className="input-icon">
                        <Icon icon="bi-at" width="30px"></Icon>
                    </p>
                </div>
                {errorAccountName && (
                    <p
                        className="mb-1"
                        style={{ color: "var(--check-status-error)" }}
                    >
                        {errorAccountName}
                    </p>
                )}
                <p className="text-white mb-1 fw-bold">Số điện thoại</p>
                <div className="input-wrapper">
                    <input
                        type="text"
                        className="form-control mb-2"
                        style={{ padding: "6px 50px" }}
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                    />
                    <p className="input-icon">
                        <Icon icon="codex:smartphone" width="30px"></Icon>
                    </p>
                </div>
                {errorPhoneNumber && (
                    <p
                        className="mb-1"
                        style={{ color: "var(--check-status-error)" }}
                    >
                        {errorPhoneNumber}
                    </p>
                )}
                <p className="text-white mb-0">Mật khẩu</p>
                <div className="input-wrapper">
                    <input
                        type={isEyeSlash ? "password" : "text"}
                        className="form-control mb-2"
                        style={{ padding: "6px 0", paddingLeft: "50px" }}
                        placeholder="9-15 ký tự, 1 kí số, 1 kí tự đặc biệt"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <p className="input-icon">
                        <Icon icon="andrsrxn:shield-check" width="30px"></Icon>
                    </p>
                    <Icon
                        icon="akar-icons:eye-open"
                        width="30px"
                        className="icon-slash cursor"
                        onClick={() => setIsEyeSlash(true)}
                    ></Icon>
                    {isEyeSlash && (
                        <Icon
                            icon="akar-icons:eye-slashed"
                            width="30px"
                            className="icon-slash cursor"
                            onClick={() => setIsEyeSlash(false)}
                        ></Icon>
                    )}
                </div>
                {errorPassword && (
                    <p
                        className="mb-1"
                        style={{ color: "var(--check-status-error)" }}
                    >
                        {errorPassword}
                    </p>
                )}
                <p
                    className="fw-bold"
                    style={{
                        color:
                            isRegistered !== ""
                                ? "var(--check-status-success)"
                                : "var(--check-status-error)",
                    }}
                >
                    {isRegistered !== "" ? isRegistered : isEmpty}
                </p>
            </div>
            <div className="mb-3 ms-3 d-flex justify-content-center">
                <button
                    className="btn btn-register text-white fw-bold w-50"
                    onClick={handleRegister}
                >
                    {isClickRegister ? <Icon icon="eos-icons:loading" /> : "ĐĂNG KÝ"}
                </button>
            </div>
            <div className="login-account d-flex justify-content-end me-2">
                <p className="mb-0 text-white pe-1 pt-0">Đã có tài khoản?</p>
                <p className="pe-2 cursor">
                    <Link className="btn-navigate" to={"/auth/login"}>
                        Quay về đăng nhập
                    </Link>
                </p>
            </div>
        </div>
    );
}

import { useState } from "react";
import { Icon } from "@iconify/react";
import { Link, useNavigate } from "react-router-dom";
import API_URL from "../../../config/api.js";

export default function Login() {
    const [accountName, setAccountName] = useState("");
    const [pass, setPass] = useState("");
    const [isLogin, setIsLogin] = useState(false);
    const [message, setMessage] = useState("");
    const [isEyeSlash, setIsEyeSlash] = useState(true);

    const navigate = useNavigate();

    const handleLogin = async () => {
        setIsLogin(true);
        try {
            const respone = await fetch(`${API_URL}/auth/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({
                    accountName: accountName,
                    password: pass,
                }),
            });
            const data = await respone.json();

            if (data.isEmpty) {
                setMessage("Chưa điền thông tin đăng nhập");
            } else if (data.status) {
                navigate("/home", {
                    state: {
                        loginComplete: true,
                    },
                    replace: true
                });
            } else {
                setMessage("Sai tài khoản hoặc mật khẩu");
            }
        } finally {
            setIsLogin(false);
        }
    };
    return (
        <>
            <div className="login-page">
                <div className="login-form-container">
                    <div className="login-title">
                        <h2 className="text-center mb-0 text-white">
                            Đăng nhập
                        </h2>
                    </div>
                    <div className="login-form">
                        <div className="user-name ms-3 mt-3">
                            <p className="text-white mb-1 fw-bold">
                                Tên đăng nhập
                            </p>
                            <div className="me-3 input-wrapper">
                                <input
                                    type="text"
                                    className="form-control"
                                    style={{ padding: "6px 50px" }}
                                    value={accountName}
                                    onChange={(e) => setAccountName(e.target.value)}
                                />
                                <p className="input-icon">
                                    <Icon icon="bi-at" width="30px"></Icon>
                                </p>
                            </div>
                        </div>
                        <div className="password ms-3 mt-3">
                            <p className="text-white mb-1 fw-bold">Mật khẩu</p>
                            <div className="me-3 input-wrapper">
                                <input
                                    type={isEyeSlash ? "password" : "text"}
                                    className="form-control"
                                    style={{ padding: "6px 50px" }}
                                    value={pass}
                                    onChange={(e) => setPass(e.target.value)}
                                />
                                <p className="input-icon">
                                    <Icon
                                        icon="andrsrxn:shield-check"
                                        width="30px"
                                    ></Icon>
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
                            <div className="mb-2 d-flex justify-content-between">
                                <span
                                    className="fw-bold"
                                    style={{
                                        color: "var(--check-status-error)",
                                    }}
                                >
                                    {message}
                                </span>
                                <span
                                    className="text-end me-3 my-3 cursor fw-bold"
                                    style={{ color: "#60A5FA" }}
                                    onClick={() =>
                                        navigate("/auth/reset-password")
                                    }
                                >
                                    Quên mật khẩu?
                                </span>
                            </div>
                        </div>
                        <div className="d-flex justify-content-center">
                            <button
                                className="btn text-white fw-bold btn-login w-50"
                                onClick={handleLogin}
                            >
                                {isLogin ? (
                                    <Icon icon="eos-icons:loading" />
                                ) : (
                                    "ĐĂNG NHẬP"
                                )}
                            </button>
                        </div>
                    </div>
                    <div className="register-account d-flex justify-content-end me-2">
                        <p className="mb-0 text-white pe-1 pt-0">
                            Chưa có tài khoản?
                        </p>
                        <p className="pe-2 cursor">
                            <Link
                                className="btn-navigate"
                                to={"/auth/register"}
                            >
                                Đăng ký ngay
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}

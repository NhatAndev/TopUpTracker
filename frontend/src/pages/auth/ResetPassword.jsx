import { Icon } from "@iconify/react";
import { useState } from "react";
import { Link } from "react-router-dom";
import API_URL from "../../../config/api.js";

export default function ResetPassword() {
    const [isEyeSlash, setIsEyeSlash] = useState(true);
    const [isLoading, setIsLoading] = useState(false);

    const [phoneNumber, setPhoneNumber] = useState("");
    const [password, setPassword] = useState("");
    const [errorInput, setErrInput] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [nonExistUser, setNonExistUser] = useState("");

    const handleResetPassword = async () => {
        setErrInput("");
        setNonExistUser("");
        if (password === "" || phoneNumber === "" || confirmPassword === "") {
            setErrInput("Vui lòng điền đầy đủ thông tin");
            return;
        }
        if (password !== confirmPassword) {
            setErrInput("Mật khẩu xác nhận không khớp");
            setIsLoading(false);
            return;
        }
        setIsLoading(true);
        const respone = await fetch(`${API_URL}/auth/reset-pass`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify({
                phoneNumber: phoneNumber,
                password: password,
            }),
        });

        setIsLoading(false);
        const data = await respone.json();

        if (!data.status) setNonExistUser(data.mess);
    };

    return (
        <>
            <div className="reset-password-page">
                <div className="reset-password-form-container">
                    <div className="reset-password-title">
                        <h2 className="text-center mb-0 text-white">
                            Lấy lại mật khẩu
                        </h2>
                    </div>
                    <div className="reset-password-form">
                        <div className="ms-3 mt-3">
                            <p className="text-white mb-1 fw-bold">
                                Số điện thoại
                            </p>
                            <div className="me-3 input-wrapper">
                                <input
                                    type="text"
                                    className="form-control"
                                    style={{ padding: "6px 50px" }}
                                    value={phoneNumber}
                                    onChange={(e) =>
                                        setPhoneNumber(e.target.value)
                                    }
                                />
                                <p className="input-icon">
                                    <Icon
                                        icon="codex:smartphone"
                                        width="30px"
                                    ></Icon>
                                </p>
                            </div>
                            <p
                                className="mb-0 fw-bold"
                                style={{ color: "var(--check-status-error)" }}
                            >
                                {nonExistUser}
                            </p>
                        </div>
                        <div className="ms-3 mt-3">
                            <p className="text-white mb-1 fw-bold">
                                Mật khẩu mới
                            </p>
                            <div className="me-3 input-wrapper">
                                <input
                                    type={isEyeSlash ? "password" : "text"}
                                    className="form-control"
                                    style={{ padding: "6px 50px" }}
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                />
                                <p className="input-icon">
                                    <Icon
                                        icon="solar:shield-check-outline"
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
                        </div>
                        <div className="ms-3 mt-3">
                            <p className="text-white mb-1 fw-bold">
                                Xác nhận mật khẩu
                            </p>
                            <div className="me-3 input-wrapper">
                                <input
                                    type="password"
                                    className="form-control"
                                    style={{
                                        padding: "6px 50px",
                                        backgroundColor:
                                            password !== "" ? "white" : "gray",
                                    }}
                                    disabled={password === "" ? true : false}
                                    value={confirmPassword}
                                    onChange={(e) =>
                                        setConfirmPassword(e.target.value)
                                    }
                                />
                                <p className="input-icon">
                                    <Icon
                                        icon="andrsrxn:shield-check"
                                        width="30px"
                                    ></Icon>
                                </p>
                            </div>
                            <p
                                className="mb-0 fw-bold"
                                style={{ color: "var(--check-status-error)" }}
                            >
                                {errorInput}
                            </p>
                        </div>
                        <div className="d-flex justify-content-center mt-3 mb-3">
                            <button
                                className="btn text-white fw-bold btn-reset w-50"
                                onClick={handleResetPassword}
                            >
                                {isLoading ? (
                                    <Icon icon="eos-icons:loading" />
                                ) : (
                                    "Cập nhật"
                                )}
                            </button>
                        </div>
                    </div>
                    <div className="reset-password d-flex justify-content-end me-2">
                        <p className="pe-2 cursor">
                            <Link className="btn-navigate" to={"/auth/login"}>
                                Quay về trang đăng nhập
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}

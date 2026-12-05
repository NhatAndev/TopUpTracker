import { Icon } from "@iconify/react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function ResetPassword() {
    const [isEyeSlash, setIsEyeSlash] = useState(true);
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
                                    // value={pass}
                                    // onChange={(e) => setPass(e.target.value)}
                                />
                                <p className="input-icon">
                                    <Icon
                                        icon="codex:smartphone"
                                        width="30px"
                                    ></Icon>
                                </p>
                            </div>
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
                                    // value={pass}
                                    // onChange={(e) => setPass(e.target.value)}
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
                                    style={{ padding: "6px 50px" }}
                                    // value={pass}
                                    // onChange={(e) => setPass(e.target.value)}
                                />
                                <p className="input-icon">
                                    <Icon
                                        icon="andrsrxn:shield-check"
                                        width="30px"
                                    ></Icon>
                                </p>
                            </div>
                        </div>
                        <div className="d-flex justify-content-center mt-3">
                            <button
                                className="btn text-white fw-bold btn-reset w-50"
                                // onClick={handleLogin}
                            >
                                {/* {isLogin ? (
                                    <Icon icon="eos-icons:loading" />
                                ) : (
                                    "ĐĂNG NHẬP"
                                )} */}
                                Cập nhật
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

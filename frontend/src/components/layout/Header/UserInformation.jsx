export default function UserInformation({
    handleLogOut,
    navigate,
    user,
    setShowUser,
}) {
    const date = new Date(user.createDate);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    return (
        <>
            <div
                onClick={() => setShowUser(false)}
                className="user-overplay"
            ></div>
            <div className="user-information">
                <p className="mb-0 p-1 info cursor">
                    Tên người dùng: {user.userName}
                </p>
                <p className="mb-0 p-1 info cursor">
                    Tên tài khoản: {user.accountName}
                </p>
                <p className="mb-0 p-1 info cursor">Vai trò: {user.role}</p>
                <p className="mb-0 p-1 info cursor">
                    Ngày tạo: {day} / {month} / {year}
                </p>
                <div className="d-flex mb-1 justify-content-center">
                    <p
                        className="mb-0 w-75"
                        style={{ borderTop: "solid 3px #514047" }}
                    ></p>
                </div>
                <div className="mt-1">
                    <div className="admin-only mb-1">
                        {user.role === "admin" && (
                            <p
                                className="mb-0 p-1 cursor"
                                onClick={() => navigate("/admin")}
                            >
                                Trang admin dashboard
                            </p>
                        )}
                    </div>
                    <div className="top-up-history mb-1">
                        <p className="mb-0 p-1 cursor">Lịch sử nạp</p>
                    </div>
                    <div className="logout">
                        <p
                            className="fw-bold cursor p-1 mb-0"
                            onClick={() =>
                                handleLogOut(navigate("/auth/login"))
                            }
                        >
                            Đăng xuất
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}

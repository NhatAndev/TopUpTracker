export default function UserInformation({ handleLogOut, navigate, user }) {
    const date = new Date(user.createDate);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return (
        <>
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
                <div className="top-up-history">
                    <p className="mb-0 p-1 cursor">Lịch sử nạp</p>
                </div>
                <div className="logout">
                    <p
                        className="fw-bold cursor p-1 mb-0"
                        onClick={() => handleLogOut(navigate("/auth/login"))}
                    >
                        Đăng xuất
                    </p>
                </div>
            </div>
        </>
    );
}

import Header from "../../components/layout/Header/Header.jsx";
import NotFoundPage from "../NotFound.jsx";

export default function AdminDashboard({ user, loading, setLoading }) {
    return (
        <>
            {user.role === "admin" ? (
                <>
                    <Header />
                    <h1>Đây là trang quản lý dành cho admin</h1>
                </>
            ) : (
                <NotFoundPage
                    notAdmin={false}
                    loading={loading}
                    setLoading={setLoading}
                />
            )}
        </>
    );
}

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API_URL from "../../../../config/api";
import Loading from "../../ui/Loading/Loading";

export default function ProtectedRoute({ loading, setLoading, Component }) {
    const [checkLogin, setCheckLogin] = useState(false);
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const handleCheckLogin = async () => {
            setCheckLogin(false);
            const respone = await fetch(`${API_URL}/check-login`, {
                credentials: "include",
            });

            const data = await respone.json();

            if (!data.status) {
                navigate("/auth/login", {
                    replace: true,
                });
                return;
            }
            setUser(data.user)
            setCheckLogin(true);
        };

        handleCheckLogin();
    }, [navigate]);

    if (!checkLogin || user.role === "") return <Loading />;

    return <Component loading={loading} setLoading={setLoading} user={user} />;
}

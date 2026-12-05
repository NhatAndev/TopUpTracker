import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API_URL from "../../../../config/api.js";

export default function ProtectedRoute({ children }) {
    const navigate = useNavigate();
    useEffect(() => {
        const handleCheckLogin = async () => {
            const respone = await fetch(`${API_URL}/check-login`, {
                credentials: "include",
            });

            const data = await respone.json();

            if (!data.status) {
                navigate("/auth/login");
            }
        };

        handleCheckLogin();
    }, [navigate]);

    return children;
}

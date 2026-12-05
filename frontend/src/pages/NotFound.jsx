import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API_URL from "../../config/api";
import Header from "../components/layout/Header/Header.jsx";
import Footer from "../components/layout/Footer/Footer.jsx";
import Loading from "../components/ui/Loading/Loading.jsx";

export default function NotFoundPage({ loading, setLoading }) {
    const [mess, setMess] = useState("");

    useEffect(() => {
        setLoading((prev) => prev + 1);
        try {
            const handleNavigateHome = async () => {
                const respone = await fetch(`${API_URL}/check-login`, {
                    method: "GET",
                    credentials: "include",
                });

                const data = await respone.json();
                if (data.status) setMess("Quay về trang chủ");
                else setMess("Quay về trang đăng nhập");
                setLoading((prev) => prev - 1);
            };

            handleNavigateHome();
        } catch (error) {
            console.log(error);
        }
    }, [setLoading]);
    const navigate = useNavigate();
    return (
        <>
            {loading !== 0 ? (
                <Loading />
            ) : (
                <>
                    <div className="homepage">
                        <Header />
                        <div className="not-found-container">
                            <div className="not-found-page">
                                <div className="not-found-content">
                                    <div>
                                        <img src="/not-found.webp" alt="" />
                                        <p className="text-white text-center">
                                            Không tìm thấy trang này
                                        </p>
                                    </div>
                                    <div className="navigate">
                                        <button
                                            className="cursor fw-bold btn btn-navigate-home"
                                            onClick={() => navigate("/home")}
                                        >
                                            {mess}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <Footer />
                    </div>
                </>
            )}
        </>
    );
}

import { useLocation, useNavigate } from "react-router-dom";
import ListGameCard from "../../../components/layout/GameCard/ListGameCard.jsx";
import Header from "../../../components/layout/Header/Header.jsx";
import { useEffect, useState } from "react";
import "./HomePage.css";
import { Icon } from "@iconify/react";
import API_URL from "../../../../config/api.js";
import Footer from "../../../components/layout/Footer/Footer.jsx";
import Loading from "../../../components/ui/Loading/Loading.jsx";

export default function HomePage({ loading, setLoading }) {
    const location = useLocation();
    const navigate = useNavigate();

    const [displayLoginNofication, setDisplayLoginNofication] = useState(true);
    const [listGame, setListGame] = useState(null);

    useEffect(() => {
        setLoading((prev) => prev + 1);
        const getAllGame = async () => {
            const respone = await fetch(`${API_URL}/list-game`, {
                method: "GET",
                credentials: "include",
            });

            const data = await respone.json();

            if (data.listGame) setListGame(data.listGame);
            setLoading((prev) => prev - 1);
        };

        getAllGame();
    }, [setLoading]);

    useEffect(() => {
        const handleShowDialog = () => {
            if (location.state?.loginComplete) {
                setDisplayLoginNofication(true);
                const timer = setTimeout(() => {
                    setDisplayLoginNofication(false);
                    navigate("/home", {
                        replace: true,
                        state: null,
                    });
                }, 3000);

                return () => clearTimeout(timer);
            }
        };

        return handleShowDialog();
    }, [location.state?.loginComplete, navigate]);

    return (
        <>
            {loading !== 0 ? (
                <Loading />
            ) : (
                <div className="homepage">
                    <Header></Header>
                    {displayLoginNofication && (
                        <div
                            className="login-dialog-nofications show-dialog"
                            style={{ fontWeight: "bold" }}
                        >
                            <div className="wrapper-dialog">
                                <div className="dialog-content d-flex mb-1">
                                    <p className="mb-0">Đăng nhập thành công</p>
                                    <div className="close-dialog">
                                        <Icon
                                            icon="ant-design:close-outlined"
                                            onClick={() =>
                                                setDisplayLoginNofication(false)
                                            }
                                            className="ms-2 cursor"
                                            width={"14px"}
                                        />
                                    </div>
                                </div>
                                <p className="mb-0 progress-bar"></p>
                            </div>
                        </div>
                    )}
                    <div className="main-content">
                        <ListGameCard listGame={listGame} navigate={navigate} />
                    </div>
                    <h1>wfcwefwef</h1>
                    <h1>wfcwefwef</h1>
                    <h1>wfcwefwef</h1>
                    <h1>wfcwefwef</h1>
                    <h1>wfcwefwef</h1>
                    <h1>wfcwefwef</h1>
                    <h1>wfcwefwef</h1>
                    <h1>wfcwefwef</h1>
                    <h1>wfcwefwef</h1>
                    <h1>wfcwefwef</h1>
                    <h1>wfcwefwef</h1>
                    <h1>wfcwefwef</h1>
                    <h1>wfcwefwef</h1>
                    <h1>wfcwefwef</h1>
                    <h1>wfcwefwef</h1>
                    <h1>wfcwefwef</h1>
                    <h1>wfcwefwef</h1>
                    <h1>wfcwefwef</h1>
                    <h1>wfcwefwef</h1>
                    <h1>wfcwefwef</h1>
                    <Footer />
                </div>
            )}
        </>
    );
}

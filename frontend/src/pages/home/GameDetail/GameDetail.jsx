import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API_URL from "../../../../config/api.js";
import Header from "../../../components/layout/Header/Header.jsx";
import Footer from "../../../components/layout/Footer/Footer.jsx";
import Loading from "../../../components/ui/Loading/Loading.jsx";

export default function GameDetail({ loading, setLoading }) {
    const { slug } = useParams();
    const [game, setGame] = useState(null);

    useEffect(() => {
        const getGame = async () => {
            setLoading((prev) => prev + 1);
            const respone = await fetch(`${API_URL}/games/${slug}`, {
                method: "GET",
                credentials: "include",
            });
            const data = await respone.json();
            if (data.game) setGame(data.game);
            setLoading((prev) => prev - 1);
        };

        getGame();
    }, [slug, setLoading]);

    return (
        <>
            {loading !== 0 ? (
                <Loading />
            ) : (
                <div className="homepage">
                    <Header />
                    <div className="main-content">
                        {game && <h1>{game.gameName}</h1>}
                    </div>
                    <Footer />
                </div>
            )}
        </>
    );
}

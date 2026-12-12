import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API_URL from "../../../config/api.js";
import Header from "../../components/layout/Header/Header.jsx";
import Footer from "../../components/layout/Footer/Footer.jsx";
import Loading from "../../components/ui/Loading/Loading.jsx";

export default function GameDetail({ loading, setLoading }) {
    const { slug } = useParams();
    const [game, setGame] = useState(null);
    const [packs, setPacks] = useState(null);

    useEffect(() => {
        const getGame = async () => {
            setLoading((prev) => prev + 1);
            try {
                const respone = await fetch(`${API_URL}/games/${slug}`, {
                    method: "GET",
                    credentials: "include",
                });
                const data = await respone.json();

                if (data.status) {
                    setGame(data.game);
                    setPacks(data.pack);
                }
            } finally {
                setLoading((prev) => prev - 1);
            }
        };

        getGame();
    }, [slug, setLoading]);

    

    return (
        <>
            {(loading !== 0 || !game || !packs) ? (
                <Loading />
            ) : (
                <div className="homepage">
                    <Header />
                    <div className="main-content container">
                        <div
                            style={{
                                display: "flex",
                                flexDirection: "column"
                            }}
                        >
                            <div className="mb-5">
                                <div
                                    style={{
                                        position: "relative",
                                        top: "20px",
                                    }}
                                >
                                    <div
                                        style={{
                                            left: "200px",
                                            width: "calc(100% - 200px)",
                                        }}
                                        className="position-absolute"
                                    >
                                        <img
                                            style={{
                                                width: "100%",
                                                height: "116px",
                                                objectFit: "cover",
                                                borderRadius: "0 10px 10px 0",
                                            }}
                                            src={`/assets/game/background_img/${game.gameDetailBackground}`}
                                            alt=""
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="detail-title py-3 px-3">
                                        <div className="detail-img">
                                            <img
                                                src={`/assets/game/detail_img/${
                                                    game.gameDetailImage
                                                }`}
                                                alt=""
                                            />
                                        </div>
                                        {/* làm sau */}
                                        <div
                                            style={{ zIndex: "12" }}
                                            className="text-white"
                                        >
                                            wefwwefwefwefwefwefwefwfewfeef
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div
                                style={{
                                    display: "flex",
                                    flexDirection: "column",
                                }}
                            >
                                <div className="saves-form mb-4">
                                    wefwefwe wefwefwefw wefwefwef wefwefwef
                                    wefweff wefwefwe wefwefwefw wefwefwef
                                    wefwefwef wefweff wefwefwe wefwefwefw
                                    wefwefwef wefwefwef wefweff wefwefwe
                                    wefwefwefw wefwefwef wefwef
                                </div>
                                <div
                                    className=""
                                    style={{
                                        display: "grid",
                                        gridTemplateColumns: "2fr 1fr",
                                        gap: "20px",
                                    }}
                                >
                                    <div
                                        style={{
                                            borderRadius: "8px",
                                            backgroundColor: "#18181b",
                                            padding: "20px",
                                        }}
                                    >
                                        <div className="text-white d-flex mb-4 gap-2">
                                            <div
                                                style={{
                                                    borderRight:
                                                        "5px solid red",
                                                    borderRadius: "10px",
                                                }}
                                            ></div>
                                            <h4 className="fw-bold">
                                                Chọn gói nạp
                                            </h4>
                                        </div>
                                        <div
                                            title="Bấm để thêm vào giỏ"
                                            className="packgame cursor"
                                        >
                                            {packs.map((pack, index) => (
                                                <div
                                                    key={index}
                                                    className="pack-container"
                                                >
                                                    <div
                                                        className="pack-img"
                                                        style={{
                                                            padding: "12px",
                                                        }}
                                                    >
                                                        <img
                                                            src={`/assets/pack_game/${pack.topUpImage}`}
                                                            alt=""
                                                        />
                                                    </div>
                                                    <div
                                                        style={{
                                                            flex: 1,
                                                            display: "flex",
                                                            flexDirection:
                                                                "column",
                                                        }}
                                                    >
                                                        <div
                                                            style={{
                                                                flex: 1,
                                                                fontSize:
                                                                    "var(--text-size)",
                                                            }}
                                                            className="pack-name fw-bold pt-2 text-start"
                                                        >
                                                            <span>
                                                                {pack.topUpName}
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="pack-price fw-bold"
                                                            style={{
                                                                color: "var(--button-text)",
                                                            }}
                                                        >
                                                            <span>
                                                                {Number(
                                                                    pack.unitPrice,
                                                                ).toLocaleString(
                                                                    "vi-VN",
                                                                )}
                                                                đ
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="cart">
                                        wefwf fwfwfewefwefwefwfe wefwf
                                        fwfwfewefwefwefwfe wef
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <Footer />
                </div>
            )}
        </>
    );
}

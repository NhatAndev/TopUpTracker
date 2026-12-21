import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import Header from "../../components/layout/Header/Header.jsx";
import Footer from "../../components/layout/Footer/Footer.jsx";
import Loading from "../../components/ui/Loading/Loading.jsx";
import { Icon } from "@iconify/react";
import { useRef } from "react";
import {
    addToCart,
    clearTimeOutRef,
    getDataGame,
    setCartQuantity,
    showNotificationCart,
    truncateWhenResizeWindow,
    validFormGameDetail,
} from "./GameDetail.js";
import Nofications from "../../components/ui/Nofications/Nofications.jsx";

export default function GameDetail({ user, loading, setLoading }) {
    const { slug } = useParams();
    const [game, setGame] = useState(null);
    const [packs, setPacks] = useState(null);
    const [openListServer, setOpenListServer] = useState(false);
    const [servers, setServers] = useState(null);
    const [selectServer, setSelectServer] = useState("");
    const [uid, setUID] = useState("");
    const [nofication, setNofication] = useState({
        display: false,
        mess: "",
        messCart: "",
    });
    const [clickCount, setClickCount] = useState(0);
    const [cart, setCart] = useState([]);
    const [mobileCart, setMobileCart] = useState(false);
    const [openMobileCart, setOpenMobileCart] = useState(false);

    const totalPrice = useMemo(() => {
        return cart.reduce((acc, item) => {
            return acc + item.quantity * item.unitPrice;
        }, 0);
    }, [cart]);

    const totalProduct = useMemo(() => {
        return cart.reduce((acc, item) => {
            acc += item.quantity;
            return acc;
        }, 0);
    }, [cart]);

    const [currentScreenWidth, setCurrentScreenWidth] = useState(
        window.innerWidth,
    );

    useEffect(() => {
        return truncateWhenResizeWindow(setCurrentScreenWidth);
    }, []);

    useEffect(() => {
        getDataGame(slug, setLoading, setGame, setPacks, setServers);
    }, [slug, setLoading]);

    let validFormRef = useRef(null);
    let scrollRef = useRef(null);
    let cartRef = useRef(null);

    const notificationRef = [validFormRef, cartRef];

    const handleSaveFormGame = async () => {
        if (validFormRef.current !== null) clearTimeOutRef(notificationRef);

        setClickCount((c) => c + 1);

        validFormGameDetail(
            selectServer,
            uid,
            user,
            game,
            setNofication,
            validFormRef,
            setClickCount,
            true,
        );
    };

    const [clickedPack, setClickedPack] = useState([]);

    const notificationCart = (packName) => {
        if (cartRef.current !== null) clearTimeOutRef(notificationRef);

        setClickCount((c) => c + 1);
        showNotificationCart(
            setNofication,
            cartRef,
            packName,
            setClickCount,
            true,
        );
    };

    return (
        <>
            {loading !== 0 || !game || !packs || !servers ? (
                <Loading />
            ) : (
                <div className="homepage">
                    {nofication.display && (
                        <Nofications
                            click={clickCount}
                            nofications={nofication}
                            setNofications={setNofication}
                        />
                    )}
                    <Header />
                    <div className="main-content container">
                        <div
                            style={{
                                display: "flex",
                                flexDirection: "column",
                            }}
                        >
                            <div className="mb-5">
                                <div
                                    style={{
                                        position: "relative",
                                        top: "20px",
                                    }}
                                >
                                    <div className="detail-title">
                                        <div className="background-img-game">
                                            <img
                                                style={{
                                                    width: "100%",
                                                    height: "116px",
                                                    objectFit: "cover",
                                                    borderRadius:
                                                        "0 10px 10px 0",
                                                }}
                                                src={`/assets/game/background_img/${game.gameDetailBackground}`}
                                                alt=""
                                                loading="lazy"
                                            />
                                        </div>
                                        <div className="detail-content py-3 px-3">
                                            <div className="detail-img">
                                                <img
                                                    src={`/assets/game/detail_img/${
                                                        game.gameDetailImage
                                                    }`}
                                                    alt=""
                                                />
                                            </div>
                                            {/* prettier-ignore */}
                                            <div className="mt-3 d-flex flex-column gap-3">
                                                <h4 style={{fontSize: "18px"}} className="mb-0 fw-bold">{game.gameName}</h4>
                                                <div style={{fontSize: "14px"}}>
                                                    <span className="mb-0 text-secondary fw-bold">Đã bán: </span>
                                                    <span>12</span>
                                                </div>
                                            </div>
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
                                <div
                                    ref={scrollRef}
                                    className="form-container mb-4"
                                >
                                    <div className="form-saves">
                                        <div
                                            style={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                            }}
                                            className="mb-4"
                                        >
                                            <div className="d-flex gap-2 align-items-center position-relative">
                                                <div
                                                    style={{
                                                        borderRight:
                                                            "5px solid red",
                                                        borderRadius: "10px",
                                                        height: "25px",
                                                    }}
                                                ></div>
                                                <h4
                                                    style={{ fontSize: "18px" }}
                                                    className="mb-0 text-white fw-bold"
                                                >
                                                    Thông tin tài khoản
                                                </h4>
                                            </div>
                                            {/* prettier-ignore */}
                                            <div
                                                ref={validFormRef} 
                                                onClick={() =>
                                                    handleSaveFormGame()
                                                } 
                                                className="d-flex cursor text-white align-items-center"
                                            >
                                                <Icon
                                                    icon={
                                                        "coolicons:download-duocolor"
                                                    }
                                                    className="d-flex "
                                                    width={"20px"}
                                                />
                                                <h6 style={{fontSize: "12px"}} className="mb-0 fw-bold">
                                                    Lưu form
                                                </h6>
                                            </div>
                                        </div>
                                        <div className="form-info text-white">
                                            <div>
                                                <span>Tên game</span>
                                                <div className="mt-2">
                                                    <div className="input-wrapper">
                                                        <input
                                                            style={{
                                                                paddingLeft:
                                                                    "40px",
                                                                backgroundColor:
                                                                    "#1a2238",
                                                                border: "1px #2d3748 solid",
                                                            }}
                                                            type="text"
                                                            className="form-control text-white"
                                                            value={
                                                                game?.gameName
                                                            }
                                                            disabled
                                                        />
                                                        <div className="input-icon">
                                                            <Icon
                                                                className="text-white"
                                                                icon="andrsrxn:game-controller"
                                                                width={"20px"}
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div>
                                                <span>Server</span>
                                                <div
                                                    className="mt-2"
                                                    onClick={() =>
                                                        setOpenListServer(
                                                            (prev) => !prev,
                                                        )
                                                    }
                                                >
                                                    <div className="input-wrapper">
                                                        <div className="select-server-container">
                                                            <div>
                                                                {!selectServer ? (
                                                                    <span>
                                                                        Chọn
                                                                        server
                                                                    </span>
                                                                ) : (
                                                                    <span>
                                                                        {
                                                                            selectServer
                                                                        }
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <div>
                                                                <Icon
                                                                    icon={
                                                                        !openListServer
                                                                            ? "akar-icons:chevron-down"
                                                                            : "akar-icons:chevron-up"
                                                                    }
                                                                />
                                                            </div>
                                                        </div>
                                                        <div className="input-icon">
                                                            <Icon
                                                                className="text-white"
                                                                icon="reicon:global"
                                                                width={"20px"}
                                                            />
                                                        </div>
                                                        {openListServer && (
                                                            <div
                                                                style={{
                                                                    borderRadius:
                                                                        "5px",
                                                                    width: "100%",
                                                                    position:
                                                                        "absolute",
                                                                    marginTop:
                                                                        "10px",
                                                                    backgroundColor:
                                                                        "#1a2238",
                                                                    color: "white",
                                                                    zIndex: "1",
                                                                }}
                                                            >
                                                                {/* prettier-ignore */}
                                                                <div>
                                                                    {servers.map((server, index) => <>
                                                                        <div key={index} >
                                                                            <p
                                                                                onClick={() => setSelectServer(server.serverName)} 
                                                                                className="mb-0 cursor select-server text-start p-1"
                                                                            >
                                                                                {server.serverName}
                                                                            </p>
                                                                        </div>
                                                                    </>)}
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            <div>
                                                <span>UID</span>
                                                <div className="mt-2">
                                                    <div className="input-wrapper">
                                                        <input
                                                            style={{
                                                                paddingLeft:
                                                                    "40px",
                                                                backgroundColor:
                                                                    "#1a2238",
                                                                border: "1px #2d3748 solid",
                                                            }}
                                                            value={uid}
                                                            onChange={(e) =>
                                                                setUID(
                                                                    e.target
                                                                        .value,
                                                                )
                                                            }
                                                            type="text"
                                                            className="form-control text-white"
                                                        />
                                                        <div className="input-icon">
                                                            <Icon
                                                                className="text-white"
                                                                icon="lucide:id-card"
                                                                width={"20px"}
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="topup-container">
                                    <div>
                                        <div
                                            style={{
                                                borderRadius: "8px",
                                                backgroundColor: "#18181b",
                                                padding: "20px",
                                            }}
                                        >
                                            <div className="text-white align-items-center d-flex mb-4 gap-2">
                                                <div
                                                    style={{
                                                        borderRight:
                                                            "5px solid red",
                                                        borderRadius: "10px",
                                                        height: "25px",
                                                    }}
                                                ></div>
                                                <h4
                                                    style={{ fontSize: "18px" }}
                                                    className="fw-bold mb-0"
                                                >
                                                    Chọn gói nạp
                                                </h4>
                                            </div>
                                            <div
                                                ref={cartRef}
                                                title="Bấm để thêm vào giỏ"
                                                className="packgame cursor"
                                            >
                                                {packs.map((pack, index) => (
                                                    <>
                                                        {/* prettier-ignore */}
                                                        <div
                                                        key={pack.topUpId}
                                                        onClick={() => {
                                                            setClickedPack((prev) => [
                                                                ...prev,
                                                                { name: pack.topUpId },
                                                            ]);

                                                            setCart((prev) => addToCart(prev, pack));
                                                            notificationCart(pack.topUpName);
                                                        }}
                                                        className={
                                                            clickedPack.find((item) => item.name === pack.topUpId)
                                                                ? "pack-clicked"
                                                                : "pack-container"
                                                        }
                                                        style={{ animationDelay: `${index * 0.02}s` }}
                                                    >
                                                        {/* prettier-ignore */}
                                                        <div className="pack-img position-relative" style={{ padding: "12px" }}>
                                                            {clickedPack.find((item) => item.name === pack.topUpId) &&
                                                                <Icon className="icon-clicked" icon="tabler:check"/>
                                                            }
                                                            <img src={`/assets/pack_game/${pack.topUpImage}`} alt="" />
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
                                                    </>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="topup-desc">
                                            <div className="d-flex gap-2 mb-2">
                                                <div
                                                    style={{
                                                        borderLeft:
                                                            "5px solid red",
                                                        borderRadius: "10px",
                                                        height: "25px",
                                                    }}
                                                ></div>
                                                <div>
                                                    Ảnh Vô Tri, Nothing Special
                                                </div>
                                            </div>
                                            <div className="mb-2">
                                                Chủ yếu ảnh để trang trí thôi.
                                                Không có gì đặc biệt. Ai thích
                                                thì lưu về dùng làm hình nền
                                                cũng được.
                                            </div>
                                            <div className="desc-img mb-2">
                                                <img
                                                    src={`/assets/game/description_img/${game.gameDescriptionImg}`}
                                                    alt=""
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="cart">
                                        <div className="cart-title gap-2 h-100">
                                            <div
                                                style={{
                                                    borderRadius: "10px",
                                                    borderRight:
                                                        "5px solid red",
                                                    height: "25px",
                                                }}
                                            ></div>
                                            <h4
                                                style={{ fontSize: "18px" }}
                                                className="text-white mb-0 fw-bold"
                                            >
                                                {cart.length === 0
                                                    ? "Giỏ hàng"
                                                    : "Chi tiết giỏ hàng"}
                                            </h4>
                                        </div>
                                        <div>
                                            {cart.length === 0 ? (
                                                <div
                                                    style={{
                                                        color: "white",
                                                        border: "1px dashed white",
                                                        marginTop: "20px",
                                                        minHeight: "150px",
                                                        display: "flex",
                                                        flexDirection: "column",
                                                        alignItems: "center",
                                                        justifyContent:
                                                            "center",
                                                    }}
                                                >
                                                    <Icon
                                                        icon="andrsrxn:shopping-cart"
                                                        width="50px"
                                                    />
                                                    <span>Giỏ hàng trống</span>
                                                    <span>
                                                        Chọn gói nạp để lấp đầy
                                                    </span>
                                                </div>
                                            ) : (
                                                <>
                                                    <div className="d-flex mt-3 justify-content-between align-items-center text-danger">
                                                        {/* prettier-ignore */}
                                                        <div>
                                                            <span style={{fontSize: "14px"}} className="text-white fw-bold">
                                                                SL gói nạp ({} gói)
                                                            </span>
                                                        </div>
                                                        <span
                                                            style={{
                                                                fontSize:
                                                                    "14px",
                                                            }}
                                                            className="cursor fw-bold"
                                                            onClick={() => {
                                                                setCart([]);
                                                                setClickedPack(
                                                                    [],
                                                                );
                                                            }}
                                                        >
                                                            Xóa tất cả
                                                        </span>
                                                    </div>
                                                    {/* prettier-ignore */}
                                                    <div style={{
                                                        maxHeight: "400px",
                                                        overflowY: "auto",
                                                        scrollbarWidth: "thin",
                                                        scrollbarColor: "#858585 transparent",
                                                    }} className="mt-3 text-white w-100">
                                                        {
                                                            cart.map((c) => (
                                                            <div 
                                                                key={c.topUpId}
                                                                className="mb-2 cart-item"
                                                            >
                                                                <div>
                                                                    <img 
                                                                        style={{
                                                                            borderRadius: "10px",
                                                                            width: "58px"
                                                                        }} 
                                                                        src={`/assets/pack_game/${c.topUpImage}`} 
                                                                        alt={c.topUpName} 
                                                                    />
                                                                </div>
                                                                <div 
                                                                    style={{
                                                                        color: "var(--button-text)",
                                                                        display: "flex",
                                                                        flexDirection: "column",
                                                                        gap: "10px",
                                                                        justifyContent: "space-between",
                                                                    }} 
                                                                    className="fw-bold"
                                                                >
                                                                    <div className="d-flex justify-content-between">
                                                                        <p className="mb-0 text-white">{c.topUpName}</p>
                                                                        <div className="">
                                                                            <Icon 
                                                                                width="20px"
                                                                                icon="clarity:close-line" 
                                                                                onClick={() => {
                                                                                    setCart(item => item.filter(p => p.topUpId !== c.topUpId))
                                                                                }}
                                                                                className="btn-remove"
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                    <div className="d-flex justify-content-between">
                                                                        <span>{Number(c.unitPrice).toLocaleString("vi-VN")}đ</span>
                                                                        <div style={{
                                                                                backgroundColor: "#27272a",
                                                                                width: "80px",
                                                                                display: "grid",
                                                                                gridTemplateColumns: "1fr 2fr 1fr",
                                                                                borderRadius: "5px",
                                                                                placeItems: "center",
                                                                                border: "1px solid #474766",
                                                                                padding: "2px",
                                                                                color: "white"
                                                                            }}
                                                                        >
                                                                            <div 
                                                                                onClick={() => 
                                                                                    setCart(cart => setCartQuantity(cart, c, true))
                                                                                }
                                                                                className="btn-plus text-center cursor w-100"
                                                                            >
                                                                                <Icon icon="akar-icons:plus"></Icon>
                                                                            </div>
                                                                            <div>
                                                                                {c.quantity}
                                                                            </div>
                                                                            <div 
                                                                                onClick={() => 
                                                                                    {
                                                                                        if(c.quantity === 1) 
                                                                                            return setCart(item => item.filter(p => p.topUpId !== c.topUpId))
                                                                                        return setCart(cart => setCartQuantity(cart, c, false))
                                                                                    }
                                                                                }
                                                                                className="btn-minus text-center cursor w-100"
                                                                            >
                                                                                <Icon icon="akar-icons:minus"></Icon>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>                                         
                                                        ))}
                                                    </div>
                                                    {/* prettier-ignore */}
                                                    <div style={{border: "1px solid #5a5a85"}} className="mt-3"></div>
                                                    {/* prettier-ignore */}
                                                    <div className="text-white d-flex justify-content-between mt-3">
                                                        <span style={{fontSize: "13px"}} className="text-white">
                                                                Tạm tính ({totalProduct} sản phẩm)
                                                            </span>
                                                        <span 
                                                        style={{
                                                                color: "white",
                                                            }}
                                                        >
                                                            {totalPrice.toLocaleString("vi-VN")} đ
                                                        </span>
                                                    </div>
                                                    <div className="text-white d-flex justify-content-between mt-3">
                                                        <span
                                                            style={{
                                                                fontSize:
                                                                    "16px",
                                                                fontWeight:
                                                                    "bold",
                                                            }}
                                                            className="text-white"
                                                        >
                                                            Tổng cộng
                                                        </span>
                                                        {/* prettier-ignore */}
                                                        <h4
                                                            style={{
                                                                color: "var(--button-text)",
                                                                fontWeight:
                                                                    "bold",
                                                            }}
                                                        >
                                                            {totalPrice.toLocaleString("vi-VN")} đ
                                                        </h4>
                                                    </div>
                                                    {/* prettier-ignore */}
                                                    <div className="mt-3 w-100">
                                                        <button
                                                            onClick={() => {
                                                                if(selectServer === "" || uid === "")
                                                                {
                                                                    scrollRef.current?.scrollIntoView(
                                                                        {
                                                                            behavior:
                                                                                "smooth",
                                                                            block: "start",
                                                                        },
                                                                    );
                                                                    handleSaveFormGame();
                                                                }
                                                            }}
                                                            className="btn click w-100 fw-bold btn-primary text-white"
                                                        >
                                                            <Icon
                                                                icon="ant-design:shopping-cart-outlined"
                                                                width="30px"
                                                            ></Icon>
                                                            <span className="ms-2">
                                                                THANH TOÁN
                                                            </span>
                                                        </button>
                                                    </div>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mobile-cart text-white p-2">
                        {mobileCart && (
                            <>
                                <div className="mobile-cart-nav">
                                    <div
                                        style={{
                                            position: "sticky",
                                            top: "0",
                                            left: "0",
                                            minHeight: "50px",
                                            maxHeight: "60px",
                                            display: "flex",
                                            zIndex: "203",
                                            alignItems: "center",
                                            borderBottom: "1px solid gray",
                                        }}
                                    >
                                        <div style={{ flex: 1 }}></div>
                                        <span
                                            style={{ flex: 6 }}
                                            className="text-center"
                                        >
                                            Giỏ hàng & tạo hóa đơn
                                        </span>
                                        <div
                                            onClick={() => setMobileCart(false)}
                                            style={{ flex: 1 }}
                                            className="text-center"
                                        >
                                            <Icon icon="ant-design:close-outlined"></Icon>
                                        </div>
                                    </div>
                                    {/* prettier-ignore */}
                                    <div 
                                        style={{
                                            maxHeight: "80vh",
                                            overflowY: "auto",
                                            padding: "0 10px",
                                            scrollbarWidth: "thin",
                                            scrollbarColor: "#858585 transparent",
                                        }} className="mt-3 text-white w-100">
                                        {
                                            cart.map((c) => (
                                            <div 
                                                style={{
                                                    border: "1px solid #3f3f46",
                                                    borderRadius: "10px",
                                                    marginRight: "5px",
                                                    backgroundColor: "#1e1e21",
                                                    padding: "10px",
                                                    fontSize: "13px",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    marginBottom: "10px",
                                                }}
                                                key={c.topUpId}
                                            >
                                                <div>
                                                    <img 
                                                        style={{
                                                            borderRadius: "10px",
                                                            width: "58px"
                                                        }} 
                                                        src={`/assets/pack_game/${c.topUpImage}`} 
                                                        alt={c.topUpName} 
                                                    />
                                                </div>
                                                <div style={{flex: 1, fontSize: "13px"}} className="ms-2 me-2 d-flex flex-column">
                                                    <p className="mb-0 text-white">{currentScreenWidth < 340 && c.topUpName.length > 15 ? c.topUpName.slice(0, 26) + "..." : c.topUpName}</p>
                                                    <span>{Number(c.unitPrice).toLocaleString("vi-VN")}đ</span>
                                                </div>
                                                <div style={{height: "58px"}} className="d-flex flex-column align-items-end justify-content-between">
                                                    <div>
                                                        <Icon 
                                                            width="16px"
                                                            icon="clarity:close-line" 
                                                            onClick={() => {
                                                                setCart(item => item.filter(p => p.topUpId !== c.topUpId))
                                                            }}
                                                            className="btn-remove"
                                                        />
                                                    </div>
                                                    <div style={{
                                                            backgroundColor: "#27272a",
                                                            width: "60px",
                                                            display: "grid",
                                                            gridTemplateColumns: "1fr 2fr 1fr",
                                                            borderRadius: "5px",
                                                            placeItems: "center",
                                                            border: "1px solid #474766",
                                                            padding: "2px",
                                                            color: "white",
                                                            fontSize: "13px"
                                                        }}
                                                    >
                                                        <div 
                                                            onClick={() => 
                                                                setCart(cart => setCartQuantity(cart, c, true))
                                                            }
                                                            className="text-center cursor w-100"
                                                        >
                                                            <Icon icon="akar-icons:plus"></Icon>
                                                        </div>
                                                        <div>
                                                            {c.quantity}
                                                        </div>
                                                        <div 
                                                            onClick={() => 
                                                                {
                                                                    if(c.quantity === 1) 
                                                                        return setCart(item => item.filter(p => p.topUpId !== c.topUpId))
                                                                    return setCart(cart => setCartQuantity(cart, c, false))
                                                                }
                                                            }
                                                            className="text-center cursor w-100"
                                                        >
                                                            <Icon icon="akar-icons:minus"></Icon>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>                                         
                                        ))}
                                    </div>

                                    <div
                                        style={{
                                            position: "fixed",
                                            bottom: "0",
                                            left: "0",
                                            width: "100%",
                                            height: "calc(100vh - 80vh - 60px)",
                                            padding: "12px",
                                        }}
                                    >
                                        <button
                                            className="btn w-100 btn-primary text-white fw-bold"
                                            style={{
                                                borderRadius: "10px",
                                                height: "100%",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "space-between",
                                                padding: "0 10px",
                                            }}
                                        >
                                            {/* prettier-ignore */}
                                            <div
                                                className="d-flex flex-column justify-content-center align-items-start"
                                            >
                                                <span style={{fontSize: "11px"}}>Tổng cộng</span>
                                                <span style={{fontSize: "18px"}}>
                                                    {totalPrice.toLocaleString("vi-VN")} đ
                                                </span>
                                            </div>

                                            <span
                                                style={{
                                                    borderLeft:
                                                        "3px solid #525255",
                                                    height: "20px",
                                                }}
                                                className="gap-2 d-flex align-content-center"
                                            >
                                                <span className="ms-3 d-flex align-content-center">
                                                    <Icon
                                                        icon="ant-design:shopping-cart-outlined"
                                                        width="20px"
                                                    ></Icon>
                                                </span>
                                                <span
                                                    style={{ fontSize: "14px" }}
                                                    className="m-0"
                                                >
                                                    THANH TOÁN
                                                </span>
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}
                        <div className="d-flex justify-content-between gap-2 align-items-center">
                            <div
                                onClick={() => setMobileCart(true)}
                                className="d-flex gap-2 align-items-center"
                            >
                                <div>
                                    <Icon
                                        icon="andrsrxn:shopping-cart"
                                        width="24px"
                                    ></Icon>
                                </div>
                                <div
                                    style={{
                                        fontSize: "16px",
                                        padding: "0",
                                    }}
                                    className="d-flex align-items-center flex-column"
                                >
                                    {cart.length === 0 ? (
                                        <small className="text-secondary fw-bold">
                                            {currentScreenWidth < 350
                                                ? "Giỏ hàng tr" + "..."
                                                : "Giỏ hàng trống"}
                                        </small>
                                    ) : (
                                        <small style={{fontSize: "11px"}} className="text-secondary text-start fw-bold">
                                            {totalProduct + " sản phẩm"}
                                        </small>
                                    )}
                                    {/* prettier-ignore */}
                                    <small style={{color: "var(--button-text)", fontWeight: "bold"}}>
                                        {
                                            (currentScreenWidth < 350 && totalPrice.toLocaleString("vi-VN").length > 8) 
                                            ? 
                                            totalPrice.toLocaleString("vi-VN").slice(0, 7) + "..." 
                                            : 
                                            totalPrice.toLocaleString("vi-VN")
                                        } đ
                                    </small>
                                </div>
                                <div>
                                    <Icon
                                        icon="biskit:arrow-bar-up"
                                        width="24px"
                                    ></Icon>
                                </div>
                            </div>
                            <button
                                onClick={() => setMobileCart(true)}
                                style={{ borderRadius: "30px" }}
                                className={`btn ${cart.length !== 0 ? "btn-primary" : "btn-secondary disabled"} fw-bold`}
                            >
                                <div
                                    style={{ gap: "10px" }}
                                    className="d-flex justify-content-center align-items-center"
                                >
                                    <Icon
                                        icon="andrsrxn:shopping-cart"
                                        width="20px"
                                    ></Icon>
                                    <span style={{ fontSize: "14px" }}>
                                        THANH TOÁN
                                    </span>
                                </div>
                            </button>
                        </div>
                    </div>
                    <Footer />
                </div>
            )}
        </>
    );
}

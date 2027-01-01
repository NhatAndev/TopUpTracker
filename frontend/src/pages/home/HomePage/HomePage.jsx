import { useLocation, useNavigate } from "react-router-dom";
import ListGameCard from "../../../components/layout/GameCard/ListGameCard.jsx";
import Header from "../../../components/layout/Header/Header.jsx";
import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import API_URL from "../../../../config/api.js";
import Footer from "../../../components/layout/Footer/Footer.jsx";
import Loading from "../../../components/ui/Loading/Loading.jsx";
import { useRef } from "react";
import { Carousel } from "bootstrap";
import Nofications from "../../../components/ui/Nofications/Nofications.jsx";

export default function HomePage({ loading, setLoading }) {
    const location = useLocation();
    const navigate = useNavigate();

    const [displayLoginNofication, setDisplayLoginNofication] = useState({
        display: false,
        mess: ""
    });
    const [invoiceNofication, setInvoiceNofication] = useState({
        status: false,
        mess: "",
    });

    const [listGame, setListGame] = useState(null);
    const [isClickMonth, setIsClickMonth] = useState(false);
    const [selectedMonth, setSelectedMonth] = useState("");
    const [year, setYear] = useState("");
    const [showNotice, setShowNotice] = useState(true);

    const months = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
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
                setDisplayLoginNofication(() => ({
                    display: true,
                    mess: "Đăng nhập thành công"
                }));
                const timer = setTimeout(() => {
                    setDisplayLoginNofication((prev) => ({
                        ...prev,
                        display: false,
                        mess: "",
                    }));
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

    const carouselRef = useRef(null);
    useEffect(() => {
        if (carouselRef.current === null) return;

        const carousel = new Carousel(carouselRef.current, {
            interval: 4000,
        });
        carousel.cycle();

        return () => carousel.dispose();
    }, [loading]);
    

    let timeRef = useRef(null);
    const displayInvoiceNofication = () => {
        if (timeRef.current === null) return;
        clearTimeout(timeRef.current);
        if (selectedMonth === "" || year === "") {
            setInvoiceNofication({
                status: true,
                mess: "Vui lòng không bỏ sót tháng hoặc năm",
            });
            timeRef.current = setTimeout(() => {
                setInvoiceNofication({
                    status: false,
                    mess: "",
                });
            }, 1500);
        } else if (year < 2026 || !Number(year)) {
            setInvoiceNofication({
                status: true,
                mess: "Năm phải là số hoặc > 2026",
            });
            timeRef.current = setTimeout(() => {
                setInvoiceNofication({
                    status: false,
                    mess: "",
                });
            }, 1500);
        }
    };

    return (
        <>
            {loading !== 0 ? (
                <Loading />
            ) : (
                <div className="homepage">
                    <Header></Header>
                    <div className="container">
                        <div
                            ref={carouselRef}
                            id="carouselId"
                            className="carousel slide my-5"
                            data-bs-pause="false"
                            data-bs-touch="true"
                        >
                            <div className="carousel-indicators">
                                <button
                                    type="button"
                                    data-bs-target="#carouselId"
                                    data-bs-slide-to="0"
                                    className="active"
                                    aria-current="true"
                                ></button>
                                <button
                                    type="button"
                                    data-bs-target="#carouselId"
                                    data-bs-slide-to="1"
                                ></button>
                                <button
                                    type="button"
                                    data-bs-target="#carouselId"
                                    data-bs-slide-to="2"
                                ></button>
                                <button
                                    type="button"
                                    data-bs-target="#carouselId"
                                    data-bs-slide-to="3"
                                ></button>
                                <button
                                    type="button"
                                    data-bs-target="#carouselId"
                                    data-bs-slide-to="4"
                                ></button>
                                <button
                                    type="button"
                                    data-bs-target="#carouselId"
                                    data-bs-slide-to="5"
                                ></button>
                                <button
                                    type="button"
                                    data-bs-target="#carouselId"
                                    data-bs-slide-to="6"
                                ></button>
                            </div>

                            <div className="carousel-inner">
                                <div className="carousel-item active">
                                    <img
                                        src="/crs-1.webp"
                                        className="w-100 d-block"
                                    />
                                </div>

                                <div className="carousel-item">
                                    <img
                                        src="/crs-2.webp"
                                        className="w-100 d-block"
                                    />
                                </div>

                                <div className="carousel-item">
                                    <img
                                        src="/crs-3.webp"
                                        className="w-100 d-block"
                                    />
                                </div>

                                <div className="carousel-item">
                                    <img
                                        src="/crs-4.webp"
                                        className="w-100 d-block"
                                    />
                                </div>

                                <div className="carousel-item">
                                    <img
                                        src="/crs-5.webp"
                                        className="w-100 d-block"
                                    />
                                </div>

                                <div className="carousel-item">
                                    <img
                                        src="/crs-6.webp"
                                        className="w-100 d-block"
                                    />
                                </div>

                                <div className="carousel-item">
                                    <img
                                        src="/crs-7.webp"
                                        className="w-100 d-block"
                                    />
                                </div>
                            </div>

                            <button
                                className="carousel-control-prev"
                                type="button"
                                data-bs-target="#carouselId"
                                data-bs-slide="prev"
                            >
                                <div className="icon-carou">
                                    <Icon
                                        icon="ooui:arrow-next-rtl"
                                        width="20px"
                                    />
                                </div>
                            </button>

                            <button
                                className="carousel-control-next"
                                type="button"
                                data-bs-target="#carouselId"
                                data-bs-slide="next"
                            >
                                <div className="icon-carou">
                                    <Icon
                                        icon="ooui:arrow-next-ltr"
                                        width="20px"
                                    />
                                </div>
                            </button>
                        </div>
                    </div>
                    {displayLoginNofication && (
                        <Nofications
                            nofications={displayLoginNofication}
                            setNofications={setDisplayLoginNofication}
                        />
                    )}
                    <div className="container main-content">
                        <div className="invoice-section my-3">
                            <div className="px-4 py-3 invoice-container">
                                {invoiceNofication.status && (
                                    <div className="warning-nofications position-absolute">
                                        <Icon
                                            icon={"andrsrxn:warning-circle"}
                                            width={"20px"}
                                        />
                                        <span>{invoiceNofication.mess}</span>
                                    </div>
                                )}
                                <div style={{ flex: 1, color: "white" }}>
                                    <h3 className="">
                                        Thống kê nạp theo tháng
                                    </h3>
                                </div>
                                <div
                                    style={{ flex: 1 }}
                                    className="invoice-time"
                                >
                                    <div className="position-relative cursor">
                                        <div
                                            className="dropdown"
                                            style={{
                                                backgroundColor: "#252534",
                                                borderRadius: "5px",
                                            }}
                                        >
                                            <span
                                                onClick={() =>
                                                    setIsClickMonth(
                                                        (prev) => !prev,
                                                    )
                                                }
                                                className="dropdown-text text-white"
                                            >
                                                {selectedMonth === "" ? (
                                                    <span>Tất cả</span>
                                                ) : (
                                                    <>
                                                        {/* prettier-ignore */}
                                                        <span>
                                                        Tháng: {selectedMonth}
                                                    </span>
                                                    </>
                                                )}
                                            </span>
                                            {!isClickMonth ? (
                                                <Icon
                                                    icon="nrk:arrow-dropdown"
                                                    className="dropdown-icon text-white"
                                                    width={"30px"}
                                                ></Icon>
                                            ) : (
                                                <Icon
                                                    icon="mdi:menu-up"
                                                    className="dropdown-icon text-white"
                                                    width={"30px"}
                                                ></Icon>
                                            )}
                                        </div>
                                        <div
                                            className="position-absolute"
                                            style={{ width: "100%" }}
                                        >
                                            {isClickMonth && (
                                                <div className="dropdown-content">
                                                    {months.map(
                                                        (month, index) => (
                                                            <p
                                                                onClick={() => {
                                                                    setSelectedMonth(
                                                                        month,
                                                                    );
                                                                    setIsClickMonth(
                                                                        false,
                                                                    );
                                                                }}
                                                                key={index}
                                                                className="drop-month mb-1 mt-2 mx-1"
                                                            >
                                                                {month}
                                                            </p>
                                                        ),
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={year}
                                            onChange={(e) =>
                                                setYear(e.target.value)
                                            }
                                            style={{
                                                backgroundColor: "#252534",
                                                border: "1px solid #38384D",
                                                color: "white",
                                            }}
                                            placeholder="Nhập vào năm..."
                                        />
                                    </div>
                                </div>

                                <div
                                    style={{
                                        flex: 1,
                                        borderTop: "2px solid #2C2C3A",
                                    }}
                                ></div>
                                <div
                                    style={{
                                        flex: 1,
                                    }}
                                >
                                    <div
                                        style={{
                                            display: "flex",
                                            justifyContent: "start",
                                            paddingTop: "20px",
                                            paddingBottom: "30px",
                                            gap: "10px",
                                        }}
                                    >
                                        <button
                                            ref={timeRef}
                                            style={{
                                                backgroundColor: "#7C3AED",
                                                borderRadius: "10px",
                                                color: "white",
                                            }}
                                            className="btn click"
                                            onClick={displayInvoiceNofication}
                                        >
                                            Tra cứu
                                        </button>
                                        <button
                                            style={{
                                                backgroundColor: "#DC2626",
                                                borderRadius: "10px",
                                                color: "white",
                                            }}
                                            className="btn click"
                                            onClick={() => {
                                                setSelectedMonth("");
                                                setYear("");
                                                setInvoiceNofication(
                                                    (prev) => ({
                                                        ...prev,
                                                        status: false,
                                                    }),
                                                );
                                            }}
                                        >
                                            Clear
                                        </button>
                                    </div>
                                </div>

                                <div
                                    className="total-money"
                                    style={{ color: "#9A9AAE" }}
                                >
                                    <div className="d-flex justify-content-between">
                                        <span>Số tiền: </span>
                                        <span
                                            className="text-end"
                                            style={{
                                                color: "#7b68ee",
                                                fontWeight: "bold",
                                            }}
                                        >
                                            {(120000).toLocaleString("vi-VN")}đ
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="invoice-decoration">
                                <img src="/invoice-decoration.gif" />
                            </div>
                        </div>
                        <ListGameCard listGame={listGame} navigate={navigate} />
                    </div>
                    <Footer />
                </div>
            )}
        </>
    );
}
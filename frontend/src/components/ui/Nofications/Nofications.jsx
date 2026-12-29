import { Icon } from "@iconify/react";
import { useState } from "react";
import { closeModal } from "../../../pages/GameDetail/ModalForm/ModalForm";

export default function Nofications({
    click,
    nofications,
    setNofications,
    setAnimationControlModal,
    shouldCloseModal,
    setRefreshForm,
}) {
    const [close, setClose] = useState(false);
    if (nofications.mess === "") return null;

    return (
        <>
            <div
                className={`dialog-nofications ${!close ? "fade-in" : "fade-out"}`}
                onAnimationStart={() => {
                    closeModal(
                        setAnimationControlModal,
                        shouldCloseModal,
                        {setRefreshForm: setRefreshForm}
                    );
                }}
                onAnimationEnd={(e) => {
                    if (e.animationName === "fadeOut") {
                        setNofications({
                            display: false,
                            mess: "",
                            messCart: "",
                        });
                        setClose(false);
                    }
                }}
            >
                <div className="wrapper-dialog">
                    <div className="dialog-content">
                        {!nofications.messCart ? (
                            <div className="d-flex align-items-center gap-2">
                                <div className="d-flex align-items-start">
                                    <Icon
                                        color="#05df72"
                                        icon="mdi:information-outline"
                                        width={"25px"}
                                    />
                                </div>
                                <p className="mb-0">{nofications.mess}</p>
                            </div>
                        ) : (
                            <div className="d-flex gap-2">
                                <div className="d-flex align-items-start">
                                    <Icon
                                        color="#05df72"
                                        icon="coolicons:shopping-cart-alt-duotone-round"
                                        width={"25px"}
                                    />
                                </div>
                                <div>
                                    <p className="mb-0">{nofications.mess}</p>
                                    <p
                                        style={{ fontSize: "14px" }}
                                        className="text-secondary mb-0"
                                    >
                                        {nofications.messCart} x1
                                    </p>
                                </div>
                            </div>
                        )}
                        <div>
                            <div
                                onClick={() => {
                                    setClose(true);
                                }}
                                className="close-dialog ms-4 d-flex justify-content-center"
                            >
                                <Icon
                                    icon="ant-design:close-outlined"
                                    className="cursor"
                                    width={"20px"}
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div key={click} className="progress-bar"></div>
            </div>
        </>
    );
}

import { Icon } from "@iconify/react";
import { useState } from "react";
import { useEffect } from "react";
import { loadForm, totalPrice, totalProduct } from "../GameDetail";
import {
    closeModal,
    managerOpenModal,
    requestEditForm,
    requestRemoveForm,
} from "./ModalForm";
import { useParams } from "react-router-dom";

function ModalTitle({ title, setAnimationControlModal }) {
    return (
        <>
            <Icon
                onClick={() => closeModal(setAnimationControlModal, true)}
                style={{
                    position: "absolute",
                    right: "20px",
                }}
                className="close-modal"
                width="24px"
                icon="coolicons:close-duotone-sharp"
            />
            <div className="form-title">
                <h4>{title}</h4>
            </div>
        </>
    );
}

export function ModalForm({
    formTitle,
    setModal,
    ModalType,
    user,
    game,
    server,
    uid,
    saveForm,
    openModal,
    setAnimationControlModal,
    listForm,
    shouldCloseModal,
    setServer,
    setUID,
    listServer,
    setNofication,
    setClickCount,
    setRefreshForm,
    setFormId,
    onCreateInvoice,
    cart,
}) {
    useEffect(() => {
        document.body.style.overflow = "hidden";

        return () => (document.body.style.overflow = "auto");
    }, []);
    const [dltForm, setDltForm] = useState({
        formId: "",
        formName: "",
    });
    const { slug } = useParams();

    const [loading, setLoading] = useState(false);
    const [editForm, setEditForm] = useState(null);

    // const [editForm, setEditForm] = useState({
    //     formName:
    // });

    return (
        <>
            <div className="backdrop-scroll">
                <div
                    onClick={() => closeModal(setAnimationControlModal, true)}
                    className="modal-overplay"
                ></div>
                <div key={openModal.open} className="modal-container">
                    <div
                        onAnimationEnd={(e) => {
                            if (e.animationName === "modal-close") {
                                setModal(() => ({
                                    open: false,
                                    type: null,
                                    title: "",
                                }));
                            }
                        }}
                        className={`form-save ${openModal.open !== 0 ? "modal-open" : ""} ${openModal.close ? "modal-close" : ""}`}
                    >
                        {/* Modal Title */}

                        <ModalTitle
                            title={formTitle}
                            setAnimationControlModal={setAnimationControlModal}
                        />

                        {/* Modal Body */}
                        <ModalType
                            user={user}
                            game={game}
                            server={server}
                            uid={uid}
                            saveForm={saveForm}
                            setAnimationControlModal={setAnimationControlModal}
                            setModal={setModal}
                            listForm={listForm}
                            shouldCloseModal={shouldCloseModal}
                            listServer={listServer}
                            setServer={setServer}
                            setUID={setUID}
                            setNofication={setNofication}
                            dltForm={dltForm}
                            setDltForm={setDltForm}
                            setClickCount={setClickCount}
                            loading={loading}
                            setLoading={setLoading}
                            setRefresh={setRefreshForm}
                            slug={slug}
                            editForm={editForm}
                            setEditForm={setEditForm}
                            setFormId={setFormId}
                            onCreateInvoice={onCreateInvoice}
                            cart={cart}
                        />
                    </div>
                </div>
            </div>
        </>
    );
}

// prettier-ignore
function ModalEdit({ 
    listServer, 
    editForm, 
    setAnimationControlModal, 
    loading, 
    setLoading, 
    setRefresh,
    slug,
    setNofication,
    setClickCount,
    shouldCloseModal,
    setServer, 
    setUID
}) 
{
    const [openListServer, setOpenListServer] = useState(false);
    const [selectServer, setSelectServer] = useState(listServer.find((item) => item.serverId === editForm.serverId).serverName);
    const [formName, setFormName] = useState(editForm.formName);
    const [uid, setUid] = useState(editForm.uid);

    return (
        <>
            <div className="mb-3">
                <p className="mb-1">Tên form</p>
                <div className="input-wrapper">
                    <input
                        className="form-control input-text"
                        type="text"
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                    />
                    <div className="input-icon">
                        <Icon
                            className="text-white"
                            icon="lucide:file-text"
                            width={"20px"}
                        />
                    </div>
                </div>
            </div>
            <div className="mb-3">
                <p className="mb-1">UID</p>
                <div className="input-wrapper">
                    <input
                        className="form-control input-text"
                        type="text"
                        value={uid}
                        onChange={(e) => setUid(e.target.value)}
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
            <div className="mb-5">
                <span>Server</span>
                <div
                    className="mt-2"
                    onClick={() => setOpenListServer((prev) => !prev)}
                >
                    <div className="input-wrapper">
                        <div 
                            style={{backgroundColor: "#27272a", border: "1px solid #3f3f46"}} 
                            className="select-server-container"
                        >
                            <div>
                                {!selectServer ? (
                                    <span>Chọn server</span>
                                ) : (
                                    <span>{selectServer}</span>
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
                        <div
                            style={{ zIndex: "1" }}
                            className={`
                                position-absolute w-100 
                                dropdown-server ${openListServer ? "open" : ""}`}
                        >
                            <div
                                className={`mt-2 text-white`}
                                style={{
                                    borderRadius: "5px",
                                    backgroundColor: "#27272a",
                                }}
                            >
                                <div>
                                    {listServer.map((server) =>
                                        <div key={server.serverId} className="select-server">
                                            <p
                                                onClick={() => setSelectServer(server.serverName)} 
                                                className="mb-0 cursor text-start p-1"
                                            >
                                                {server.serverName}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="d-flex w-100 gap-3 mt-3 justify-content-center align-items-center">
                <button
                    onClick={() => closeModal(setAnimationControlModal, true)}
                    className="btn fw-bold w-50 btn-dark
                        d-flex justify-content-center gap-2 align-items-center"
                >
                    <Icon width="14px" icon="carbon:close-filled" />
                    <span style={{fontSize: "14px"}}>HỦY</span>
                </button>
                <button
                    onClick={() => {
                        setLoading(true);
                        setServer("");
                        setUID("");
                        const serverId = listServer.find(item => item.serverName === selectServer).serverId;
                        requestEditForm(
                            slug, editForm.gameAccountId, formName, 
                            uid, serverId,
                            setLoading, shouldCloseModal, setNofication, setClickCount
                        )
                        setRefresh(prev => prev + 1);
                    }}
                    className={`btn fw-bold w-50 ${loading? "btn-secondary disabled" : "btn-primary"}
                        d-flex justify-content-center gap-2 align-items-center`}
                >
                        <span style={{fontSize: "14px"}}>CẬP NHẬT</span>
                        <Icon width="14px" icon={`${!loading? "coolicons:save-check-fill" : "eos-icons:loading"}`} />
                </button>
            </div>
        </>
    );
}

function ModalDelete({
    dltForm,
    setAnimationControlModal,
    loading,
    setLoading,
    setNofication,
    shouldCloseModal,
    setRefresh,
    slug,
    setServer,
    setUID,
    setClickCount,
}) {
    return (
        <>
            <div
                className="mb-4"
                style={{
                    fontSize: "14px",
                    padding: "15px",
                    backgroundColor: "#36363d",
                    borderRadius: "10px",
                }}
            >
                <div className="d-flex align-items-center gap-3 mb-2">
                    <div
                        style={{
                            backgroundColor: "rgba(239, 68, 68, 0.35)",
                            color: "#d15355",
                        }}
                        className="rounded-pill p-2"
                    >
                        <Icon width="28px" icon="biskit:warning" />
                    </div>
                    <p className="mb-0">
                        Bạn có chắc chắn muốn xóa form này không?
                    </p>
                </div>
                <p>{`Form ${dltForm.formName} sẽ bị xóa khỏi danh sách form đã lưu.`}</p>
                <p className="mb-0">
                    Sau khi xóa, bạn sẽ không thể khôi phục form này.
                </p>
            </div>
            <div className="d-flex w-100 gap-3 mt-3 justify-content-center align-items-center">
                <button
                    onClick={() => closeModal(setAnimationControlModal, true)}
                    className="btn fw-bold w-50 btn-dark
                        d-flex justify-content-center gap-2 align-items-center"
                >
                    <Icon width="14px" icon="carbon:close-filled" />
                    <span style={{ fontSize: "14px" }}>HỦY</span>
                </button>
                {/* prettier-ignore */}
                <button
                    onClick={() => {
                        setLoading(true);
                        requestRemoveForm(
                            slug, dltForm.formId, dltForm.formName, 
                            setLoading, setNofication,shouldCloseModal,
                            setClickCount
                        )
                        setRefresh(prev => prev + 1);
                        setUID("");
                        setServer("");
                    }}
                    className={`btn fw-bold w-50 ${loading? "btn-secondary disabled" : "btn-danger"}
                        d-flex justify-content-center gap-2 align-items-center`}
                >
                        <span style={{fontSize: "14px"}}>XÓA</span>
                        <Icon width="14px" icon={`${!loading? "at-icons:trash-can" : "eos-icons:loading"}`} />
                </button>
            </div>
        </>
    );
}

export function ModalSavedForm({
    setModal,
    listForm,
    listServer,
    setServer,
    setUID,
    setNofication,
    setAnimationControlModal,
    setDltForm,
    setClickCount,
    setEditForm,
    setFormId,
}) {
    const [chosenForm, setChosenForm] = useState(listForm[0] ?? {});

    const setSltForm = (currentForm, chosenForm, index) => {
        return (
            currentForm.gameAccountId === chosenForm.gameAccountId ||
            (Object.values(chosenForm).length === 0 && index === 0)
        );
    };

    return (
        <>
            <div className="saved-form-container">
                {listForm.map((item, index) => (
                    <div
                        key={index}
                        style={{
                            borderRadius: "10px",
                            backgroundColor: setSltForm(item, chosenForm, index)
                                ? "#191e32"
                                : "#27272a",
                            border: setSltForm(item, chosenForm, index)
                                ? "1px solid #1447e6"
                                : "1px solid #52525c",
                        }}
                        onClick={() => setChosenForm(item)}
                        className={`mb-2 p-3 d-flex justify-content-between`}
                    >
                        <p className="mb-0">{item.formName}</p>
                        <div className="d-flex align-items-center gap-2">
                            <Icon
                                onClick={() => {
                                    managerOpenModal(
                                        setModal,
                                        ModalEdit,
                                        "Chỉnh sửa thông tin",
                                        setAnimationControlModal,
                                    );
                                    setEditForm(item);
                                }}
                                className="open-edit-modal"
                                icon="fa6-solid:pen-to-square"
                            />
                            <Icon
                                onClick={() => {
                                    managerOpenModal(
                                        setModal,
                                        ModalDelete,
                                        "Xác nhận xóa form",
                                        setAnimationControlModal,
                                    );
                                    setDltForm(() => ({
                                        formId: item.gameAccountId,
                                        formName: item.formName,
                                    }));
                                }}
                                className="open-delete-modal"
                                icon="mdi:delete-empty"
                                width="20px"
                            />
                        </div>
                    </div>
                ))}
            </div>

            <div className="d-flex w-100 gap-3 mt-3 justify-content-center align-items-center">
                <button
                    onClick={() => closeModal(setAnimationControlModal, true)}
                    className="btn fw-bold w-50 btn-dark
                        d-flex justify-content-center gap-2 align-items-center"
                >
                    <Icon width="14px" icon="carbon:close-filled" />
                    <span style={{ fontSize: "14px" }}>ĐÓNG</span>
                </button>
                {/* prettier-ignore */}
                <button
                    onClick={() => {
                        loadForm(
                            chosenForm, listServer, setServer,
                            setUID, setNofication,
                            setClickCount
                        );
                        closeModal(setAnimationControlModal, true);
                        setFormId(chosenForm.gameAccountId)
                    }}
                    className="btn fw-bold w-50 btn-primary
                        d-flex justify-content-center gap-2 align-items-center"
                >
                    <span style={{fontSize: "14px"}}>TẢI FORM</span>
                    <Icon width="14px" icon="bi:download" />
                </button>
            </div>
        </>
    );
}

export function ModalSave({
    user,
    game,
    server,
    uid,
    saveForm,
    setAnimationControlModal,
    loading,
    setLoading,
    setRefresh,
    setServer,
    setUID,
}) {
    const formInformation = [
        { type: "Tên người dùng", value: user.userName },
        { type: "Tên Game", value: game.gameName },
        { type: "Server", value: server },
        { type: "UID", value: uid },
    ];

    const [formName, setFormName] = useState("");

    return (
        <>
            <div className="mb-3">
                <label className="mb-1">Tên form</label>
                <input
                    style={{ borderRadius: "10px" }}
                    onChange={(e) => setFormName(e.target.value)}
                    value={formName}
                    type="text"
                    className="form-control"
                    placeholder="VD: Wuwa, NTE..."
                />
            </div>
            <div
                style={{
                    backgroundColor: "#36363d",
                    padding: "12px",
                    borderRadius: "10px",
                }}
            >
                <p className="mb-2 text-info fw-bold">Thông tin tài khoản</p>
                <div style={{ fontSize: "12px" }}>
                    {formInformation.map((item, index) => (
                        <div
                            key={index}
                            className="d-flex justify-content-between mb-1"
                        >
                            <span>{item.type}:</span>
                            <span>{item.value}</span>
                        </div>
                    ))}
                </div>
            </div>
            {/* prettier-ignore */}
            <div className="d-flex w-100 gap-3 mt-3 justify-content-center align-items-center">
                <button 
                    onClick={() => closeModal(setAnimationControlModal, true)} 
                    className="btn fw-bold w-50 btn-dark
                        d-flex justify-content-center gap-2 align-items-center"
                >
                    <Icon width="12px" icon="carbon:close-filled" />
                    <span style={{fontSize: "12px"}}>HỦY</span>
                </button>
                <button 
                    onClick={() => {
                        setLoading(true);
                        saveForm(formName, setLoading);
                        setServer("");
                        setUID("");
                        setRefresh(prev => prev + 1)
                    }}
                    className={`btn fw-bold w-50 
                        d-flex justify-content-center gap-2 align-items-center
                        ${formName === "" || loading ? "btn-secondary disabled" : "btn-primary"}`
                    }
                >
                    <span style={{fontSize: "12px"}}>LƯU FORM</span>  
                    <Icon 
                        width="12px" 
                        icon={`${!loading? "akar-icons:circle-check-fill" : "eos-icons:loading"}`} 
                    />
                </button>
            </div>
        </>
    );
}

export function ModalCheckout({
    server,
    uid,
    cart,
    onCreateInvoice,
    setAnimationControlModal,
    loading,
    setLoading,
    setServer,
    setUID,
    shouldCloseModal,
}) {

    return (
        <div className="checkout-container">
            <div className="order-info">
                <p className="mb-2">Thông tin đơn hàng</p>
                <div className="account-info">
                    <div className="text-start">
                        <p className="mb-1">Server: </p>
                        <p className="mb-1">UID: </p>
                    </div>
                    <div className="text-end">
                        <p className="mb-1">{server}</p>
                        <p className="mb-1">{uid}</p>
                    </div>
                </div>
            </div>
            {/* prettier-ignore */}
            <div className="checkout-detail">
                <p className="mb-2">Chi tiết thanh toán</p>
                <div className="checkout-info">
                    {cart.map(c => <>
                        <div 
                            key={c.topUpId} 
                            style={{fontSize: "14px"}}
                            className="d-flex justify-content-between"
                        >
                            <p style={{flex: 1}} className="mb-1">{c.topUpName} x {c.quantity}</p>
                            <p className="mb-1">{(c.quantity * c.unitPrice).toLocaleString("vi-VN")} đ</p>
                        </div>
                    </>)}
                    <div className="cart-info">
                        <div style={{fontSize: "14px", color: 'gray'}} className="d-flex justify-content-between mb-1">
                            <span>Tạm tính ({totalProduct(cart)} sản phẩm): </span>
                            <span>{totalPrice(cart).toLocaleString("vi-VN")} đ</span>
                        </div>
                        <div style={{fontSize: "20px"}} className="d-flex justify-content-between">
                            <span className="mb-0">Tổng cộng: </span>
                            <span style={{color: "var(--button-text)"}} className="mb-0">{totalPrice(cart).toLocaleString("vi-VN")} đ</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="d-flex w-100 gap-3 mt-3 justify-content-center align-items-center">
                <button
                    onClick={() => closeModal(setAnimationControlModal, true)}
                    className="btn fw-bold w-50 btn-dark
                        d-flex justify-content-center gap-2 align-items-center"
                >
                    <Icon width="14px" icon="carbon:close-filled" />
                    <span style={{ fontSize: "14px" }}>HỦY</span>
                </button>
                <button
                    onClick={() => {
                        setLoading(true);
                        setServer("");
                        setUID("");
                        onCreateInvoice(setLoading, shouldCloseModal);
                    }}
                    className={`btn fw-bold w-50 
                        d-flex justify-content-center gap-2 align-items-center
                        ${loading ? "btn-secondary disabled" : "btn-primary"}`}
                >
                    <span style={{ fontSize: "14px" }}>THANH TOÁN</span>
                    <Icon
                        width="14px"
                        icon={`${!loading ? "boxicons:cart-alt-filled" : "eos-icons:loading"}`}
                    />
                </button>
            </div>
        </div>
    );
}

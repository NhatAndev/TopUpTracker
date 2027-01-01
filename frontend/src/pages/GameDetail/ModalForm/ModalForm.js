import API_URL from "../../../../config/api";
import { validFormGame } from "../GameDetail";

export const openSaveFormModal = (
    selectServer,
    uid,
    setClickCount,
    setNofication,
    setModal,
    ModalSave,
    setAnimationOpenModal,
) => {
    if(!validFormGame(selectServer, uid, setClickCount, setNofication)) 
        return;

    managerOpenModal(
        setModal,
        ModalSave,
        "Thông tin lưu form",
        setAnimationOpenModal,
    );
};

export const managerOpenModal = (
    setModal,
    ModalType,
    title,
    setAnimationOpenModal,
) => {
    setModal(() => ({
        open: true,
        type: ModalType,
        title: title,
    }));
    setAnimationOpenModal((prev) => ({
        open: prev.open + 1,
        close: false,
    }));
};

export const closeModal = (setAnimationControlModal, shouldCloseModal) => {
    if (!shouldCloseModal) return;
    setAnimationControlModal((prev) => ({
        ...prev,
        close: true,
    }));
};

export const requestRemoveForm = async (
    slug,
    formId,
    formName,
    setLoading,
    setNofication,
    shouldCloseModal,
    setClickCount,
) => {
    const respone = await fetch(`${API_URL}/${slug}/saved-form/${formId}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
    });

    const data = await respone.json();

    if (!data.status) {
        setLoading(false);
        setNofication(() => ({
            display: true,
            mess: `Xóa form ${formName} không thành công`,
        }));
        setClickCount((c) => c + 1);

        return;
    }

    setLoading(false);
    shouldCloseModal(true);
    setClickCount((c) => c + 1);
    setNofication(() => ({
        display: true,
        mess: `Xóa form ${formName} thành công`,
    }));
};

export const requestEditForm = async (
    slug,
    formId,
    formName,
    uid,
    server,
    setLoading,
    shouldCloseModal,
    setNofication,
    setClickCount,
) => {
    const response = await fetch(`${API_URL}/${slug}/saved-form/${formId}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
            formId: formId,
            formName: formName,
            uid: uid,
            server: server,
        }),
    });

    const data = await response.json();

    if (data.status) {
        setLoading(false);
        shouldCloseModal(true);
        setNofication(() => ({
            display: true,
            mess: data.mess,
        }));
        setClickCount((c) => c + 1);
    } else {
        setLoading(false);
        shouldCloseModal(false);
        setNofication(() => ({
            display: true,
            mess: data.mess,
        }));
        setClickCount((c) => c + 1);
    }
};

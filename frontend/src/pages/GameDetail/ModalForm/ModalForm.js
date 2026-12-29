/**
 *
 * @param {*} selectServer
 * @param {*} uid
 * @param {*} validateFormGame
 * @param {*} setModal
 * @param {*} ModalSave
 * @param {*} setAnimationOpenModal
 * @returns
 */

import API_URL from "../../../../config/api";
import { customSetTimeOut } from "../GameDetail";

export const openSaveFormModal = (
    selectServer,
    uid,
    validateFormGame,
    setModal,
    ModalSave,
    setAnimationOpenModal,
) => {
    if (selectServer === "" || uid === "") {
        validateFormGame({ isEmpty: true });
        return;
    }

    if (!/^\d+$/.test(Number(uid))) {
        validateFormGame({ errUID: true });
        return;
    }

    setModal(() => ({
        open: true,
        type: ModalSave,
        title: "Thông tin lưu form",
    }));
    setAnimationOpenModal((prev) => ({
        open: prev.open + 1,
        close: false,
    }));
};

export const managerOpenModalSavedForm = (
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
    notificationRef,
    setClickCount,
    shouldCloseModal,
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

        customSetTimeOut(notificationRef, setNofication, setClickCount, {
            resetClick: true,
        });
    }

    setLoading(false);
    shouldCloseModal(true);
    setNofication(() => ({
        display: true,
        mess: `Xóa form ${formName} thành công`,
    }));

    customSetTimeOut(notificationRef, setNofication, setClickCount, {
        resetClick: true,
    });
};

export const requestEditForm = async (
    slug,
    formId,
    formName,
    uid,
    server,
    notificationRef,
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
        setClickCount(c => c + 1);

        customSetTimeOut(notificationRef, setNofication, setClickCount, {
            resetClick: true,
        });
    }else 
    {
        setLoading(false);
        shouldCloseModal(false);
        setNofication(() => ({
            display: true,
            mess: data.mess,
        }));
        setClickCount(c => c + 1);

        customSetTimeOut(notificationRef, setNofication, setClickCount, {
            resetClick: true,
        });
    }
};
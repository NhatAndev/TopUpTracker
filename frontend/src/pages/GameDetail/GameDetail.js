import API_URL from "../../../config/api.js";
const NOFICATION_TIME = 3000;

export async function createForm(gameId, server, uid, formName) {
    const respone = await fetch(`${API_URL}/saved-form`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
            gameId: gameId,
            server: server,
            uid: uid,
            formName: formName,
        }),
    });

    return respone.json();
}

export function addToCart(prev, pack) {
    return Object.values(
        [...prev, pack].reduce((acc, item) => {
            const id = item.topUpId;

            if (!acc[id]) {
                acc[id] = {
                    ...item,
                    quantity: 0,
                };
            }

            acc[id].quantity += item.quantity ?? 1;

            return acc;
        }, {}),
    );
}

export const getDataGame = async (
    slug,
    setLoading,
    setGame,
    setPacks,
    setServers,
) => {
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
            setServers(data.server);
        }
    } finally {
        setLoading((prev) => prev - 1);
    }
};

/**
 *
 * @param {*} ref  truyền vào DOM hiện tại
 * @param {*} setNofication hiển thị ra hộp thoại thông báo và mess tương ứng
 * @param {*} setClickCount state lưu số lượng click hiện tại
 * @param {*} param3 có thể để trống, tham số này truyền vào resetClick để thiết lập lại số lần click
 */
export const customSetTimeOut = (
    ref,
    setNofication,
    setClickCount,
    { resetClick = false },
) => {
    clearTimeout(ref.current);
    ref.current = setTimeout(() => {
        setNofication(() => ({
            display: false,
            mess: "",
        }));

        if (resetClick) setClickCount(0);
        ref.current = null;
    }, NOFICATION_TIME);
};

export const validFormGameDetail = async (
    { isEmpty = false, errUID = false },
    setNofication,
    validFormRef,
    setClickCount,
    resetClick,
) => {
    if (isEmpty) {
        setNofication(() => ({
            display: true,
            mess: "Không được để trống các trường",
        }));
        customSetTimeOut(validFormRef, setNofication, setClickCount, {
            resetClick: resetClick,
        });

        return;
    }

    if (errUID) {
        setNofication(() => ({
            display: true,
            mess: "UID không hợp lệ",
        }));
        customSetTimeOut(validFormRef, setNofication, setClickCount, {
            resetClick: resetClick,
        });

        return;
    }
};

export const showNotificationCart = (
    setNofication,
    notificationRef,
    packName,
    setClickCount,
    resetClick,
) => {
    setNofication(() => ({
        display: true,
        mess: "Đã thêm vào giỏ hàng",
        messCart: packName,
    }));

    customSetTimeOut(notificationRef, setNofication, setClickCount, {
        resetClick: resetClick,
    });
};

/* prettier-ignore */
export function setCartQuantity(cart, c, isPlus) {
    return cart.map((item) =>
        item.topUpId === c.topUpId
            ? {
                ...item,
                quantity: isPlus ? item.quantity + 1 : item.quantity - 1,
            }
            : item,
    );
}

export const clearTimeOutRef = (ref) => {
    clearTimeout(ref.current);
    ref.current = null;
};

export const truncateWhenResizeWindow = (setCurrentScreen) => {
    const handleResize = () => setCurrentScreen(window.innerWidth);

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
};

export const saveForm = async (
    game,
    selectServer,
    uid,
    formName,
    notificationRef,
    setNofication,
    setClickCount,
    resetClick,
    shouldCloseModal,
    setLoading,
) => {
    const data = await createForm(game.gameId, selectServer, uid, formName);
    setLoading(true);
    if (!data.status) {
        shouldCloseModal(false);
        setNofication(() => ({
            display: true,
            mess: data.mess,
        }));
        setLoading(false);
        customSetTimeOut(notificationRef, setNofication, setClickCount, {
            resetClick: resetClick,
        });
        return;
    }

    setLoading(false);
    shouldCloseModal(true);

    setNofication(() => ({
        display: true,
        mess: data.mess,
    }));

    customSetTimeOut(notificationRef, setNofication, setClickCount, {
        resetClick: resetClick,
    });
};

export const getFormGameById = async (slug, setListForm) => {
    const respone = await fetch(`${API_URL}/${slug}/saved-form`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include"
    });

    const data = await respone.json();

    setListForm(data.data);
};

export const loadForm = (
    chosenForm,
    listServer,
    setServer,
    setUID,
    setNofication,
    notificationRef,
    setClickCount,
) => {
    const serverName = listServer.find(
        (item) => item.serverId === chosenForm.serverId,
    ).serverName;
    const uid = chosenForm.uid;

    setServer(serverName);

    setUID(uid);

    if (serverName && uid) {
        setNofication(() => ({
            display: true,
            mess: `Tải form ${chosenForm.formName} thành công`,
        }));
        setClickCount((c) => c + 1);

        customSetTimeOut(notificationRef, setNofication, setClickCount, {
            resetClick: true,
        });
    }
};

export const notificationCart = (
    packName,
    notificationRef,
    setClickCount,
    setNofication,
) => {
    clearTimeOutRef(notificationRef);
    setClickCount((c) => c + 1);
    showNotificationCart(
        setNofication,
        notificationRef,
        packName,
        setClickCount,
        true,
    );
};

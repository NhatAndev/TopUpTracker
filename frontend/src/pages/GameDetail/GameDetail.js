import API_URL from "../../../config/api.js";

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

export const validFormGame = (
    server,
    uid,
    setClickCount,
    setNofication,
) => {
    const checkError = [
        {
            error: server === "" || uid === "",
            mess: "Không được để trống các trường",
        },
        { error: !/^\d+$/.test(Number(uid)), mess: "UID không hợp lệ" }
    ];

    for (const item of checkError) {
        if (item.error) {
            setClickCount((c) => c + 1);
            setNofication(() => ({
                display: true,
                mess: item.mess,
            }));
            return false;
        }
    }

    return true;
};

export const showNotificationCart = (setNofication, packName) => {
    setNofication(() => ({
        display: true,
        mess: "Đã thêm vào giỏ hàng",
        messCart: packName,
    }));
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
    setNofication,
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
        return;
    }

    setLoading(false);
    shouldCloseModal(true);

    setNofication(() => ({
        display: true,
        mess: data.mess,
    }));
};

export const getFormGameById = async (slug, setListForm) => {
    const respone = await fetch(`${API_URL}/${slug}/saved-form`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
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
    }
};

export const notificationCart = (packName, setClickCount, setNofication) => {
    setClickCount((c) => c + 1);
    showNotificationCart(setNofication, packName);
};

export const requestcreateInvoice = async (
    formId,
    selectServer,
    uid,
    servers,
    cart,
    setCart,
    setClickPack,
    setNofication,
    setClickCount,
    setLoading,
    shouldCloseModal,
) => {
    const serverId = servers.find(
        (server) => server.serverName === selectServer,
    ).serverId;

    const response = await fetch(`${API_URL}/invoice-create`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(
            formId !== ""
                ? { formId: formId, serverId: serverId, uid: uid, cart: cart }
                : { serverId: serverId, uid: uid, cart: cart },
        ),
    });

    const data = await response.json();
    setLoading(false);
    if (!data.status) {
        setNofication(() => ({
            display: true,
            mess: `Không thể tạo hóa đơn`,
        }));
        setClickCount((c) => c + 1);

        return;
    }

    shouldCloseModal(true);

    setNofication(() => ({
        display: true,
        mess: `Tạo hóa đơn thành công`,
    }));
    setClickCount((c) => c + 1);
    setCart([]);
    setClickPack([]);
};

export const totalPrice = (cart) => {
    return cart.reduce((acc, item) => {
        return acc + item.quantity * item.unitPrice;
    }, 0);
};

export const totalProduct = (cart) => {
    return cart.reduce((acc, item) => {
        acc += item.quantity;
        return acc;
    }, 0);
};

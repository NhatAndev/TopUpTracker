import API_URL from "../../../config/api.js";
const NOFICATION_TIME = 3000;

export async function createForm(accountName, gameId, server, uid) {
    const respone = await fetch(`${API_URL}/saves-form`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
            accountName: accountName,
            gameId: gameId,
            server: server,
            uid: uid,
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
const customSetTimeOut = (
    ref,
    setNofication,
    setClickCount,
    { resetClick = false },
) => {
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
    selectServer,
    uid,
    user,
    game,
    setNofication,
    validFormRef,
    setClickCount,
    resetClick,
) => {
    if (selectServer === "" || uid === "") {
        setNofication(() => ({
            display: true,
            mess: "Không được để trống các trường",
        }));
        customSetTimeOut(validFormRef, setNofication, setClickCount, {
            resetClick: resetClick,
        });

        return;
    }
    const data = await createForm(
        user.accountName,
        game.gameId,
        selectServer,
        uid,
    );
    if (!data.status) {
        setNofication(() => ({
            display: true,
            mess: data.mess,
        }));
        customSetTimeOut(validFormRef, setNofication, setClickCount, {
            resetClick: resetClick,
        });
        return;
    }

    setNofication(() => ({
        display: true,
        mess: data.mess,
    }));

    customSetTimeOut(validFormRef, setNofication, setClickCount, {
        resetClick: resetClick,
    });
};

export const showNotificationCart = (
    setNofication,
    cartRef,
    packName,
    setClickCount,
    resetClick,
) => {
    setNofication(() => ({
        display: true,
        mess: "Đã thêm vào giỏ hàng",
        messCart: packName,
    }));

    customSetTimeOut(cartRef, setNofication, setClickCount, {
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

export const clearTimeOutRef = (notificationRef) => {
    notificationRef.forEach((item) => {
        clearTimeout(item.current);
    });
};

export const truncateWhenResizeWindow = (setCurrentScreen) => {
    const handleResize = () => setCurrentScreen(window.innerWidth);

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
};

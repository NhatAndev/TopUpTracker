import API_URL from "../../../../config/api.js";

export const handleNavigate = (navigate) => {
    return navigate;    
};

export const showUserInformation = async () => {
    const respone = await fetch(`${API_URL}/check-login`, {
        method: "GET",
        credentials: "include",
    });

    const data = await respone.json();
    return data;
};

export const handleLogOut = async (navigate) => {
    const respone = await fetch(`${API_URL}/logout`, {
        method: "POST",
        credentials: "include",
    });

    const data = await respone.json();

    if (data.status) {
        navigate;
    }
};
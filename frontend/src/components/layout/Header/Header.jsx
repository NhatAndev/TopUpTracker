import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";
import { handleLogOut, handleNavigate, showUserInformation } from "./Header.js";
import UserInformation from "./UserInformation.jsx";
import { useEffect, useState } from "react";

export default function Header() {
    const navigate = useNavigate();
    const [showUser, setShowUser] = useState(false);
    const [user, setUser] = useState(null);
    
    useEffect(() => {
        const handleShowUser = async () => {
            const data = await showUserInformation(setShowUser);
            setUser(data.user);
        };
        handleShowUser();
    }, []);

    return (
        <div className="header-page">
            <div className="container mx-auto">
                <div className="header-content">
                    <img
                        src="/logo_web.gif"
                        className="cursor"
                        alt="logo trang web"
                        width="123px"
                        height="70px"
                        onClick={() => handleNavigate(navigate("/home"))}
                    />
                    <div className="d-flex justify-content-end">
                        <div className="user-profile mb-0 cursor">
                            <Icon
                                icon="andrsrxn:user-circle"
                                width={"30px"}
                                onClick={() => {
                                    setShowUser((prev) => !prev);
                                }}
                            ></Icon>
                            <div className="text-white">
                                {showUser && (
                                    <UserInformation
                                        handleLogOut={handleLogOut}
                                        navigate={navigate}
                                        user={user}
                                        setShowUser={setShowUser}
                                    />
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

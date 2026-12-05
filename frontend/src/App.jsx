import { useState } from "react";
import GameDetail from "./pages/home/GameDetail/GameDetail.jsx";
import ProtectedRoute from "./components/layout/ProtectedRoute/ProtectedRoute.jsx";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import HomePage from "./pages/home/HomePage/HomePage.jsx";
import ResetPassword from "./pages/auth/ResetPassword";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import NotFoundPage from "./pages/NotFound.jsx";

function App() {
    const [loading, setLoading] = useState(0);
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="auth/login" />} />
                <Route path="/auth/login" element={<Login />}></Route>
                <Route path="/auth/register" element={<Register />} />
                <Route
                    path="/auth/reset-password"
                    element={<ResetPassword />}
                />
                <Route
                    path="/home"
                    element={
                        <ProtectedRoute>
                            <HomePage
                                loading={loading}
                                setLoading={setLoading}
                            />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/games/:slug"
                    element={
                        <ProtectedRoute>
                            <GameDetail
                                loading={loading}
                                setLoading={setLoading}
                            />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="*"
                    element={
                        <NotFoundPage
                            loading={loading}
                            setLoading={setLoading}
                        ></NotFoundPage>
                    }
                ></Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;

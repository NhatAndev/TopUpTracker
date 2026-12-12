import { useState, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./components/layout/ProtectedRoute/ProtectedRoute.jsx";
import Loading from "./components/ui/Loading/Loading.jsx";
const GameDetail = lazy(() => import("./pages/GameDetail/GameDetail.jsx"));
const Login = lazy(() => import("./pages/auth/Login"));
const Register = lazy(() => import("./pages/auth/Register"));
const HomePage = lazy(() => import("./pages/home/HomePage/HomePage.jsx"));
const ResetPassword = lazy(() => import("./pages/auth/ResetPassword"));
const NotFoundPage = lazy(() => import("./pages/NotFound.jsx"));
const AdminDashboard = lazy(
    () => import("./pages/AdminDashboard/AdminDashboard.jsx"),
);

function App() {
    const [loading, setLoading] = useState(0);

    return (
        <BrowserRouter>
            <Suspense fallback={<Loading />}>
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
                            <ProtectedRoute
                                loading={loading}
                                setLoading={setLoading}
                                Component={HomePage}
                            />
                        }
                    />
                    <Route
                        path="/games/:slug"
                        element={
                            <ProtectedRoute
                                loading={loading}
                                setLoading={setLoading}
                                Component={GameDetail}
                            />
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
                    <Route
                        path="/admin"
                        element={
                            <ProtectedRoute
                                loading={loading}
                                setLoading={setLoading}
                                Component={AdminDashboard}
                            />
                        }
                    ></Route>
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
}

export default App;

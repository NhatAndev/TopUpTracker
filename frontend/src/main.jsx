import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./lib/bootstrap/css/bootstrap.css";
import "./lib/bootstrap/js/bootstrap.bundle.js";
import "./style/index.css";
import "./components/layout/Header/Header.css";
import "./style/keyframe.css";
import "./components/layout/Footer/Footer.css";
import "./components/ui/Loading/Loading.css";
import './pages/GameDetail/GameDetail.css';
import './pages/home/HomePage/HomePage.css';
import './components/ui/Nofications/Nofications.css';
import './pages/GameDetail/ModalForm/ModalForm.css';

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <App />
    </StrictMode>,
);

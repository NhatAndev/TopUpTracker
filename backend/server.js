import express from "express";
import cors from "cors";
import { login, checkLogin } from "./controller/authen/login.js";
import register from "./controller/authen/register.js";
import session from "express-session";
import dotenv from "dotenv";
import { logout } from "./controller/authen/logout.js";
import { resetPass } from "./controller/authen/resetPass.js";
import {
    getDataGameBySlug,
    getAllGame,
} from "./controller/game/gameController.js";
import {
    createGameForm,
    editForm,
    getListFormGame,
    removeForm,
} from "./controller/game/formController.js";
import { createInvoice } from "./controller/game/invoiceController.js";

dotenv.config();
const app = express();
app.set("trust proxy", 1);
app.use(
    cors({
        origin: [
            "https://epinions-tile-alone-rider.trycloudflare.com",
            "http://192.168.1.67:5173",
            "http://localhost:5173",
            "http://localhost:4173",
            "http://10.10.0.40:5173",
        ],
        credentials: true,
    }),
);

app.use(
    session({
        secret: process.env.SESSION_KEY,
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            // secure: true,
            // sameSite: 'none'
            // maxAge: 1000 * 60 * 60
        },
    }),
);
app.get("/", (req, res) => {
    res.send("TopUpTracker Backend is running!");
});
app.use(express.json());
app.post("/auth/login", login);
app.post("/auth/register", register);
app.get("/check-login", checkLogin);
app.get("/list-game", getAllGame);
app.post("/logout", logout);
app.post("/auth/reset-pass", resetPass);
app.post("/saved-form", createGameForm);
app.get("/:slug/saved-form", getListFormGame);
app.delete("/:slug/saved-form/:formId", removeForm);
app.patch("/:slug/saved-form/:formId", editForm);
app.get("/games/:slug", getDataGameBySlug);
app.post("/invoice-create", createInvoice);





const PORT = 3000;

app.listen(PORT, "0.0.0.0");

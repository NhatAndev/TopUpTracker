import express from 'express'
import cors from 'cors'
import { login, checkLogin } from './authen/login.js'
import register from './authen/register.js'
import session from 'express-session'
import dotenv from 'dotenv'
import { logout } from './authen/logout.js'
import { findBySlug, getAllGame } from './dao/game.js'

// import sql from 'sql'
dotenv.config()
const app = express()

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))

app.use(session({
    secret: process.env.SESSION_KEY,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        // maxAge: 1000 * 60 * 60
    }
}))

app.use(express.json())/
app.post('/auth/login', login)
app.post('/auth/register', register)
app.get('/check-login', checkLogin)
app.get('/list-game', getAllGame)
app.post('/logout', logout)

app.get('/games/:slug', findBySlug)
app.listen(3000, () => {})
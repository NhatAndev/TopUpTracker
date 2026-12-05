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
app.set('trust proxy', 1)
app.use(cors({
    origin: 'https://frontend-liard-phi-ye3527aji3.vercel.app/',
    credentials: true
}))

app.use(session({
    secret: process.env.SESSION_KEY,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: true,
        sameSite: 'none'
        // maxAge: 1000 * 60 * 60
    }
}))
app.get('/', (req, res) => {
    res.send('TopUpTracker Backend is running!')
})
app.use(express.json())
app.post('/auth/login', login)
app.post('/auth/register', register)
app.get('/check-login', checkLogin)
app.get('/list-game', getAllGame)
app.post('/logout', logout)

app.get('/games/:slug', findBySlug)
const PORT = process.env.PORT || 3000

app.listen(10000, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`)
})
import pg from 'pg'
import dotenv from 'dotenv'

dotenv.config()

const connection = new pg.Pool({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_DATABASE,
    ssl: false,
    options: '-c timezone=Asia/Ho_Chi_Minh'
})

export default connection;
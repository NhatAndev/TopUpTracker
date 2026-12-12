import bcrypt from "bcrypt";
import connection from "../config/database.js";

export async function updateNewPass(newPass, userId) {
    const query =
        'update "Account" set "password" = $1 where "userId" = $2';

    try {
        let newHashPass = await bcrypt.hash(newPass, 12);
        await connection.query(
            query,
            [newHashPass, userId]
        )
    } catch (error) {
        throw error;
    }
}

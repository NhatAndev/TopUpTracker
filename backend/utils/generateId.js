import connection from "../config/database.js";

export async function generateId(pre) {
    const query = `update "IDCounter" 
        set "currentValue" = "currentValue" + 1 
        where "prefix" = $1 returning "prefix", "currentValue"`;
    try {
        const result = await connection.query(
            query,
            [pre]
        )

        const { prefix, currentValue } = result.rows[0];
        return prefix + String(currentValue).padStart(3, "0");
    } catch (error) {
        throw error;
        
    }
}

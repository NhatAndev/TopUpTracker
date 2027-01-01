import connection from "../config/database.js";

export const insertInvoice = async (userId, formId, serverId, uid, cart) => {
    const query = `
        INSERT INTO "Invoice" ("userId", "gameAccountId", "serverId", "uid") 
        VALUES ($1, $2, $3, $4) returning *
    `;
    if(cart.length === 0) return false;
    const client = await connection.connect();

    try {
        await client.query("begin");
        const result = await client.query(query, [
            userId,
            formId || null,
            serverId,
            uid,
        ]);

        const invoiceId = result.rows[0].invoiceId;

        for (const c of cart) {
            await client.query(
                `insert into "InvoiceDetail" ("invoiceId", "topUpId", "quantity", "unitPrice") 
                    VALUES ($1, $2, $3, $4)`,
                [invoiceId, c.topUpId, c.quantity, c.unitPrice],
            );
        }

        await client.query("commit");

        return result.rowCount > 0;
    } catch (error) {
        await client.query("rollback");
        throw error;
    } finally {
        client.release();
    }
};

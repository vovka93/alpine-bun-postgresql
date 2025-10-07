import { SQL } from "bun";

const pg = new SQL("postgres://postgres:postgres@db:5432/postgres");

Bun.serve({
    port: 3000,
    async fetch() {
        const query = await pg`SELECT 1 AS number`
        return Response.json(query[0]);
    }
})
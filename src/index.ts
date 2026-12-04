import { SQL } from "bun";
const db = new SQL({
  adapter: "mysql",
  hostname: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  allowPublicKeyRetrieval: true,
});
Bun.serve({
  port: 3000,
  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === "/")
      return new Response(Bun.file("src/index.html"), {
        headers: { "Content-Type": "text/html; charset=utf-8" },
      });
    if (url.pathname === "/products" && req.method === "GET") {
      try {
        const products =
          await db`SELECT id, name, price FROM products ORDER BY id`;
        return Response.json(products);
      } catch (err) {
        return Response.json({ error: String(err) }, { status: 500 });
      }
    }
    if (url.pathname === "/products" && req.method === "POST") {
      const body = await req.json();
      await db`INSERT INTO products (name, price) VALUES (${body.name}, ${Number(body.price)})`;
      return Response.json({ ok: true }, { status: 201 });
    }
    if (url.pathname.startsWith("/products/") && req.method === "DELETE") {
      const id = Number(url.pathname.split("/")[2]);
      await db`DELETE FROM products WHERE id = ${id}`;
      return Response.json({ ok: true });
    }
    return new Response("Not Found", { status: 404 });
  },
});

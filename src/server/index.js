import { Hono } from "hono";

const app = new Hono();

app.get("/api/health", (c) => c.json({ status: "ok", message: "Hono berjalan" }));

// GET: membaca semua tugas dari D1
app.get("/api/tasks", async (c) => {
  const result = await c.env.DB.prepare(
    "SELECT id, title, done FROM tasks ORDER BY created_at DESC"
  ).all();
  return c.json({ tasks: result.results || [] });
});

// POST: menyimpan tugas baru ke D1
app.post("/api/tasks", async (c) => {
  const body = await c.req.json().catch(() => null);
  if (!body || typeof body.title !== "string" || !body.title.trim()) {
    return c.json({ error: "Judul tugas wajib diisi." }, 400);
  }
  await c.env.DB.prepare(
    "INSERT INTO tasks (id, title, done, created_at) VALUES (?, ?, 0, ?)"
  ).bind(crypto.randomUUID(), body.title.trim(), new Date().toISOString()).run();
  return c.json({ message: "Tugas ditambahkan." }, 201);
});

// PATCH: mengubah status tugas
app.patch("/api/tasks/:id", async (c) => {
  const body = await c.req.json().catch(() => null);
  if (!body || typeof body.done !== "boolean") return c.json({ error: "Status tidak valid." }, 400);
  const result = await c.env.DB.prepare(
    "UPDATE tasks SET done = ? WHERE id = ?"
  ).bind(body.done ? 1 : 0, c.req.param("id")).run();
  if (result.meta.changes === 0) return c.json({ error: "Tugas tidak ditemukan." }, 404);
  return c.json({ message: "Status diperbarui." });
});

// DELETE: menghapus tugas
app.delete("/api/tasks/:id", async (c) => {
  const result = await c.env.DB.prepare(
    "DELETE FROM tasks WHERE id = ?"
  ).bind(c.req.param("id")).run();
  if (result.meta.changes === 0) return c.json({ error: "Tugas tidak ditemukan." }, 404);
  return c.json({ message: "Tugas dihapus." });
});

app.notFound((c) => c.json({ error: "Endpoint tidak ditemukan." }, 404));

export default {
  fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/")) return app.fetch(request, env, ctx);
    return env.ASSETS.fetch(request);
  }
};
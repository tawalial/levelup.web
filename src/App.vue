<script setup>
import { onMounted, ref } from "vue";
const tasks = ref([]);
const title = ref("");
const message = ref("");
const busy = ref(false);

async function api(path, options = {}) {
  const response = await fetch("/api" + path, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers }
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Permintaan gagal.");
  return data;
}
async function loadTasks() {
  try { tasks.value = (await api("/tasks")).tasks; message.value = ""; }
  catch (e) { message.value = e.message; }
}
async function addTask() {
  if (!title.value.trim()) return;
  busy.value = true;
  try {
    await api("/tasks", { method: "POST", body: JSON.stringify({ title: title.value }) });
    title.value = "";
    await loadTasks();
  } catch (e) { message.value = e.message; }
  finally { busy.value = false; }
}
async function toggleTask(task) {
  try {
    await api("/tasks/" + task.id, { method: "PATCH", body: JSON.stringify({ done: !task.done }) });
    await loadTasks();
  } catch (e) { message.value = e.message; }
}
async function deleteTask(id) {
  try { await api("/tasks/" + id, { method: "DELETE" }); await loadTasks(); }
  catch (e) { message.value = e.message; }
}
onMounted(loadTasks);
</script>

<template>
  <main class="wrap">
    <header><a class="logo">Level<span>Up</span></a><small>PERSONAL TASK TRACKER</small></header>
    <section class="intro"><p class="eyebrow">PROGRES HARIAN</p><h1>Mulai dari satu langkah kecil.</h1><p>Catat kegiatanmu, selesaikan satu per satu, dan lihat progresmu.</p></section>
    <section class="stats">
      <article><small>Total tugas</small><strong>{{ tasks.length }}</strong></article>
      <article><small>Selesai</small><strong>{{ tasks.filter(t => t.done).length }}</strong></article>
      <article><small>Belum selesai</small><strong>{{ tasks.filter(t => !t.done).length }}</strong></article>
    </section>
    <section class="panel">
      <div class="panel-title"><div><p class="eyebrow">DAFTAR AKTIVITAS</p><h2>Tugasku</h2></div><small>{{ tasks.length }} item</small></div>
      <form @submit.prevent="addTask"><input v-model="title" maxlength="100" placeholder="Contoh: Belajar dasar Hono..." /><button :disabled="busy || !title.trim()">{{ busy ? "Menyimpan..." : "+ Tambah" }}</button></form>
      <p v-if="message" class="error">{{ message }}</p>
      <div v-if="tasks.length === 0" class="empty"><b>Belum ada tugas</b><p>Tambahkan kegiatan pertamamu di atas.</p></div>
      <div v-for="task in tasks" :key="task.id" class="task">
        <button class="check" :class="{done:task.done}" @click="toggleTask(task)">{{ task.done ? "✓" : "" }}</button>
        <span :class="{strike:task.done}">{{ task.title }}</span>
        <button class="remove" @click="deleteTask(task.id)">Hapus</button>
      </div>
    </section>
    <footer>Latihan Vue 3 · Hono · REST API · Cloudflare D1</footer>
  </main>
</template>
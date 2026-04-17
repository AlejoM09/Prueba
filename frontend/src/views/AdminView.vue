<template>
  <main class="admin">
    <div class="header">
      <h1>Panel de Administración</h1>
      <button class="new-btn" @click="openNew">+ Nuevo Juego</button>
    </div>

    <p v-if="error" class="error">{{ error }}</p>

    <div v-if="loading" class="loading">Cargando...</div>

    <table v-else class="table">
      <thead>
        <tr>
          <th>Imagen</th>
          <th>Título</th>
          <th>Categoría</th>
          <th>Plataforma</th>
          <th>Precio</th>
          <th>Stock</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="game in games" :key="game.id">
          <td>
            <img v-if="game.image_url" :src="game.image_url" :alt="game.title" class="thumb" />
            <div v-else class="no-thumb"></div>
          </td>
          <td class="bold">{{ game.title }}</td>
          <td>{{ game.category || "—" }}</td>
          <td>{{ game.platform }}</td>
          <td>{{ cop(game.price) }}</td>
          <td>{{ game.stock }}</td>
          <td class="actions">
            <button class="edit-btn" @click="openEdit(game)">Editar</button>
            <button class="del-btn" @click="confirmDelete(game)">Eliminar</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Form modal -->
    <Teleport to="body">
      <div v-if="formOpen" class="backdrop" @click.self="formOpen = false">
        <div class="form-modal">
          <h2>{{ editing ? "Editar Juego" : "Nuevo Juego" }}</h2>
          <p v-if="formError" class="error">{{ formError }}</p>

          <div class="form-grid">
            <label>Título *<input v-model="form.title" /></label>
            <label>Plataforma *<input v-model="form.platform" placeholder="PC / PS5 / Xbox" /></label>
            <label>Categoría<input v-model="form.category" /></label>
            <label>Precio (COP) *<input v-model.number="form.price" type="number" /></label>
            <label>Precio original<input v-model.number="form.original_price" type="number" /></label>
            <label>Rating (0-10)<input v-model.number="form.rating" type="number" step=".1" /></label>
            <label>Stock *<input v-model.number="form.stock" type="number" /></label>
            <label>Año<input v-model.number="form.release_year" type="number" /></label>
            <label class="full">URL Imagen<input v-model="form.image_url" /></label>
            <label class="full">Descripción
              <textarea v-model="form.description" rows="3"></textarea>
            </label>
            <label class="check">
              <input type="checkbox" v-model="form.is_featured" /> Destacado
            </label>
          </div>

          <div class="form-actions">
            <button class="cancel-btn" @click="formOpen = false">Cancelar</button>
            <button class="save-btn" @click="save">{{ editing ? "Guardar cambios" : "Crear juego" }}</button>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- Delete confirm -->
    <Teleport to="body">
      <div v-if="deleteTarget" class="backdrop" @click.self="deleteTarget = null">
        <div class="confirm-modal">
          <h3>¿Eliminar juego?</h3>
          <p>Esta acción no se puede deshacer: <strong>{{ deleteTarget.title }}</strong></p>
          <div class="confirm-actions">
            <button class="cancel-btn" @click="deleteTarget = null">Cancelar</button>
            <button class="del-btn" @click="doDelete">Eliminar</button>
          </div>
        </div>
      </div>
    </Teleport>
  </main>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useGames } from "../infrastructure/composables/useGames.js";

const { games, error, loading, fetchAll, create, update, remove } = useGames();

const formOpen    = ref(false);
const editing     = ref(null);
const formError   = ref(null);
const deleteTarget = ref(null);

const emptyForm = () => ({
  title: "", platform: "", category: "", description: "",
  price: 0, original_price: null, rating: 8.0, stock: 10,
  release_year: new Date().getFullYear(), image_url: "", is_featured: false,
});
const form = ref(emptyForm());

onMounted(fetchAll);

function openNew() {
  editing.value = null;
  form.value = emptyForm();
  formError.value = null;
  formOpen.value = true;
}
function openEdit(game) {
  editing.value = game;
  form.value = { ...game, is_featured: !!game.is_featured };
  formError.value = null;
  formOpen.value = true;
}
async function save() {
  formError.value = null;
  try {
    if (editing.value) {
      await update(editing.value.id, form.value);
    } else {
      await create(form.value);
    }
    formOpen.value = false;
  } catch (e) {
    formError.value = e.message;
  }
}
function confirmDelete(game) { deleteTarget.value = game; }
async function doDelete() {
  await remove(deleteTarget.value.id);
  deleteTarget.value = null;
}

function cop(val) {
  return new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", minimumFractionDigits: 0 }).format(val);
}
</script>

<style scoped>
.admin { padding: 2rem; }
.header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem; }
.header h1 { font-size: 1.5rem; font-weight: 800; }
.new-btn {
  background: var(--accent); color: var(--bg); border: none;
  font-weight: 700; padding: .5rem 1.2rem; border-radius: 4px;
  transition: background .2s;
}
.new-btn:hover { background: #33ecff; }
.error { color: var(--accent2); margin-bottom: 1rem; font-size: .9rem; }
.loading { color: var(--muted); }

.table { width: 100%; border-collapse: collapse; font-size: .9rem; }
.table th {
  text-align: left; padding: .65rem 1rem;
  border-bottom: 1px solid var(--border);
  color: var(--muted); font-size: .75rem;
  text-transform: uppercase; letter-spacing: .06em;
}
.table td { padding: .65rem 1rem; border-bottom: 1px solid var(--border); vertical-align: middle; }
.table tr:hover td { background: var(--card); }
.thumb { width: 60px; aspect-ratio: 16/9; object-fit: cover; border-radius: 3px; }
.no-thumb { width: 60px; height: 34px; background: var(--bg3); border-radius: 3px; }
.bold { font-weight: 600; }
.actions { display: flex; gap: .4rem; }
.edit-btn {
  background: rgba(0,229,255,.1); color: var(--accent);
  border: 1px solid var(--accent); padding: .3rem .7rem;
  border-radius: 3px; font-size: .8rem; transition: background .15s;
}
.edit-btn:hover { background: rgba(0,229,255,.2); }
.del-btn {
  background: rgba(255,61,113,.1); color: var(--accent2);
  border: 1px solid var(--accent2); padding: .3rem .7rem;
  border-radius: 3px; font-size: .8rem; transition: background .15s;
}
.del-btn:hover { background: rgba(255,61,113,.2); }

/* Form modal */
.backdrop {
  position: fixed; inset: 0; z-index: 200;
  background: rgba(0,0,0,.8); backdrop-filter: blur(4px);
  display: flex; align-items: center; justify-content: center; padding: 1rem;
}
.form-modal {
  background: var(--card); border: 1px solid var(--border);
  border-radius: 8px; padding: 1.5rem;
  width: 100%; max-width: 640px; max-height: 90vh; overflow-y: auto;
}
.form-modal h2 { font-size: 1.2rem; font-weight: 800; margin-bottom: 1rem; }
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: .75rem; }
.form-grid label { display: flex; flex-direction: column; gap: .3rem; font-size: .82rem; color: var(--muted); }
.form-grid input, .form-grid textarea { width: 100%; }
.form-grid textarea { resize: vertical; }
.full { grid-column: 1 / -1; }
.check { flex-direction: row !important; align-items: center; gap: .5rem; color: var(--text) !important; }
.form-actions { display: flex; justify-content: flex-end; gap: .5rem; margin-top: 1rem; }
.cancel-btn {
  background: var(--bg3); color: var(--muted);
  border: 1px solid var(--border); padding: .5rem 1rem; border-radius: 4px;
  transition: border-color .15s;
}
.cancel-btn:hover { border-color: var(--muted); }
.save-btn {
  background: var(--accent); color: var(--bg); border: none;
  font-weight: 700; padding: .5rem 1.2rem; border-radius: 4px;
  transition: background .2s;
}
.save-btn:hover { background: #33ecff; }

/* Confirm modal */
.confirm-modal {
  background: var(--card); border: 1px solid var(--border);
  border-radius: 8px; padding: 1.5rem; width: 100%; max-width: 400px;
}
.confirm-modal h3 { font-size: 1.1rem; font-weight: 800; margin-bottom: .5rem; }
.confirm-modal p { color: var(--muted); font-size: .9rem; margin-bottom: 1rem; }
.confirm-actions { display: flex; justify-content: flex-end; gap: .5rem; }
</style>

<template>
  <Teleport to="body">
    <div v-if="game" class="backdrop" @click.self="$emit('close')">
      <div class="modal">
        <button class="close" @click="$emit('close')">✕</button>
        <img v-if="game.image_url" :src="game.image_url" :alt="game.title" class="cover" />
        <div v-else class="cover-placeholder">
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#1e2d40" stroke-width="1.2">
            <rect x="2" y="3" width="20" height="14" rx="2"/>
          </svg>
        </div>
        <div class="body">
          <div class="tags">
            <span class="tag">{{ game.category || "General" }}</span>
            <span class="tag">{{ game.platform }}</span>
            <span class="tag">{{ game.release_year }}</span>
            <span class="tag gold">{{ stars(game.rating) }} {{ game.rating }}</span>
            <span class="tag green">{{ game.stock }} en stock</span>
          </div>
          <h2 class="title">{{ game.title }}</h2>
          <p class="desc">{{ game.description || "Sin descripción." }}</p>
          <div class="bottom">
            <div class="price-block">
              <span class="price">{{ cop(game.price) }}<span v-if="discount" class="disc"> {{ discount }}</span></span>
              <span v-if="game.original_price" class="original">{{ cop(game.original_price) }}</span>
            </div>
            <button class="add-btn" @click="$emit('add', game)">AÑADIR AL CARRITO</button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { computed } from "vue";
const props = defineProps({ game: Object });
defineEmits(["close", "add"]);

function cop(val) {
  return new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", minimumFractionDigits: 0 }).format(val);
}
function stars(r) {
  const f = Math.floor(r / 2);
  return "★".repeat(f) + "☆".repeat(5 - f);
}
const discount = computed(() => {
  if (!props.game?.original_price || props.game.original_price <= props.game.price) return null;
  return `-${Math.round((1 - props.game.price / props.game.original_price) * 100)}%`;
});
</script>

<style scoped>
.backdrop {
  position: fixed; inset: 0; z-index: 200;
  background: rgba(0,0,0,.8); backdrop-filter: blur(4px);
  display: flex; align-items: center; justify-content: center; padding: 1rem;
}
.modal {
  background: var(--card); border: 1px solid var(--border);
  border-radius: 8px; max-width: 640px; width: 100%;
  max-height: 90vh; overflow-y: auto; position: relative;
}
.close {
  position: absolute; top: .75rem; right: .75rem; z-index: 10;
  background: var(--bg2); border: 1px solid var(--border);
  color: var(--muted); width: 30px; height: 30px;
  border-radius: 4px; font-size: 1rem;
  display: flex; align-items: center; justify-content: center;
  transition: border-color .15s, color .15s;
}
.close:hover { border-color: var(--accent2); color: var(--accent2); }
.cover { width: 100%; aspect-ratio: 16/9; object-fit: cover; }
.cover-placeholder {
  width: 100%; aspect-ratio: 16/9; background: var(--bg3);
  display: flex; align-items: center; justify-content: center;
}
.body { padding: 1.5rem; }
.tags { display: flex; flex-wrap: wrap; gap: .4rem; margin-bottom: .75rem; }
.tag {
  font-size: .7rem; letter-spacing: .06em;
  border: 1px solid var(--border); color: var(--muted);
  padding: .2rem .6rem; border-radius: 3px;
}
.gold { color: var(--gold); }
.green { color: var(--green); }
.title { font-size: 1.8rem; font-weight: 800; margin-bottom: .5rem; }
.desc { color: var(--muted); line-height: 1.7; font-size: .95rem; margin-bottom: 1.5rem; }
.bottom { display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; }
.price-block { display: flex; flex-direction: column; }
.price { font-weight: 700; color: var(--accent); font-size: 1.5rem; }
.disc { font-size: .8rem; color: var(--green); }
.original { font-size: .8rem; color: var(--muted); text-decoration: line-through; }
.add-btn {
  flex: 1; background: var(--accent); color: var(--bg);
  border: none; font-weight: 800; font-size: 1rem;
  padding: .7rem 1.5rem; border-radius: 4px;
  transition: background .2s;
}
.add-btn:hover { background: #33ecff; }
</style>

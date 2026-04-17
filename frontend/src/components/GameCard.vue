<template>
  <div class="card" @click="$emit('select', game)">
    <div class="thumb">
      <img v-if="game.image_url" :src="game.image_url" :alt="game.title" loading="lazy" @error="imgError" />
      <div v-else class="no-img">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#1e2d40" stroke-width="1.2">
          <rect x="2" y="3" width="20" height="14" rx="2"/>
          <circle cx="8" cy="10" r="1.5" fill="#1e2d40" stroke="none"/>
          <circle cx="16" cy="10" r="1.5" fill="#1e2d40" stroke="none"/>
        </svg>
      </div>
      <span class="platform">{{ game.platform.split("/")[0].trim() }}</span>
      <span v-if="game.is_featured" class="featured">★ TOP</span>
    </div>

    <div class="body">
      <div class="category">{{ game.category || "General" }}</div>
      <div class="title">{{ game.title }}</div>
      <div class="rating">{{ stars(game.rating) }} {{ game.rating }}</div>
    </div>

    <div class="footer">
      <div class="price-block">
        <span class="price">
          {{ cop(game.price) }}
          <span v-if="discount" class="disc">{{ discount }}</span>
        </span>
        <span v-if="game.original_price" class="original">{{ cop(game.original_price) }}</span>
      </div>
      <button class="add-btn" @click.stop="$emit('add', game)">+ ADD</button>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({ game: Object });
defineEmits(["select", "add"]);

function cop(val) {
  return new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", minimumFractionDigits: 0 }).format(val);
}
function stars(r) {
  const f = Math.floor(r / 2);
  return "★".repeat(f) + "☆".repeat(5 - f);
}
function imgError(e) { e.target.parentElement.innerHTML = '<div class="no-img"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#1e2d40" stroke-width="1.2"><rect x="2" y="3" width="20" height="14" rx="2"/></svg></div>'; }

const discount = computed(() => {
  if (!props.game.original_price || props.game.original_price <= props.game.price) return null;
  return `-${Math.round((1 - props.game.price / props.game.original_price) * 100)}%`;
});
</script>

<style scoped>
.card {
  background: var(--card); cursor: pointer;
  display: flex; flex-direction: column;
  transition: background .2s;
  border: 1px solid var(--border);
  border-radius: 6px; overflow: hidden;
}
.card:hover { background: #1a2535; }

.thumb {
  aspect-ratio: 16/9; overflow: hidden;
  background: var(--bg2); position: relative;
}
.thumb img { width: 100%; height: 100%; object-fit: cover; transition: transform .4s; }
.card:hover .thumb img { transform: scale(1.05); }
.no-img { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: var(--bg3); }

.platform {
  position: absolute; top: .5rem; right: .5rem;
  background: rgba(8,10,15,.85); font-size: .65rem;
  color: var(--muted); padding: .2rem .5rem; border-radius: 3px;
}
.featured {
  position: absolute; top: .5rem; left: .5rem;
  background: var(--accent2); color: #fff;
  font-size: .65rem; font-weight: 700;
  padding: .2rem .5rem; border-radius: 3px;
}

.body { padding: .75rem 1rem; flex: 1; display: flex; flex-direction: column; gap: .3rem; }
.category { font-size: .7rem; text-transform: uppercase; letter-spacing: .08em; color: var(--muted); }
.title { font-weight: 700; font-size: 1rem; line-height: 1.2; }
.rating { font-size: .75rem; color: var(--gold); }

.footer {
  padding: .6rem 1rem; border-top: 1px solid var(--border);
  display: flex; align-items: center; justify-content: space-between;
}
.price-block { display: flex; flex-direction: column; }
.price { font-weight: 700; color: var(--accent); font-size: 1rem; }
.disc { font-size: .7rem; color: var(--green); margin-left: .3rem; }
.original { font-size: .75rem; color: var(--muted); text-decoration: line-through; }

.add-btn {
  background: var(--accent); color: var(--bg);
  border: none; font-weight: 700; font-size: .85rem;
  padding: .4rem .8rem; border-radius: 4px;
  transition: background .2s, transform .1s;
}
.add-btn:hover { background: #33ecff; }
.add-btn:active { transform: scale(.95); }
</style>

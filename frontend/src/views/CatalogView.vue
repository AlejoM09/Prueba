<template>
  <main class="catalog">
    <!-- Hero -->
    <section class="hero">
      <p class="tag">// TIENDA ONLINE · 2026</p>
      <h1>TU PRÓXIMO<br /><span class="accent">JUEGO FAVORITO</span></h1>
      <p class="sub">Los mejores títulos para PC, consolas y portátiles.</p>
    </section>

    <!-- Filters -->
    <div class="filters">
      <input v-model="search" placeholder="Buscar juegos..." class="search" @input="onSearch" />
      <div class="cats">
        <button :class="['cat-btn', !activeCategory && 'active']" @click="setCategory(null)">Todo</button>
        <button
          v-for="cat in categories"
          :key="cat"
          :class="['cat-btn', activeCategory === cat && 'active']"
          @click="setCategory(cat)"
        >{{ cat }}</button>
        <button :class="['cat-btn', featuredOnly && 'active']" @click="toggleFeatured">Destacados</button>
      </div>
    </div>

    <!-- Grid -->
    <div class="section-head">
      <span class="section-title">CATÁLOGO</span>
      <span class="count">{{ games.length }} juegos</span>
    </div>

    <div v-if="loading" class="grid">
      <div v-for="i in 8" :key="i" class="skeleton"></div>
    </div>

    <div v-else-if="!games.length" class="empty">
      <p>No se encontraron juegos.</p>
    </div>

    <div v-else class="grid">
      <GameCard
        v-for="game in games"
        :key="game.id"
        :game="game"
        @select="openModal"
        @add="addToCart"
      />
    </div>

    <!-- Cart -->
    <div class="cart-btn-wrap">
      <button class="cart-toggle" @click="cartOpen = true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
        </svg>
        Carrito
        <span v-if="cart.length" class="badge">{{ cart.length }}</span>
      </button>
    </div>

    <!-- Cart panel -->
    <div :class="['cart-panel', cartOpen && 'open']">
      <div class="cart-header">
        <span class="cart-title">CARRITO</span>
        <button class="cart-close" @click="cartOpen = false">✕</button>
      </div>
      <div class="cart-items">
        <div v-if="!cart.length" class="cart-empty">Tu carrito está vacío</div>
        <div v-for="(item, i) in cart" :key="i" class="cart-item">
          <div class="ci-info">
            <span class="ci-title">{{ item.title }}</span>
            <span class="ci-price">{{ cop(item.price) }}</span>
          </div>
          <span class="ci-qty">×{{ item.qty }}</span>
          <button class="ci-remove" @click="removeFromCart(i)">✕</button>
        </div>
      </div>
      <div v-if="cart.length" class="cart-footer">
        <div class="cart-total">
          <span>Total</span>
          <span class="total-val">{{ cop(cartTotal) }}</span>
        </div>
        <button class="checkout-btn" @click="checkout">PROCEDER AL PAGO</button>
        <button class="clear-btn" @click="cart = []">Vaciar carrito</button>
      </div>
    </div>

    <!-- Modal -->
    <GameModal :game="selectedGame" @close="selectedGame = null" @add="addToCart" />

    <!-- Toast -->
    <div :class="['toast', toast.show && 'show', toast.type]">{{ toast.msg }}</div>
  </main>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import GameCard  from "../components/GameCard.vue";
import GameModal from "../components/GameModal.vue";
import { useGames } from "../infrastructure/composables/useGames.js";

const { games, categories, loading, fetchAll, fetchCategories } = useGames();

const search         = ref("");
const activeCategory = ref(null);
const featuredOnly   = ref(false);
const selectedGame   = ref(null);
const cartOpen       = ref(false);
const cart           = ref([]);
const toast          = ref({ show: false, msg: "", type: "success" });
let   searchTimer;

onMounted(() => { fetchAll(); fetchCategories(); });

function onSearch() {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(load, 350);
}
function setCategory(cat) {
  activeCategory.value = cat;
  featuredOnly.value = false;
  load();
}
function toggleFeatured() {
  featuredOnly.value = !featuredOnly.value;
  activeCategory.value = null;
  load();
}
function load() {
  const filters = {};
  if (search.value)         filters.search   = search.value;
  if (activeCategory.value) filters.category = activeCategory.value;
  if (featuredOnly.value)   filters.featured = 1;
  fetchAll(filters);
}

function openModal(game) { selectedGame.value = game; }

function addToCart(game) {
  const existing = cart.value.find(i => i.id === game.id);
  if (existing) existing.qty++;
  else cart.value.push({ ...game, qty: 1 });
  showToast(`${game.title} añadido al carrito`);
}
function removeFromCart(i) { cart.value.splice(i, 1); }
function checkout() {
  showToast("¡Gracias por tu compra! (demo)", "success");
  cart.value = [];
  cartOpen.value = false;
}

const cartTotal = computed(() => cart.value.reduce((s, i) => s + i.price * i.qty, 0));

function cop(val) {
  return new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", minimumFractionDigits: 0 }).format(val);
}

let toastTimer;
function showToast(msg, type = "success") {
  toast.value = { show: true, msg, type };
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.value.show = false, 2500);
}
</script>

<style scoped>
.catalog { padding-bottom: 4rem; }

.hero {
  padding: 3rem 2rem 2rem; text-align: center;
  background: radial-gradient(ellipse 80% 50% at 50% 0%, rgba(0,229,255,.07), transparent 70%);
}
.tag { font-size: .75rem; color: var(--accent); letter-spacing: .15em; text-transform: uppercase; margin-bottom: .75rem; display: block; }
.hero h1 { font-size: clamp(2.5rem,7vw,5rem); font-weight: 900; line-height: 1; margin-bottom: .5rem; }
.accent { color: var(--accent); }
.sub { color: var(--muted); }

.filters { padding: 1rem 2rem; display: flex; flex-direction: column; gap: .75rem; }
.search { width: 100%; max-width: 400px; }
.cats { display: flex; flex-wrap: wrap; gap: .4rem; }
.cat-btn {
  background: var(--bg3); border: 1px solid var(--border);
  color: var(--muted); padding: .35rem .9rem; border-radius: 4px;
  font-size: .8rem; transition: all .15s;
}
.cat-btn:hover { border-color: var(--muted); color: var(--text); }
.cat-btn.active { border-color: var(--accent); color: var(--accent); background: rgba(0,229,255,.06); }

.section-head { padding: .5rem 2rem 1rem; display: flex; align-items: baseline; gap: 1rem; }
.section-title { font-size: 1.4rem; font-weight: 900; letter-spacing: .05em; }
.count { font-size: .75rem; color: var(--muted); }

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1rem; padding: 0 2rem;
}
.skeleton {
  background: var(--card); border-radius: 6px;
  aspect-ratio: 3/4; animation: shimmer 1.5s infinite;
}
@keyframes shimmer { 0%,100%{opacity:1} 50%{opacity:.5} }
.empty { padding: 3rem 2rem; text-align: center; color: var(--muted); }

/* Cart button */
.cart-btn-wrap { position: fixed; bottom: 2rem; right: 2rem; z-index: 50; }
.cart-toggle {
  background: var(--accent2); color: #fff; border: none;
  padding: .65rem 1.2rem; border-radius: 50px; font-weight: 700;
  display: flex; align-items: center; gap: .5rem;
  box-shadow: 0 4px 20px rgba(255,61,113,.4);
  transition: background .2s;
}
.cart-toggle:hover { background: #ff6396; }
.badge {
  background: #fff; color: var(--accent2); font-size: .7rem;
  font-weight: 900; border-radius: 50%; width: 18px; height: 18px;
  display: flex; align-items: center; justify-content: center;
}

/* Cart panel */
.cart-panel {
  position: fixed; top: 0; right: 0; bottom: 0; z-index: 300;
  width: min(400px, 100vw); background: var(--bg2);
  border-left: 1px solid var(--border);
  display: flex; flex-direction: column;
  transform: translateX(100%); transition: transform .3s ease;
}
.cart-panel.open { transform: translateX(0); }
.cart-header {
  padding: 1.2rem 1.5rem; border-bottom: 1px solid var(--border);
  display: flex; align-items: center; justify-content: space-between;
}
.cart-title { font-size: 1.2rem; font-weight: 800; letter-spacing: .06em; }
.cart-close { background: none; border: none; color: var(--muted); font-size: 1.1rem; transition: color .15s; }
.cart-close:hover { color: var(--accent2); }
.cart-items { flex: 1; overflow-y: auto; padding: 1rem 1.5rem; display: flex; flex-direction: column; gap: .6rem; }
.cart-empty { color: var(--muted); font-size: .9rem; text-align: center; margin-top: 2rem; }
.cart-item {
  background: var(--card); border: 1px solid var(--border);
  border-radius: 4px; padding: .65rem;
  display: flex; align-items: center; gap: .6rem;
}
.ci-info { flex: 1; min-width: 0; }
.ci-title { font-size: .9rem; font-weight: 600; display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ci-price { font-size: .8rem; color: var(--accent); }
.ci-qty { font-size: .75rem; color: var(--muted); background: var(--bg3); padding: .2rem .5rem; border-radius: 3px; }
.ci-remove { background: none; border: none; color: var(--muted); font-size: .85rem; transition: color .15s; }
.ci-remove:hover { color: var(--accent2); }
.cart-footer { padding: 1.2rem 1.5rem; border-top: 1px solid var(--border); display: flex; flex-direction: column; gap: .5rem; }
.cart-total { display: flex; justify-content: space-between; align-items: baseline; }
.total-val { font-size: 1.4rem; font-weight: 800; color: var(--accent); }
.checkout-btn {
  background: var(--accent2); color: #fff; border: none;
  font-weight: 800; padding: .75rem; border-radius: 4px;
  transition: background .2s;
}
.checkout-btn:hover { background: #ff6396; }
.clear-btn {
  background: none; color: var(--muted); border: 1px solid var(--border);
  padding: .5rem; border-radius: 4px; font-size: .8rem; transition: all .15s;
}
.clear-btn:hover { border-color: var(--accent2); color: var(--accent2); }

/* Toast */
.toast {
  position: fixed; bottom: 2rem; left: 50%; transform: translateX(-50%) translateY(20px);
  background: var(--bg3); border: 1px solid var(--border);
  padding: .65rem 1.25rem; border-radius: 4px; font-size: .85rem;
  opacity: 0; transition: all .25s; pointer-events: none; white-space: nowrap;
}
.toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }
.toast.success { border-color: var(--green); color: var(--green); }
.toast.error   { border-color: var(--accent2); color: var(--accent2); }
</style>

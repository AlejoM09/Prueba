<template>
  <nav class="navbar">
    <router-link to="/" class="logo">GAME<span>VAULT</span></router-link>
    <div class="links">
      <router-link to="/" class="link">Catálogo</router-link>
      <router-link to="/admin" class="link">Admin</router-link>
    </div>
  </nav>
</template>

<script setup></script>

<style scoped>
.navbar {
  position: sticky; top: 0; z-index: 100;
  background: rgba(8,10,15,.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
  padding: 0 2rem;
  display: flex; align-items: center;
  justify-content: space-between;
  height: 60px;
}
.logo {
  font-size: 1.4rem; font-weight: 800;
  letter-spacing: .06em; color: var(--accent);
  text-shadow: 0 0 16px rgba(0,229,255,.4);
}
.logo span { color: var(--accent2); }
.links { display: flex; gap: 1rem; }
.link {
  font-size: .9rem; font-weight: 500;
  color: var(--muted); padding: .4rem .8rem;
  border-radius: 4px; transition: color .2s, background .2s;
}
.link:hover, .link.router-link-active {
  color: var(--accent); background: rgba(0,229,255,.07);
}
</style>

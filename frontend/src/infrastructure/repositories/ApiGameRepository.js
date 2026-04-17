import GameRepository from "../../domain/repositories/GameRepository.js";

const BASE_URL = import.meta.env.VITE_API_URL;

export default class ApiGameRepository extends GameRepository {

  async save(game) {
    const res = await fetch(`${BASE_URL}/games`, {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify(game),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || "Error al crear juego");
    }
    return res.json();
  }

  async findAll(filters = {}) {
    const params = new URLSearchParams(filters).toString();
    const res = await fetch(`${BASE_URL}/games${params ? "?" + params : ""}`);
    if (!res.ok) throw new Error("Error al cargar juegos");
    return res.json();
  }

  async findById(id) {
    const res = await fetch(`${BASE_URL}/games/${id}`);
    if (res.status === 404) return null;
    if (!res.ok) throw new Error("Error al buscar juego");
    return res.json();
  }

  async update(id, data) {
    const res = await fetch(`${BASE_URL}/games/${id}`, {
      method:  "PUT",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || "Error al actualizar juego");
    }
    return res.json();
  }

  async delete(id) {
    const res = await fetch(`${BASE_URL}/games/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Error al eliminar juego");
  }

  async getCategories() {
    const res = await fetch(`${BASE_URL}/categories`);
    if (!res.ok) throw new Error("Error al cargar categorías");
    return res.json();
  }
}

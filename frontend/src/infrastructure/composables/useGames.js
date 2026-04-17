import { ref } from "vue";
import {
  createGame, getAllGames, getGameById,
  updateGame, deleteGame, getCategories,
} from "../config/container.js";

export function useGames() {
  const games      = ref([]);
  const categories = ref([]);
  const error      = ref(null);
  const loading    = ref(false);

  async function fetchAll(filters = {}) {
    loading.value = true;
    error.value   = null;
    try {
      games.value = await getAllGames.execute(filters);
    } catch (err) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  }

  async function fetchCategories() {
    try {
      categories.value = await getCategories.execute();
    } catch (err) {
      error.value = err.message;
    }
  }

  async function create(data) {
    error.value = null;
    try {
      await createGame.execute(data);
      await fetchAll();
    } catch (err) {
      error.value = err.message;
      throw err;
    }
  }

  async function update(id, data) {
    error.value = null;
    try {
      await updateGame.execute(id, data);
      await fetchAll();
    } catch (err) {
      error.value = err.message;
      throw err;
    }
  }

  async function remove(id) {
    error.value = null;
    try {
      await deleteGame.execute(id);
      await fetchAll();
    } catch (err) {
      error.value = err.message;
    }
  }

  async function findById(id) {
    try {
      return await getGameById.execute(id);
    } catch (err) {
      error.value = err.message;
      return null;
    }
  }

  return { games, categories, error, loading, fetchAll, fetchCategories, create, update, remove, findById };
}

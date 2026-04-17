import { v4 as uuidv4 } from "uuid";

export default class GameController {
  constructor({ createGame, getAllGames, getGameById, updateGame, deleteGame, getCategories }) {
    this.createGame    = createGame;
    this.getAllGames    = getAllGames;
    this.getGameById   = getGameById;
    this.updateGame    = updateGame;
    this.deleteGame    = deleteGame;
    this.getCategories = getCategories;
  }

  async create(req, res) {
    try {
      const id   = uuidv4();
      const game = await this.createGame.execute({ id, ...req.body });
      res.status(201).json(game);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  async getAll(req, res) {
    try {
      const games = await this.getAllGames.execute(req.query);
      res.status(200).json(games);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async getById(req, res) {
    try {
      const game = await this.getGameById.execute(req.params.id);
      res.status(200).json(game);
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
  }

  async update(req, res) {
    try {
      const game = await this.updateGame.execute(req.params.id, req.body);
      res.status(200).json(game);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  async delete(req, res) {
    try {
      await this.deleteGame.execute(req.params.id);
      res.status(204).send();
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
  }

  async categories(req, res) {
    try {
      const cats = await this.getCategories.execute();
      res.status(200).json(cats);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

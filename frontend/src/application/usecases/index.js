import Game from "../../domain/entities/Game.js";

export class CreateGame {
  constructor(repo) { this.repo = repo; }
  async execute(data) {
    const game = new Game(data);
    return await this.repo.save(game);
  }
}

export class GetAllGames {
  constructor(repo) { this.repo = repo; }
  async execute(filters = {}) { return await this.repo.findAll(filters); }
}

export class GetGameById {
  constructor(repo) { this.repo = repo; }
  async execute(id) { return await this.repo.findById(id); }
}

export class UpdateGame {
  constructor(repo) { this.repo = repo; }
  async execute(id, data) { return await this.repo.update(id, data); }
}

export class DeleteGame {
  constructor(repo) { this.repo = repo; }
  async execute(id) { return await this.repo.delete(id); }
}

export class GetCategories {
  constructor(repo) { this.repo = repo; }
  async execute() { return await this.repo.getCategories(); }
}

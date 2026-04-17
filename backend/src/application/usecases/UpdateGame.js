import Game from "../../domain/entities/Game.js";

export default class UpdateGame {
  constructor(gameRepository) {
    this.gameRepository = gameRepository;
  }

  async execute(id, data) {
    const existing = await this.gameRepository.findById(id);
    if (!existing) throw new Error(`Game with id "${id}" not found`);
    const updated = new Game({ ...existing, ...data, id });
    return await this.gameRepository.save(updated);
  }
}

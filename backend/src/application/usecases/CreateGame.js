import Game from "../../domain/entities/Game.js";

export default class CreateGame {
  constructor(gameRepository) {
    this.gameRepository = gameRepository;
  }

  async execute(data) {
    const game = new Game(data);
    return await this.gameRepository.save(game);
  }
}

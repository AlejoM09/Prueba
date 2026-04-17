export default class GetGameById {
  constructor(gameRepository) {
    this.gameRepository = gameRepository;
  }

  async execute(id) {
    const game = await this.gameRepository.findById(id);
    if (!game) throw new Error(`Game with id "${id}" not found`);
    return game;
  }
}

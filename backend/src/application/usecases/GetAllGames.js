export default class GetAllGames {
  constructor(gameRepository) {
    this.gameRepository = gameRepository;
  }

  async execute(filters = {}) {
    return await this.gameRepository.findAll(filters);
  }
}

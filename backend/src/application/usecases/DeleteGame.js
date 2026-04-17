export default class DeleteGame {
  constructor(gameRepository) {
    this.gameRepository = gameRepository;
  }

  async execute(id) {
    return await this.gameRepository.delete(id);
  }
}

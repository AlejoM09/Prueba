export default class GetCategories {
  constructor(gameRepository) {
    this.gameRepository = gameRepository;
  }

  async execute() {
    return await this.gameRepository.getCategories();
  }
}

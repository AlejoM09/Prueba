import SQLiteGameRepository from "../repositories/SQLiteGameRepository.js";
import CreateGame    from "../../application/usecases/CreateGame.js";
import GetAllGames   from "../../application/usecases/GetAllGames.js";
import GetGameById   from "../../application/usecases/GetGameById.js";
import UpdateGame    from "../../application/usecases/UpdateGame.js";
import DeleteGame    from "../../application/usecases/DeleteGame.js";
import GetCategories from "../../application/usecases/GetCategories.js";
import GameController from "../controllers/GameController.js";

// 1. Repository
const repository = new SQLiteGameRepository();

// 2. Use cases
const createGame    = new CreateGame(repository);
const getAllGames    = new GetAllGames(repository);
const getGameById   = new GetGameById(repository);
const updateGame    = new UpdateGame(repository);
const deleteGame    = new DeleteGame(repository);
const getCategories = new GetCategories(repository);

// 3. Controller
const gameController = new GameController({
  createGame,
  getAllGames,
  getGameById,
  updateGame,
  deleteGame,
  getCategories,
});

export { gameController };

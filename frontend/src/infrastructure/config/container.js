import ApiGameRepository from "../repositories/ApiGameRepository.js";
import {
  CreateGame, GetAllGames, GetGameById,
  UpdateGame, DeleteGame, GetCategories,
} from "../../application/usecases/index.js";

const repository = new ApiGameRepository();

export const createGame    = new CreateGame(repository);
export const getAllGames    = new GetAllGames(repository);
export const getGameById   = new GetGameById(repository);
export const updateGame    = new UpdateGame(repository);
export const deleteGame    = new DeleteGame(repository);
export const getCategories = new GetCategories(repository);

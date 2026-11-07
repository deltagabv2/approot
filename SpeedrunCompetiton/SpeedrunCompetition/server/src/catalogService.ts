
import { Client } from "@rootsdk/server-app";
import {
  GameListRequest,
  GameListResponse,
  CategoryListRequest,
  CategoryListResponse,
} from "@speedruncompetition/gen-shared";
import { CatalogServiceBase } from "@speedruncompetition/gen-server";
import {
  listGames,
  listCategories,
} from "./catalogRepository";

export class CatalogService extends CatalogServiceBase {
  async listGames(
    request: GameListRequest,
    _client: Client,
  ): Promise<GameListResponse> {
    return {
      games: listGames(request.search),
    };
  }

  async listCategories(
    request: CategoryListRequest,
    _client: Client,
  ): Promise<CategoryListResponse> {
    return {
      categories: listCategories(
        request.gameId,
        request.search,
      ),
    };
  }
}

export const catalogService = new CatalogService();

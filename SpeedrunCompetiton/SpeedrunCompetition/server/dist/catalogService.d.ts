import { Client } from "@rootsdk/server-app";
import { GameListRequest, GameListResponse, CategoryListRequest, CategoryListResponse } from "@speedruncompetition/gen-shared";
import { CatalogServiceBase } from "@speedruncompetition/gen-server";
export declare class CatalogService extends CatalogServiceBase {
    listGames(request: GameListRequest, _client: Client): Promise<GameListResponse>;
    listCategories(request: CategoryListRequest, _client: Client): Promise<CategoryListResponse>;
}
export declare const catalogService: CatalogService;

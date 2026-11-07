"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.catalogService = exports.CatalogService = void 0;
const gen_server_1 = require("@speedruncompetition/gen-server");
const catalogRepository_1 = require("./catalogRepository");
class CatalogService extends gen_server_1.CatalogServiceBase {
    async listGames(request, _client) {
        return {
            games: (0, catalogRepository_1.listGames)(request.search),
        };
    }
    async listCategories(request, _client) {
        return {
            categories: (0, catalogRepository_1.listCategories)(request.gameId, request.search),
        };
    }
}
exports.CatalogService = CatalogService;
exports.catalogService = new CatalogService();

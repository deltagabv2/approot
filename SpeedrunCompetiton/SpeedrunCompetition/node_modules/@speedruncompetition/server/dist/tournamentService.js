"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tournamentService = exports.TournamentService = void 0;
const gen_server_1 = require("@speedruncompetition/gen-server");
const tournamentRepository_1 = require("./tournamentRepository");
class TournamentService extends gen_server_1.TournamentServiceBase {
    async list(_request, _client) {
        return {
            tournaments: await (0, tournamentRepository_1.listTournaments)(),
        };
    }
    async create(request, client) {
        const tournament = {
            id: crypto.randomUUID(),
            title: request.title.trim(),
            game: request.game.trim(),
            category: request.category.trim(),
            startsAt: request.startsAt,
            entrants: 0,
            status: "À venir",
            gameId: request.gameId,
            categoryId: request.categoryId,
        };
        if (!tournament.title ||
            !tournament.game ||
            !tournament.category ||
            !tournament.gameId ||
            !tournament.categoryId) {
            throw new Error("Le titre, le jeu et la catégorie sont obligatoires.");
        }
        await (0, tournamentRepository_1.createTournament)(tournament);
        const event = { tournament };
        this.broadcastCreated(event, "all", client);
        return { tournament };
    }
}
exports.TournamentService = TournamentService;
exports.tournamentService = new TournamentService();

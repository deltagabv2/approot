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
    async update(request, _client) {
        const title = request.title.trim();
        const game = request.game.trim();
        const category = request.category.trim();
        if (!request.id ||
            !title ||
            !game ||
            !category ||
            !request.gameId ||
            !request.categoryId ||
            !request.startsAt ||
            Number.isNaN(Date.parse(request.startsAt))) {
            throw new Error("Les informations du tournoi sont invalides.");
        }
        const existing = (await (0, tournamentRepository_1.listTournaments)()).find((tournament) => tournament.id === request.id);
        if (!existing) {
            throw new Error("Tournoi introuvable.");
        }
        const tournament = {
            ...existing,
            title,
            game,
            category,
            startsAt: request.startsAt,
            gameId: request.gameId,
            categoryId: request.categoryId,
        };
        const saved = await (0, tournamentRepository_1.updateTournament)(tournament);
        if (!saved) {
            throw new Error("Impossible de modifier ce tournoi.");
        }
        return { tournament: saved };
    }
    async delete(request, _client) {
        if (!request.id) {
            throw new Error("Identifiant du tournoi manquant.");
        }
        const deleted = await (0, tournamentRepository_1.deleteTournament)(request.id);
        if (!deleted) {
            throw new Error("Tournoi introuvable.");
        }
        return { deleted };
    }
}
exports.TournamentService = TournamentService;
exports.tournamentService = new TournamentService();

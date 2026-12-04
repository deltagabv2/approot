"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tournamentService = exports.TournamentService = void 0;
const gen_server_1 = require("@speedruncompetition/gen-server");
const adminAccess_1 = require("./adminAccess");
const catalogRepository_1 = require("./catalogRepository");
const tournamentRepository_1 = require("./tournamentRepository");
class TournamentService extends gen_server_1.TournamentServiceBase {
    async list(_request, _client) {
        console.log("[TournamentService] Demande List reçue");
        const tournaments = await (0, tournamentRepository_1.listTournaments)();
        // Compléter les champs manquants des anciens tournois
        const normalizedTournaments = tournaments.map((tournament) => ({
            ...tournament,
            id: tournament.id ?? "",
            title: tournament.title ?? "",
            game: tournament.game ?? "",
            category: tournament.category ?? "",
            startsAt: tournament.startsAt ?? "",
            entrants: Number.isInteger(tournament.entrants) &&
                tournament.entrants >= 0 &&
                tournament.entrants <= 4294967295
                ? tournament.entrants
                : 0,
            status: tournament.status ?? "",
            gameId: tournament.gameId ?? "",
            categoryId: tournament.categoryId ?? "",
            endsAt: tournament.endsAt ?? "",
            description: tournament.description ?? "",
            rules: tournament.rules ?? "",
            authorizedAdminIds: tournament.authorizedAdminIds ?? [],
        }));
        console.log("[TournamentService] Tournois normalisés :", normalizedTournaments.length);
        return { tournaments: normalizedTournaments };
    }
    async create(request, client) {
        await (0, adminAccess_1.requireAdmin)(client);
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
            endsAt: request.endsAt,
            description: request.description,
            rules: request.rules,
            authorizedAdminIds: [],
        };
        if (!tournament.title ||
            !tournament.game ||
            !tournament.category ||
            !tournament.gameId ||
            !tournament.categoryId ||
            Number.isNaN(Date.parse(tournament.startsAt)) ||
            (tournament.endsAt && (Number.isNaN(Date.parse(tournament.endsAt)) || Date.parse(tournament.endsAt) <= Date.parse(tournament.startsAt)))) {
            throw new Error("Le titre, le jeu et la catégorie sont obligatoires.");
        }
        const approvedCategory = (0, catalogRepository_1.findApprovedCategory)(tournament.gameId, tournament.categoryId);
        const approvedGame = (0, catalogRepository_1.listGames)().find((item) => item.id === tournament.gameId);
        if (!approvedGame || !approvedCategory || approvedCategory.name !== tournament.category || approvedGame.name !== tournament.game) {
            throw new Error("Le jeu ou la catégorie n’appartient pas au catalogue approuvé.");
        }
        await (0, tournamentRepository_1.createTournament)(tournament);
        const event = { tournament };
        this.broadcastCreated(event, "all", client);
        return { tournament };
    }
    async update(request, _client) {
        await (0, adminAccess_1.requireAdmin)(_client);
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
            Number.isNaN(Date.parse(request.startsAt)) ||
            (request.endsAt && (Number.isNaN(Date.parse(request.endsAt)) || Date.parse(request.endsAt) <= Date.parse(request.startsAt)))) {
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
            endsAt: request.endsAt,
            description: request.description,
            rules: request.rules,
            authorizedAdminIds: request.authorizedAdminIds.filter((id) => id.trim()).map((id) => id.trim()),
        };
        const approvedCategory = (0, catalogRepository_1.findApprovedCategory)(tournament.gameId, tournament.categoryId);
        const approvedGame = (0, catalogRepository_1.listGames)().find((item) => item.id === tournament.gameId);
        if (!approvedGame || !approvedCategory || approvedCategory.name !== tournament.category || approvedGame.name !== tournament.game) {
            throw new Error("Le jeu ou la catégorie n’appartient pas au catalogue approuvé.");
        }
        const saved = await (0, tournamentRepository_1.updateTournament)(tournament);
        if (!saved) {
            throw new Error("Impossible de modifier ce tournoi.");
        }
        return { tournament: saved };
    }
    async delete(request, _client) {
        await (0, adminAccess_1.requireAdmin)(_client);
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

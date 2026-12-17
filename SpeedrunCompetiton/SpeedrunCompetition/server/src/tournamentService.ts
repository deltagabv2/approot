
import { Client } from "@rootsdk/server-app";
import {
  Tournament,
  TournamentCreateRequest,
  TournamentCreateResponse,
  TournamentCreatedEvent,
  TournamentListRequest,
  TournamentListResponse,
  TournamentUpdateRequest,
  TournamentUpdateResponse,
  TournamentDeleteRequest,
  TournamentDeleteResponse,
} from "@speedruncompetition/gen-shared";
import { TournamentServiceBase } from "@speedruncompetition/gen-server";
import { isCommunityAdmin, requireAdmin } from "./adminAccess";
import { listTournamentParticipants } from "./participantRepository";
import { findApprovedCategory, listGames } from "./catalogRepository";
import {
  createTournament,
  listTournaments,
  updateTournament,
  deleteTournament,
} from "./tournamentRepository";

export class TournamentService extends TournamentServiceBase {
  async list(
    _request: TournamentListRequest,
    _client: Client,
  ): Promise<TournamentListResponse> {
    console.log("[TournamentService] Demande List reçue");
  
    const tournaments = await listTournaments();
  
    // Compléter les champs manquants des anciens tournois
    const normalizedTournaments = tournaments.map((tournament) => ({
      ...tournament,
      id: tournament.id ?? "",
      title: tournament.title ?? "",
      game: tournament.game ?? "",
      category: tournament.category ?? "",
      startsAt: tournament.startsAt ?? "",
      entrants:
        Number.isInteger(tournament.entrants) &&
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
  
    console.log(
      "[TournamentService] Tournois normalisés :",
      normalizedTournaments.length,
    );
  
    const participantMap = await listTournamentParticipants();
    const joinedTournamentIds = Object.entries(participantMap).filter((entry: [string, string[]]) => entry[1].includes(_client.userId)).map(([id]) => id);
    return {
      tournaments: normalizedTournaments,
      isAdmin: await isCommunityAdmin(_client),
      joinedTournamentIds,
    };
  }

  async create(
    request: TournamentCreateRequest,
    client: Client,
  ): Promise<TournamentCreateResponse> {
    await requireAdmin(client);
    const tournament: Tournament = {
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

    if (
      !tournament.title ||
      !tournament.game ||
      !tournament.category ||
      !tournament.gameId ||
      !tournament.categoryId ||
      Number.isNaN(Date.parse(tournament.startsAt)) ||
      (tournament.endsAt && (Number.isNaN(Date.parse(tournament.endsAt)) || Date.parse(tournament.endsAt) <= Date.parse(tournament.startsAt)))
    ) {
      throw new Error(
        "Le titre, le jeu et la catégorie sont obligatoires.",
      );
    }

    const approvedCategory = findApprovedCategory(tournament.gameId, tournament.categoryId);
    const approvedGame = listGames().find((item) => item.id === tournament.gameId);
    if (!approvedGame || !approvedCategory || approvedCategory.name !== tournament.category || approvedGame.name !== tournament.game) {
      throw new Error("Le jeu ou la catégorie n’appartient pas au catalogue approuvé.");
    }

    await createTournament(tournament);

    const event: TournamentCreatedEvent = { tournament };
    this.broadcastCreated(event, "all", client);

    return { tournament };
  }

  async update(
    request: TournamentUpdateRequest,
    _client: Client,
  ): Promise<TournamentUpdateResponse> {
    await requireAdmin(_client);
    const title = request.title.trim();
    const game = request.game.trim();
    const category = request.category.trim();

    if (
      !request.id ||
      !title ||
      !game ||
      !category ||
      !request.gameId ||
      !request.categoryId ||
      !request.startsAt ||
      Number.isNaN(Date.parse(request.startsAt)) ||
      (request.endsAt && (Number.isNaN(Date.parse(request.endsAt)) || Date.parse(request.endsAt) <= Date.parse(request.startsAt)))
    ) {
      throw new Error("Les informations du tournoi sont invalides.");
    }

    const existing = (await listTournaments()).find(
      (tournament) => tournament.id === request.id,
    );

    if (!existing) {
      throw new Error("Tournoi introuvable.");
    }

    const tournament: Tournament = {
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

    const approvedCategory = findApprovedCategory(tournament.gameId, tournament.categoryId);
    const approvedGame = listGames().find((item) => item.id === tournament.gameId);
    if (!approvedGame || !approvedCategory || approvedCategory.name !== tournament.category || approvedGame.name !== tournament.game) {
      throw new Error("Le jeu ou la catégorie n’appartient pas au catalogue approuvé.");
    }

    const saved = await updateTournament(tournament);

    if (!saved) {
      throw new Error("Impossible de modifier ce tournoi.");
    }

    return { tournament: saved };
  }

  async delete(
    request: TournamentDeleteRequest,
    _client: Client,
  ): Promise<TournamentDeleteResponse> {
    await requireAdmin(_client);
    if (!request.id) {
      throw new Error("Identifiant du tournoi manquant.");
    }

    const deleted = await deleteTournament(request.id);

    if (!deleted) {
      throw new Error("Tournoi introuvable.");
    }

    return { deleted };
  }
}

export const tournamentService = new TournamentService();

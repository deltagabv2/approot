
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
    return {
      tournaments: await listTournaments(),
    };
  }

  async create(
    request: TournamentCreateRequest,
    client: Client,
  ): Promise<TournamentCreateResponse> {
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
    };

    if (
      !tournament.title ||
      !tournament.game ||
      !tournament.category ||
      !tournament.gameId ||
      !tournament.categoryId
    ) {
      throw new Error(
        "Le titre, le jeu et la catégorie sont obligatoires.",
      );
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
      Number.isNaN(Date.parse(request.startsAt))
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
    };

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

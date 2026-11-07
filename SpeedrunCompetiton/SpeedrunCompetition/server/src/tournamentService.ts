
import { Client } from "@rootsdk/server-app";
import {
  Tournament,
  TournamentCreateRequest,
  TournamentCreateResponse,
  TournamentCreatedEvent,
  TournamentListRequest,
  TournamentListResponse,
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
}

export const tournamentService = new TournamentService();

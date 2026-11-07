import { Client } from "@rootsdk/server-app";
import { TournamentCreateRequest, TournamentCreateResponse, TournamentListRequest, TournamentListResponse } from "@speedruncompetition/gen-shared";
import { TournamentServiceBase } from "@speedruncompetition/gen-server";
export declare class TournamentService extends TournamentServiceBase {
    list(_request: TournamentListRequest, _client: Client): Promise<TournamentListResponse>;
    create(request: TournamentCreateRequest, client: Client): Promise<TournamentCreateResponse>;
}
export declare const tournamentService: TournamentService;

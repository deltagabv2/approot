import { Client } from "@rootsdk/server-app";
import { TournamentCreateRequest, TournamentCreateResponse, TournamentListRequest, TournamentListResponse, TournamentUpdateRequest, TournamentUpdateResponse, TournamentDeleteRequest, TournamentDeleteResponse } from "@speedruncompetition/gen-shared";
import { TournamentServiceBase } from "@speedruncompetition/gen-server";
export declare class TournamentService extends TournamentServiceBase {
    list(_request: TournamentListRequest, _client: Client): Promise<TournamentListResponse>;
    create(request: TournamentCreateRequest, client: Client): Promise<TournamentCreateResponse>;
    update(request: TournamentUpdateRequest, _client: Client): Promise<TournamentUpdateResponse>;
    delete(request: TournamentDeleteRequest, _client: Client): Promise<TournamentDeleteResponse>;
}
export declare const tournamentService: TournamentService;

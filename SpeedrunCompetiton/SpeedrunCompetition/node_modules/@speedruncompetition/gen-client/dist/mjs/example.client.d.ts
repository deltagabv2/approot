import { CategoryListRequest, CategoryListResponse, GameListRequest, GameListResponse, ProposalCreateRequest, ProposalCreateResponse, ProposalCreatedEvent, ProposalListRequest, ProposalListResponse, RunListRequest, RunListResponse, RunReviewRequest, RunReviewResponse, RunSubmitRequest, RunSubmitResponse, TournamentCreateRequest, TournamentCreateResponse, TournamentCreatedEvent, TournamentDeleteRequest, TournamentDeleteResponse, TournamentListRequest, TournamentListResponse, TournamentUpdateRequest, TournamentUpdateResponse } from "@speedruncompetition/gen-shared";
import { RootClientService, TypedEventEmitter } from "@rootsdk/client-app";
export declare class CatalogServiceClient {
    get ClientServiceName(): string;
    listGames(request: GameListRequest): Promise<GameListResponse>;
    listCategories(request: CategoryListRequest): Promise<CategoryListResponse>;
    private __register;
}
export declare const catalogServiceClient: CatalogServiceClient;
export declare enum TournamentServiceClientEvent {
    Created = "broadcastCreated"
}
export type TournamentServiceClientEvents = {
    'broadcastCreated': (event: TournamentCreatedEvent) => void;
};
declare const TournamentServiceClient_base: new () => TypedEventEmitter<TournamentServiceClientEvents>;
export declare class TournamentServiceClient extends TournamentServiceClient_base implements RootClientService {
    constructor();
    get ClientServiceName(): string;
    list(request: TournamentListRequest): Promise<TournamentListResponse>;
    create(request: TournamentCreateRequest): Promise<TournamentCreateResponse>;
    update(request: TournamentUpdateRequest): Promise<TournamentUpdateResponse>;
    delete(request: TournamentDeleteRequest): Promise<TournamentDeleteResponse>;
    private __register;
}
export declare const tournamentServiceClient: TournamentServiceClient;
export declare enum ProposalServiceClientEvent {
    Created = "broadcastCreated"
}
export type ProposalServiceClientEvents = {
    'broadcastCreated': (event: ProposalCreatedEvent) => void;
};
declare const ProposalServiceClient_base: new () => TypedEventEmitter<ProposalServiceClientEvents>;
export declare class ProposalServiceClient extends ProposalServiceClient_base implements RootClientService {
    constructor();
    get ClientServiceName(): string;
    create(request: ProposalCreateRequest): Promise<ProposalCreateResponse>;
    list(request: ProposalListRequest): Promise<ProposalListResponse>;
    private __register;
}
export declare const proposalServiceClient: ProposalServiceClient;
export declare class RunServiceClient {
    get ClientServiceName(): string;
    submit(request: RunSubmitRequest): Promise<RunSubmitResponse>;
    listByTournament(request: RunListRequest): Promise<RunListResponse>;
    listPending(request: RunListRequest): Promise<RunListResponse>;
    review(request: RunReviewRequest): Promise<RunReviewResponse>;
    private __register;
}
export declare const runServiceClient: RunServiceClient;
export {};

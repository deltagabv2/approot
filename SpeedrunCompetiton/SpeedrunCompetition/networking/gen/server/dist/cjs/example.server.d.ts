import { CategoryListRequest, CategoryListResponse, GameListRequest, GameListResponse, ProposalCreateRequest, ProposalCreateResponse, ProposalCreatedEvent, ProposalListRequest, ProposalListResponse, RunListRequest, RunListResponse, RunReviewRequest, RunReviewResponse, RunSubmitRequest, RunSubmitResponse, TournamentCreateRequest, TournamentCreateResponse, TournamentCreatedEvent, TournamentDeleteRequest, TournamentDeleteResponse, TournamentListRequest, TournamentListResponse, TournamentUpdateRequest, TournamentUpdateResponse } from "@speedruncompetition/gen-shared";
import { BroadcastClientMerged, Client, DeviceContext, RootServerService } from "@rootsdk/server-app";
export declare abstract class CatalogServiceBase implements RootServerService {
    abstract listGames(request: GameListRequest, client: Client): Promise<GameListResponse>;
    abstract listCategories(request: CategoryListRequest, client: Client): Promise<CategoryListResponse>;
    private __register;
    get ServerServiceName(): string;
}
export declare abstract class TournamentServiceBase implements RootServerService {
    abstract list(request: TournamentListRequest, client: Client): Promise<TournamentListResponse>;
    abstract create(request: TournamentCreateRequest, client: Client): Promise<TournamentCreateResponse>;
    broadcastCreated(message: TournamentCreatedEvent, clients: BroadcastClientMerged, except?: DeviceContext): void;
    abstract update(request: TournamentUpdateRequest, client: Client): Promise<TournamentUpdateResponse>;
    abstract delete(request: TournamentDeleteRequest, client: Client): Promise<TournamentDeleteResponse>;
    private __register;
    get ServerServiceName(): string;
}
export declare abstract class ProposalServiceBase implements RootServerService {
    abstract create(request: ProposalCreateRequest, client: Client): Promise<ProposalCreateResponse>;
    abstract list(request: ProposalListRequest, client: Client): Promise<ProposalListResponse>;
    broadcastCreated(message: ProposalCreatedEvent, clients: BroadcastClientMerged, except?: DeviceContext): void;
    private __register;
    get ServerServiceName(): string;
}
export declare abstract class RunServiceBase implements RootServerService {
    abstract submit(request: RunSubmitRequest, client: Client): Promise<RunSubmitResponse>;
    abstract listByTournament(request: RunListRequest, client: Client): Promise<RunListResponse>;
    abstract listPending(request: RunListRequest, client: Client): Promise<RunListResponse>;
    abstract review(request: RunReviewRequest, client: Client): Promise<RunReviewResponse>;
    private __register;
    get ServerServiceName(): string;
}

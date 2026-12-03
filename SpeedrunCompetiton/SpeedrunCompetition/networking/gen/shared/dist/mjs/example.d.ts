import type { BinaryWriteOptions } from "@protobuf-ts/runtime";
import type { IBinaryWriter } from "@protobuf-ts/runtime";
import type { BinaryReadOptions } from "@protobuf-ts/runtime";
import type { IBinaryReader } from "@protobuf-ts/runtime";
import type { PartialMessage } from "@protobuf-ts/runtime";
import { MessageType } from "@protobuf-ts/runtime";
/**
 * @generated from protobuf message Game
 */
export interface Game {
    /**
     * @generated from protobuf field: string id = 1
     */
    id: string;
    /**
     * @generated from protobuf field: string name = 2
     */
    name: string;
    /**
     * @generated from protobuf field: string description = 3
     */
    description: string;
    /**
     * @generated from protobuf field: repeated GameCategory categories = 4
     */
    categories: GameCategory[];
    /**
     * @generated from protobuf field: bool approved = 5
     */
    approved: boolean;
}
/**
 * @generated from protobuf message GameCategory
 */
export interface GameCategory {
    /**
     * @generated from protobuf field: string id = 1
     */
    id: string;
    /**
     * @generated from protobuf field: string gameId = 2
     */
    gameId: string;
    /**
     * @generated from protobuf field: string name = 3
     */
    name: string;
    /**
     * @generated from protobuf field: string description = 4
     */
    description: string;
    /**
     * @generated from protobuf field: bool approved = 5
     */
    approved: boolean;
}
/**
 * @generated from protobuf message GameListRequest
 */
export interface GameListRequest {
    /**
     * @generated from protobuf field: string search = 1
     */
    search: string;
}
/**
 * @generated from protobuf message GameListResponse
 */
export interface GameListResponse {
    /**
     * @generated from protobuf field: repeated Game games = 1
     */
    games: Game[];
}
/**
 * @generated from protobuf message CategoryListRequest
 */
export interface CategoryListRequest {
    /**
     * @generated from protobuf field: string gameId = 1
     */
    gameId: string;
    /**
     * @generated from protobuf field: string search = 2
     */
    search: string;
}
/**
 * @generated from protobuf message CategoryListResponse
 */
export interface CategoryListResponse {
    /**
     * @generated from protobuf field: repeated GameCategory categories = 1
     */
    categories: GameCategory[];
}
/**
 * @generated from protobuf message Tournament
 */
export interface Tournament {
    /**
     * @generated from protobuf field: string id = 1
     */
    id: string;
    /**
     * @generated from protobuf field: string title = 2
     */
    title: string;
    /**
     * @generated from protobuf field: string game = 3
     */
    game: string;
    /**
     * @generated from protobuf field: string category = 4
     */
    category: string;
    /**
     * @generated from protobuf field: string startsAt = 5
     */
    startsAt: string;
    /**
     * @generated from protobuf field: uint32 entrants = 6
     */
    entrants: number;
    /**
     * @generated from protobuf field: string status = 7
     */
    status: string;
    /**
     * Identifiants du catalogue officiel
     *
     * @generated from protobuf field: string gameId = 8
     */
    gameId: string;
    /**
     * @generated from protobuf field: string categoryId = 9
     */
    categoryId: string;
    /**
     * @generated from protobuf field: string endsAt = 10
     */
    endsAt: string;
    /**
     * @generated from protobuf field: string description = 11
     */
    description: string;
    /**
     * @generated from protobuf field: string rules = 12
     */
    rules: string;
    /**
     * @generated from protobuf field: repeated string authorizedAdminIds = 13
     */
    authorizedAdminIds: string[];
}
/**
 * @generated from protobuf message TournamentListRequest
 */
export interface TournamentListRequest {
}
/**
 * @generated from protobuf message TournamentListResponse
 */
export interface TournamentListResponse {
    /**
     * @generated from protobuf field: repeated Tournament tournaments = 1
     */
    tournaments: Tournament[];
}
/**
 * @generated from protobuf message TournamentCreateRequest
 */
export interface TournamentCreateRequest {
    /**
     * @generated from protobuf field: string title = 1
     */
    title: string;
    /**
     * @generated from protobuf field: string game = 2
     */
    game: string;
    /**
     * @generated from protobuf field: string category = 3
     */
    category: string;
    /**
     * @generated from protobuf field: string startsAt = 4
     */
    startsAt: string;
    /**
     * @generated from protobuf field: string gameId = 5
     */
    gameId: string;
    /**
     * @generated from protobuf field: string categoryId = 6
     */
    categoryId: string;
    /**
     * @generated from protobuf field: string endsAt = 7
     */
    endsAt: string;
    /**
     * @generated from protobuf field: string description = 8
     */
    description: string;
    /**
     * @generated from protobuf field: string rules = 9
     */
    rules: string;
}
/**
 * @generated from protobuf message TournamentCreateResponse
 */
export interface TournamentCreateResponse {
    /**
     * @generated from protobuf field: Tournament tournament = 1
     */
    tournament?: Tournament;
}
/**
 * @generated from protobuf message TournamentUpdateRequest
 */
export interface TournamentUpdateRequest {
    /**
     * @generated from protobuf field: string id = 1
     */
    id: string;
    /**
     * @generated from protobuf field: string title = 2
     */
    title: string;
    /**
     * @generated from protobuf field: string game = 3
     */
    game: string;
    /**
     * @generated from protobuf field: string category = 4
     */
    category: string;
    /**
     * @generated from protobuf field: string startsAt = 5
     */
    startsAt: string;
    /**
     * @generated from protobuf field: string gameId = 6
     */
    gameId: string;
    /**
     * @generated from protobuf field: string categoryId = 7
     */
    categoryId: string;
    /**
     * @generated from protobuf field: string endsAt = 8
     */
    endsAt: string;
    /**
     * @generated from protobuf field: string description = 9
     */
    description: string;
    /**
     * @generated from protobuf field: string rules = 10
     */
    rules: string;
    /**
     * @generated from protobuf field: repeated string authorizedAdminIds = 11
     */
    authorizedAdminIds: string[];
}
/**
 * @generated from protobuf message TournamentUpdateResponse
 */
export interface TournamentUpdateResponse {
    /**
     * @generated from protobuf field: Tournament tournament = 1
     */
    tournament?: Tournament;
}
/**
 * @generated from protobuf message TournamentDeleteRequest
 */
export interface TournamentDeleteRequest {
    /**
     * @generated from protobuf field: string id = 1
     */
    id: string;
}
/**
 * @generated from protobuf message TournamentDeleteResponse
 */
export interface TournamentDeleteResponse {
    /**
     * @generated from protobuf field: bool deleted = 1
     */
    deleted: boolean;
}
/**
 * @generated from protobuf message TournamentCreatedEvent
 */
export interface TournamentCreatedEvent {
    /**
     * @generated from protobuf field: Tournament tournament = 1
     */
    tournament?: Tournament;
}
/**
 * @generated from protobuf message CatalogProposal
 */
export interface CatalogProposal {
    /**
     * @generated from protobuf field: string id = 1
     */
    id: string;
    /**
     * @generated from protobuf field: string gameName = 2
     */
    gameName: string;
    /**
     * @generated from protobuf field: string categoryName = 3
     */
    categoryName: string;
    /**
     * @generated from protobuf field: string description = 4
     */
    description: string;
    /**
     * @generated from protobuf field: string authorId = 5
     */
    authorId: string;
    /**
     * @generated from protobuf field: ProposalStatus status = 6
     */
    status: ProposalStatus;
    /**
     * @generated from protobuf field: string moderatorComment = 7
     */
    moderatorComment: string;
    /**
     * @generated from protobuf field: string createdAt = 8
     */
    createdAt: string;
}
/**
 * @generated from protobuf message ProposalCreateRequest
 */
export interface ProposalCreateRequest {
    /**
     * @generated from protobuf field: string gameName = 1
     */
    gameName: string;
    /**
     * @generated from protobuf field: string categoryName = 2
     */
    categoryName: string;
    /**
     * @generated from protobuf field: string description = 3
     */
    description: string;
}
/**
 * @generated from protobuf message ProposalCreateResponse
 */
export interface ProposalCreateResponse {
    /**
     * @generated from protobuf field: CatalogProposal proposal = 1
     */
    proposal?: CatalogProposal;
}
/**
 * @generated from protobuf message ProposalListRequest
 */
export interface ProposalListRequest {
    /**
     * @generated from protobuf field: ProposalStatus status = 1
     */
    status: ProposalStatus;
}
/**
 * @generated from protobuf message ProposalListResponse
 */
export interface ProposalListResponse {
    /**
     * @generated from protobuf field: repeated CatalogProposal proposals = 1
     */
    proposals: CatalogProposal[];
}
/**
 * @generated from protobuf message ProposalCreatedEvent
 */
export interface ProposalCreatedEvent {
    /**
     * @generated from protobuf field: CatalogProposal proposal = 1
     */
    proposal?: CatalogProposal;
}
/**
 * @generated from protobuf message RunSubmission
 */
export interface RunSubmission {
    /**
     * @generated from protobuf field: string id = 1
     */
    id: string;
    /**
     * @generated from protobuf field: string tournamentId = 2
     */
    tournamentId: string;
    /**
     * @generated from protobuf field: string userId = 3
     */
    userId: string;
    /**
     * @generated from protobuf field: string time = 4
     */
    time: string;
    /**
     * @generated from protobuf field: string videoUrl = 5
     */
    videoUrl: string;
    /**
     * @generated from protobuf field: string status = 6
     */
    status: string;
    /**
     * @generated from protobuf field: string submittedAt = 7
     */
    submittedAt: string;
    /**
     * @generated from protobuf field: string reviewedAt = 8
     */
    reviewedAt: string;
    /**
     * @generated from protobuf field: string reviewerId = 9
     */
    reviewerId: string;
    /**
     * @generated from protobuf field: string moderatorComment = 10
     */
    moderatorComment: string;
}
/**
 * @generated from protobuf message RunSubmitRequest
 */
export interface RunSubmitRequest {
    /**
     * @generated from protobuf field: string tournamentId = 1
     */
    tournamentId: string;
    /**
     * @generated from protobuf field: string time = 2
     */
    time: string;
    /**
     * @generated from protobuf field: string videoUrl = 3
     */
    videoUrl: string;
}
/**
 * @generated from protobuf message RunSubmitResponse
 */
export interface RunSubmitResponse {
    /**
     * @generated from protobuf field: RunSubmission submission = 1
     */
    submission?: RunSubmission;
}
/**
 * @generated from protobuf message RunListRequest
 */
export interface RunListRequest {
    /**
     * @generated from protobuf field: string tournamentId = 1
     */
    tournamentId: string;
}
/**
 * @generated from protobuf message RunListResponse
 */
export interface RunListResponse {
    /**
     * @generated from protobuf field: repeated RunSubmission submissions = 1
     */
    submissions: RunSubmission[];
}
/**
 * @generated from protobuf message RunReviewRequest
 */
export interface RunReviewRequest {
    /**
     * @generated from protobuf field: string submissionId = 1
     */
    submissionId: string;
    /**
     * @generated from protobuf field: bool approved = 2
     */
    approved: boolean;
    /**
     * @generated from protobuf field: string moderatorComment = 3
     */
    moderatorComment: string;
}
/**
 * @generated from protobuf message RunReviewResponse
 */
export interface RunReviewResponse {
    /**
     * @generated from protobuf field: RunSubmission submission = 1
     */
    submission?: RunSubmission;
}
/**
 * @generated from protobuf enum ProposalStatus
 */
export declare enum ProposalStatus {
    /**
     * @generated from protobuf enum value: PROPOSAL_STATUS_UNSPECIFIED = 0;
     */
    PROPOSAL_STATUS_UNSPECIFIED = 0,
    /**
     * @generated from protobuf enum value: PROPOSAL_PENDING = 1;
     */
    PROPOSAL_PENDING = 1,
    /**
     * @generated from protobuf enum value: PROPOSAL_APPROVED = 2;
     */
    PROPOSAL_APPROVED = 2,
    /**
     * @generated from protobuf enum value: PROPOSAL_REJECTED = 3;
     */
    PROPOSAL_REJECTED = 3,
    /**
     * @generated from protobuf enum value: PROPOSAL_NEEDS_INFO = 4;
     */
    PROPOSAL_NEEDS_INFO = 4
}
declare class Game$Type extends MessageType<Game> {
    constructor();
    create(value?: PartialMessage<Game>): Game;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: Game): Game;
    internalBinaryWrite(message: Game, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message Game
 */
export declare const Game: Game$Type;
declare class GameCategory$Type extends MessageType<GameCategory> {
    constructor();
    create(value?: PartialMessage<GameCategory>): GameCategory;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: GameCategory): GameCategory;
    internalBinaryWrite(message: GameCategory, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message GameCategory
 */
export declare const GameCategory: GameCategory$Type;
declare class GameListRequest$Type extends MessageType<GameListRequest> {
    constructor();
    create(value?: PartialMessage<GameListRequest>): GameListRequest;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: GameListRequest): GameListRequest;
    internalBinaryWrite(message: GameListRequest, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message GameListRequest
 */
export declare const GameListRequest: GameListRequest$Type;
declare class GameListResponse$Type extends MessageType<GameListResponse> {
    constructor();
    create(value?: PartialMessage<GameListResponse>): GameListResponse;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: GameListResponse): GameListResponse;
    internalBinaryWrite(message: GameListResponse, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message GameListResponse
 */
export declare const GameListResponse: GameListResponse$Type;
declare class CategoryListRequest$Type extends MessageType<CategoryListRequest> {
    constructor();
    create(value?: PartialMessage<CategoryListRequest>): CategoryListRequest;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: CategoryListRequest): CategoryListRequest;
    internalBinaryWrite(message: CategoryListRequest, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message CategoryListRequest
 */
export declare const CategoryListRequest: CategoryListRequest$Type;
declare class CategoryListResponse$Type extends MessageType<CategoryListResponse> {
    constructor();
    create(value?: PartialMessage<CategoryListResponse>): CategoryListResponse;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: CategoryListResponse): CategoryListResponse;
    internalBinaryWrite(message: CategoryListResponse, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message CategoryListResponse
 */
export declare const CategoryListResponse: CategoryListResponse$Type;
declare class Tournament$Type extends MessageType<Tournament> {
    constructor();
    create(value?: PartialMessage<Tournament>): Tournament;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: Tournament): Tournament;
    internalBinaryWrite(message: Tournament, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message Tournament
 */
export declare const Tournament: Tournament$Type;
declare class TournamentListRequest$Type extends MessageType<TournamentListRequest> {
    constructor();
    create(value?: PartialMessage<TournamentListRequest>): TournamentListRequest;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: TournamentListRequest): TournamentListRequest;
    internalBinaryWrite(message: TournamentListRequest, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message TournamentListRequest
 */
export declare const TournamentListRequest: TournamentListRequest$Type;
declare class TournamentListResponse$Type extends MessageType<TournamentListResponse> {
    constructor();
    create(value?: PartialMessage<TournamentListResponse>): TournamentListResponse;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: TournamentListResponse): TournamentListResponse;
    internalBinaryWrite(message: TournamentListResponse, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message TournamentListResponse
 */
export declare const TournamentListResponse: TournamentListResponse$Type;
declare class TournamentCreateRequest$Type extends MessageType<TournamentCreateRequest> {
    constructor();
    create(value?: PartialMessage<TournamentCreateRequest>): TournamentCreateRequest;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: TournamentCreateRequest): TournamentCreateRequest;
    internalBinaryWrite(message: TournamentCreateRequest, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message TournamentCreateRequest
 */
export declare const TournamentCreateRequest: TournamentCreateRequest$Type;
declare class TournamentCreateResponse$Type extends MessageType<TournamentCreateResponse> {
    constructor();
    create(value?: PartialMessage<TournamentCreateResponse>): TournamentCreateResponse;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: TournamentCreateResponse): TournamentCreateResponse;
    internalBinaryWrite(message: TournamentCreateResponse, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message TournamentCreateResponse
 */
export declare const TournamentCreateResponse: TournamentCreateResponse$Type;
declare class TournamentUpdateRequest$Type extends MessageType<TournamentUpdateRequest> {
    constructor();
    create(value?: PartialMessage<TournamentUpdateRequest>): TournamentUpdateRequest;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: TournamentUpdateRequest): TournamentUpdateRequest;
    internalBinaryWrite(message: TournamentUpdateRequest, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message TournamentUpdateRequest
 */
export declare const TournamentUpdateRequest: TournamentUpdateRequest$Type;
declare class TournamentUpdateResponse$Type extends MessageType<TournamentUpdateResponse> {
    constructor();
    create(value?: PartialMessage<TournamentUpdateResponse>): TournamentUpdateResponse;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: TournamentUpdateResponse): TournamentUpdateResponse;
    internalBinaryWrite(message: TournamentUpdateResponse, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message TournamentUpdateResponse
 */
export declare const TournamentUpdateResponse: TournamentUpdateResponse$Type;
declare class TournamentDeleteRequest$Type extends MessageType<TournamentDeleteRequest> {
    constructor();
    create(value?: PartialMessage<TournamentDeleteRequest>): TournamentDeleteRequest;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: TournamentDeleteRequest): TournamentDeleteRequest;
    internalBinaryWrite(message: TournamentDeleteRequest, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message TournamentDeleteRequest
 */
export declare const TournamentDeleteRequest: TournamentDeleteRequest$Type;
declare class TournamentDeleteResponse$Type extends MessageType<TournamentDeleteResponse> {
    constructor();
    create(value?: PartialMessage<TournamentDeleteResponse>): TournamentDeleteResponse;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: TournamentDeleteResponse): TournamentDeleteResponse;
    internalBinaryWrite(message: TournamentDeleteResponse, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message TournamentDeleteResponse
 */
export declare const TournamentDeleteResponse: TournamentDeleteResponse$Type;
declare class TournamentCreatedEvent$Type extends MessageType<TournamentCreatedEvent> {
    constructor();
    create(value?: PartialMessage<TournamentCreatedEvent>): TournamentCreatedEvent;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: TournamentCreatedEvent): TournamentCreatedEvent;
    internalBinaryWrite(message: TournamentCreatedEvent, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message TournamentCreatedEvent
 */
export declare const TournamentCreatedEvent: TournamentCreatedEvent$Type;
declare class CatalogProposal$Type extends MessageType<CatalogProposal> {
    constructor();
    create(value?: PartialMessage<CatalogProposal>): CatalogProposal;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: CatalogProposal): CatalogProposal;
    internalBinaryWrite(message: CatalogProposal, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message CatalogProposal
 */
export declare const CatalogProposal: CatalogProposal$Type;
declare class ProposalCreateRequest$Type extends MessageType<ProposalCreateRequest> {
    constructor();
    create(value?: PartialMessage<ProposalCreateRequest>): ProposalCreateRequest;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: ProposalCreateRequest): ProposalCreateRequest;
    internalBinaryWrite(message: ProposalCreateRequest, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message ProposalCreateRequest
 */
export declare const ProposalCreateRequest: ProposalCreateRequest$Type;
declare class ProposalCreateResponse$Type extends MessageType<ProposalCreateResponse> {
    constructor();
    create(value?: PartialMessage<ProposalCreateResponse>): ProposalCreateResponse;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: ProposalCreateResponse): ProposalCreateResponse;
    internalBinaryWrite(message: ProposalCreateResponse, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message ProposalCreateResponse
 */
export declare const ProposalCreateResponse: ProposalCreateResponse$Type;
declare class ProposalListRequest$Type extends MessageType<ProposalListRequest> {
    constructor();
    create(value?: PartialMessage<ProposalListRequest>): ProposalListRequest;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: ProposalListRequest): ProposalListRequest;
    internalBinaryWrite(message: ProposalListRequest, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message ProposalListRequest
 */
export declare const ProposalListRequest: ProposalListRequest$Type;
declare class ProposalListResponse$Type extends MessageType<ProposalListResponse> {
    constructor();
    create(value?: PartialMessage<ProposalListResponse>): ProposalListResponse;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: ProposalListResponse): ProposalListResponse;
    internalBinaryWrite(message: ProposalListResponse, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message ProposalListResponse
 */
export declare const ProposalListResponse: ProposalListResponse$Type;
declare class ProposalCreatedEvent$Type extends MessageType<ProposalCreatedEvent> {
    constructor();
    create(value?: PartialMessage<ProposalCreatedEvent>): ProposalCreatedEvent;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: ProposalCreatedEvent): ProposalCreatedEvent;
    internalBinaryWrite(message: ProposalCreatedEvent, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message ProposalCreatedEvent
 */
export declare const ProposalCreatedEvent: ProposalCreatedEvent$Type;
declare class RunSubmission$Type extends MessageType<RunSubmission> {
    constructor();
    create(value?: PartialMessage<RunSubmission>): RunSubmission;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: RunSubmission): RunSubmission;
    internalBinaryWrite(message: RunSubmission, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message RunSubmission
 */
export declare const RunSubmission: RunSubmission$Type;
declare class RunSubmitRequest$Type extends MessageType<RunSubmitRequest> {
    constructor();
    create(value?: PartialMessage<RunSubmitRequest>): RunSubmitRequest;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: RunSubmitRequest): RunSubmitRequest;
    internalBinaryWrite(message: RunSubmitRequest, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message RunSubmitRequest
 */
export declare const RunSubmitRequest: RunSubmitRequest$Type;
declare class RunSubmitResponse$Type extends MessageType<RunSubmitResponse> {
    constructor();
    create(value?: PartialMessage<RunSubmitResponse>): RunSubmitResponse;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: RunSubmitResponse): RunSubmitResponse;
    internalBinaryWrite(message: RunSubmitResponse, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message RunSubmitResponse
 */
export declare const RunSubmitResponse: RunSubmitResponse$Type;
declare class RunListRequest$Type extends MessageType<RunListRequest> {
    constructor();
    create(value?: PartialMessage<RunListRequest>): RunListRequest;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: RunListRequest): RunListRequest;
    internalBinaryWrite(message: RunListRequest, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message RunListRequest
 */
export declare const RunListRequest: RunListRequest$Type;
declare class RunListResponse$Type extends MessageType<RunListResponse> {
    constructor();
    create(value?: PartialMessage<RunListResponse>): RunListResponse;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: RunListResponse): RunListResponse;
    internalBinaryWrite(message: RunListResponse, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message RunListResponse
 */
export declare const RunListResponse: RunListResponse$Type;
declare class RunReviewRequest$Type extends MessageType<RunReviewRequest> {
    constructor();
    create(value?: PartialMessage<RunReviewRequest>): RunReviewRequest;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: RunReviewRequest): RunReviewRequest;
    internalBinaryWrite(message: RunReviewRequest, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message RunReviewRequest
 */
export declare const RunReviewRequest: RunReviewRequest$Type;
declare class RunReviewResponse$Type extends MessageType<RunReviewResponse> {
    constructor();
    create(value?: PartialMessage<RunReviewResponse>): RunReviewResponse;
    internalBinaryRead(reader: IBinaryReader, length: number, options: BinaryReadOptions, target?: RunReviewResponse): RunReviewResponse;
    internalBinaryWrite(message: RunReviewResponse, writer: IBinaryWriter, options: BinaryWriteOptions): IBinaryWriter;
}
/**
 * @generated MessageType for protobuf message RunReviewResponse
 */
export declare const RunReviewResponse: RunReviewResponse$Type;
export {};

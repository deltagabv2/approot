import { Client } from "@rootsdk/server-app";
import { RunSubmitRequest, RunSubmitResponse, RunListRequest, RunListResponse, RunReviewRequest, RunReviewResponse } from "@speedruncompetition/gen-shared";
import { RunServiceBase } from "@speedruncompetition/gen-server";
export declare class RunService extends RunServiceBase {
    submit(request: RunSubmitRequest, client: Client): Promise<RunSubmitResponse>;
    listByTournament(request: RunListRequest, _client: Client): Promise<RunListResponse>;
    listPending(request: RunListRequest, client: Client): Promise<RunListResponse>;
    review(request: RunReviewRequest, client: Client): Promise<RunReviewResponse>;
}
export declare const runService: RunService;

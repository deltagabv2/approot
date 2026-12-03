import { RunSubmission } from "@speedruncompetition/gen-shared";
export declare function listRuns(): Promise<RunSubmission[]>;
export declare function saveRun(submission: RunSubmission): Promise<void>;
export declare function updateRun(updated: RunSubmission): Promise<RunSubmission | null>;

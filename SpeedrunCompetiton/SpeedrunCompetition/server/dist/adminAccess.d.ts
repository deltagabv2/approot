import { Client, RootAppStartState } from "@rootsdk/server-app";
export declare function configureAdminAccess(state: RootAppStartState): void;
export declare function isCommunityAdmin(client: Client): boolean;
export declare function requireAdmin(client: Client): void;
export declare function requireTournamentModerator(client: Client, authorizedAdminIds?: string[]): void;

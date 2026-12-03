import { Client } from "@rootsdk/server-app";
/**
 * The Root community owner is always an administrator.
 * Additional administrators can be selected in the app's Root settings.
 * No community role or server environment variable is required for the owner.
 */
export declare function configureAdminAccess(): Promise<void>;
export declare function isCommunityAdmin(client: Client): Promise<boolean>;
export declare function requireAdmin(client: Client): Promise<void>;
export declare function requireTournamentModerator(client: Client, authorizedAdminIds?: string[]): Promise<void>;

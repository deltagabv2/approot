import { Client, RootAppStartState, UserGuid, CommunityRoleGuid } from "@rootsdk/server-app";

let adminRoleIds = new Set<string>();
let communityMembers: ReadonlyMap<UserGuid, ReadonlySet<CommunityRoleGuid>> = new Map();

export function configureAdminAccess(state: RootAppStartState): void {
  // Configure SPEEDRUN_ADMIN_ROLE_IDS in the server environment with one or
  // more comma-separated Root community role IDs. Fail closed if unset.
  adminRoleIds = new Set(
    (process.env.SPEEDRUN_ADMIN_ROLE_IDS ?? "")
      .split(",")
      .map((id) => id.trim())
      .filter(Boolean),
  );
  communityMembers = state.communityMembers;
}

export function isCommunityAdmin(client: Client): boolean {
  if (adminRoleIds.size === 0) return false;
  const memberRoles = communityMembers.get(client.userId) ?? new Set<string>();
  return [...memberRoles].some((roleId) => adminRoleIds.has(roleId));
}

export function requireAdmin(client: Client): void {
  if (adminRoleIds.size === 0) {
    throw new Error("Accès administrateur non configuré. Définis SPEEDRUN_ADMIN_ROLE_IDS côté serveur.");
  }
  if (!isCommunityAdmin(client)) {
    throw new Error("Cette action est réservée aux administrateurs.");
  }
}

export function requireTournamentModerator(client: Client, authorizedAdminIds: string[] = []): void {
  if (!isCommunityAdmin(client) && !authorizedAdminIds.includes(client.userId)) {
    throw new Error("Cette action est réservée aux modérateurs autorisés de ce tournoi.");
  }
}

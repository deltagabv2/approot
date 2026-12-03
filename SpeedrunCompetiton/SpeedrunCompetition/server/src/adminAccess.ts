import { Client, RootAppStartState } from "@rootsdk/server-app";

let adminRoleIds = new Set<string>();
let communityMembers: ReadonlyMap<string, ReadonlySet<string>> = new Map();

export function configureAdminAccess(state: RootAppStartState): void {
  // Configure SPEEDRUN_ADMIN_ROLE_IDS in the server environment with one or
  // more comma-separated Root community role IDs. Fail closed if unset.
  adminRoleIds = new Set(
    (process.env.SPEEDRUN_ADMIN_ROLE_IDS ?? "")
      .split(",")
      .map((id) => id.trim())
      .filter(Boolean),
  );
  communityMembers = state.communityMembers as ReadonlyMap<string, ReadonlySet<string>>;
}

export function requireAdmin(client: Client): void {
  if (adminRoleIds.size === 0) {
    throw new Error("Accès administrateur non configuré. Définis SPEEDRUN_ADMIN_ROLE_IDS côté serveur.");
  }

  const memberRoles = communityMembers.get(client.userId) ?? new Set<string>();
  const authorized = [...memberRoles].some((roleId) => adminRoleIds.has(roleId));

  if (!authorized) {
    throw new Error("Cette action est réservée aux administrateurs.");
  }
}

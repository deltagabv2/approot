"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.configureAdminAccess = configureAdminAccess;
exports.isCommunityAdmin = isCommunityAdmin;
exports.requireAdmin = requireAdmin;
exports.requireTournamentModerator = requireTournamentModerator;
let adminRoleIds = new Set();
let communityMembers = new Map();
function configureAdminAccess(state) {
    // Configure SPEEDRUN_ADMIN_ROLE_IDS in the server environment with one or
    // more comma-separated Root community role IDs. Fail closed if unset.
    adminRoleIds = new Set((process.env.SPEEDRUN_ADMIN_ROLE_IDS ?? "")
        .split(",")
        .map((id) => id.trim())
        .filter(Boolean));
    communityMembers = state.communityMembers;
}
function isCommunityAdmin(client) {
    if (adminRoleIds.size === 0)
        return false;
    const memberRoles = communityMembers.get(client.userId) ?? new Set();
    return [...memberRoles].some((roleId) => adminRoleIds.has(roleId));
}
function requireAdmin(client) {
    if (adminRoleIds.size === 0) {
        throw new Error("Accès administrateur non configuré. Définis SPEEDRUN_ADMIN_ROLE_IDS côté serveur.");
    }
    if (!isCommunityAdmin(client)) {
        throw new Error("Cette action est réservée aux administrateurs.");
    }
}
function requireTournamentModerator(client, authorizedAdminIds = []) {
    if (!isCommunityAdmin(client) && !authorizedAdminIds.includes(client.userId)) {
        throw new Error("Cette action est réservée aux modérateurs autorisés de ce tournoi.");
    }
}

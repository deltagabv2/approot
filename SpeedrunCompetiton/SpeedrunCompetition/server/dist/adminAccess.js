"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.configureAdminAccess = configureAdminAccess;
exports.isCommunityAdmin = isCommunityAdmin;
exports.requireAdmin = requireAdmin;
exports.requireTournamentModerator = requireTournamentModerator;
const server_app_1 = require("@rootsdk/server-app");
let communityOwnerId;
function readAdmins() {
    return server_app_1.rootServer.globalSettings?.general?.admins;
}
/**
 * The Root community owner is always an administrator.
 * Additional administrators can be selected in the app's Root settings.
 * No community role or server environment variable is required for the owner.
 */
async function configureAdminAccess() {
    const community = await server_app_1.rootServer.community.communities.get();
    communityOwnerId = community.ownerUserId;
    // Keep owner permissions correct if community ownership is transferred.
    server_app_1.rootServer.community.communities.on(server_app_1.CommunityEvent.CommunityEdited, (event) => {
        communityOwnerId = event.ownerUserId;
    });
}
async function isCommunityAdmin(client) {
    if (communityOwnerId && client.userId === communityOwnerId) {
        return true;
    }
    const admins = readAdmins();
    if (!admins)
        return false;
    try {
        return await admins.isMember({ userId: client.userId });
    }
    catch (error) {
        console.error("[adminAccess] Unable to verify app administrator:", error);
        return false;
    }
}
async function requireAdmin(client) {
    if (!(await isCommunityAdmin(client))) {
        throw new Error("Cette action est réservée aux administrateurs de l’application.");
    }
}
async function requireTournamentModerator(client, authorizedAdminIds = []) {
    if (!(await isCommunityAdmin(client)) &&
        !authorizedAdminIds.includes(client.userId)) {
        throw new Error("Cette action est réservée aux modérateurs autorisés de ce tournoi.");
    }
}

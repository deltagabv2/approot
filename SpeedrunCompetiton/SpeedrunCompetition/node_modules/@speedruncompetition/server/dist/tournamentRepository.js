"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listTournaments = listTournaments;
exports.createTournament = createTournament;
exports.updateTournament = updateTournament;
exports.deleteTournament = deleteTournament;
const server_app_1 = require("@rootsdk/server-app");
const STORAGE_KEY = "speedruncompetition:tournaments";
async function listTournaments() {
    console.log("[TournamentRepository] Début lecture DataStore");
    const tournaments = await server_app_1.rootServer.dataStore.appData.get(STORAGE_KEY);
    console.log("[TournamentRepository] Fin lecture DataStore");
    return tournaments ?? [];
}
async function createTournament(tournament) {
    const tournaments = await listTournaments();
    tournaments.unshift(tournament);
    await server_app_1.rootServer.dataStore.appData.set({
        key: STORAGE_KEY,
        value: tournaments,
    });
}
async function updateTournament(updatedTournament) {
    const tournaments = await listTournaments();
    const index = tournaments.findIndex((tournament) => tournament.id === updatedTournament.id);
    if (index === -1)
        return null;
    tournaments[index] = updatedTournament;
    await server_app_1.rootServer.dataStore.appData.set({
        key: STORAGE_KEY,
        value: tournaments,
    });
    return updatedTournament;
}
async function deleteTournament(id) {
    const tournaments = await listTournaments();
    const remaining = tournaments.filter((tournament) => tournament.id !== id);
    if (remaining.length === tournaments.length)
        return false;
    await server_app_1.rootServer.dataStore.appData.set({
        key: STORAGE_KEY,
        value: remaining,
    });
    return true;
}

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listRuns = listRuns;
exports.saveRun = saveRun;
exports.updateRun = updateRun;
const server_app_1 = require("@rootsdk/server-app");
const STORAGE_KEY = "speedruncompetition:runs";
async function listRuns() {
    return (await server_app_1.rootServer.dataStore.appData.get(STORAGE_KEY)) ?? [];
}
async function saveRun(submission) {
    const submissions = await listRuns();
    submissions.unshift(submission);
    await server_app_1.rootServer.dataStore.appData.set({
        key: STORAGE_KEY,
        value: submissions,
    });
}
async function updateRun(updated) {
    const submissions = await listRuns();
    const index = submissions.findIndex((item) => item.id === updated.id);
    if (index < 0)
        return null;
    submissions[index] = updated;
    await server_app_1.rootServer.dataStore.appData.set({
        key: STORAGE_KEY,
        value: submissions,
    });
    return updated;
}

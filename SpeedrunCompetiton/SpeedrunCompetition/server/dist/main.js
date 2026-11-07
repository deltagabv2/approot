"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const server_app_1 = require("@rootsdk/server-app");
const tournamentService_1 = require("./tournamentService");
const catalogService_1 = require("./catalogService");
async function onStarting(_state) {
    server_app_1.rootServer.lifecycle.addService(tournamentService_1.tournamentService);
    server_app_1.rootServer.lifecycle.addService(catalogService_1.catalogService);
}
(async () => {
    await server_app_1.rootServer.lifecycle.start(onStarting);
})();

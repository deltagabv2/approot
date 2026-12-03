
import { rootServer, RootAppStartState } from "@rootsdk/server-app";
import { tournamentService } from "./tournamentService";
import { catalogService } from "./catalogService";
import { configureAdminAccess } from "./adminAccess";

async function onStarting(_state: RootAppStartState) {
  configureAdminAccess(_state);
  rootServer.lifecycle.addService(tournamentService);
  rootServer.lifecycle.addService(catalogService);
}

(async () => {
  await rootServer.lifecycle.start(onStarting);
})();

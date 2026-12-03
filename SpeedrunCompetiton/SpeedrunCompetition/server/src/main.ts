import { rootServer, RootAppStartState } from "@rootsdk/server-app";
import { tournamentService } from "./tournamentService";
import { catalogService } from "./catalogService";
import { configureAdminAccess } from "./adminAccess";
import { runService } from "./runService";

async function onStarting(state: RootAppStartState) {
  await configureAdminAccess(state);
  rootServer.lifecycle.addService(tournamentService);
  rootServer.lifecycle.addService(catalogService);
  rootServer.lifecycle.addService(runService);
}

(async () => {
  await rootServer.lifecycle.start(onStarting);
})();

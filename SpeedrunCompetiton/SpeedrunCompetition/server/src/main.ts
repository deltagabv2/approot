
import { rootServer, RootAppStartState } from "@rootsdk/server-app";
import { tournamentService } from "./tournamentService";
import { catalogService } from "./catalogService";

async function onStarting(_state: RootAppStartState) {
  rootServer.lifecycle.addService(tournamentService);
  rootServer.lifecycle.addService(catalogService);
}

(async () => {
  await rootServer.lifecycle.start(onStarting);
})();

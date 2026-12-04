
import { rootServer } from "@rootsdk/server-app";
import { Tournament } from "@speedruncompetition/gen-shared";

const STORAGE_KEY = "speedruncompetition:tournaments";

export async function listTournaments(): Promise<Tournament[]> {
  console.log("[TournamentRepository] Début lecture DataStore");

  const tournaments =
    await rootServer.dataStore.appData.get<Tournament[]>(STORAGE_KEY);

  console.log("[TournamentRepository] Fin lecture DataStore");

  return tournaments ?? [];
}

export async function createTournament(
  tournament: Tournament,
): Promise<void> {
  const tournaments = await listTournaments();

  tournaments.unshift(tournament);

  await rootServer.dataStore.appData.set<Tournament[]>({
    key: STORAGE_KEY,
    value: tournaments,
  });
}

export async function updateTournament(
  updatedTournament: Tournament,
): Promise<Tournament | null> {
  const tournaments = await listTournaments();
  const index = tournaments.findIndex(
    (tournament) => tournament.id === updatedTournament.id,
  );

  if (index === -1) return null;

  tournaments[index] = updatedTournament;

  await rootServer.dataStore.appData.set<Tournament[]>({
    key: STORAGE_KEY,
    value: tournaments,
  });

  return updatedTournament;
}

export async function deleteTournament(id: string): Promise<boolean> {
  const tournaments = await listTournaments();
  const remaining = tournaments.filter((tournament) => tournament.id !== id);

  if (remaining.length === tournaments.length) return false;

  await rootServer.dataStore.appData.set<Tournament[]>({
    key: STORAGE_KEY,
    value: remaining,
  });

  return true;
}

import { rootServer } from "@rootsdk/server-app";
const STORAGE_KEY = "speedruncompetition:participants";
type ParticipantMap = Record<string, string[]>;
export async function listTournamentParticipants(): Promise<ParticipantMap> {
  return (await rootServer.dataStore.appData.get<ParticipantMap>(STORAGE_KEY)) ?? {};
}
export async function addTournamentParticipant(tournamentId: string, userId: string): Promise<void> {
  const map = await listTournamentParticipants();
  const ids = map[tournamentId] ?? [];
  if (ids.includes(userId)) return;
  map[tournamentId] = [...ids, userId];
  await rootServer.dataStore.appData.set<ParticipantMap>({ key: STORAGE_KEY, value: map });
}

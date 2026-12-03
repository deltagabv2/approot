import { rootServer } from "@rootsdk/server-app";
import { RunSubmission } from "@speedruncompetition/gen-shared";

const STORAGE_KEY = "speedruncompetition:runs";

export async function listRuns(): Promise<RunSubmission[]> {
  return (await rootServer.dataStore.appData.get<RunSubmission[]>(STORAGE_KEY)) ?? [];
}

export async function saveRun(submission: RunSubmission): Promise<void> {
  const submissions = await listRuns();
  submissions.unshift(submission);
  await rootServer.dataStore.appData.set<RunSubmission[]>({
    key: STORAGE_KEY,
    value: submissions,
  });
}

export async function updateRun(updated: RunSubmission): Promise<RunSubmission | null> {
  const submissions = await listRuns();
  const index = submissions.findIndex((item) => item.id === updated.id);
  if (index < 0) return null;
  submissions[index] = updated;
  await rootServer.dataStore.appData.set<RunSubmission[]>({
    key: STORAGE_KEY,
    value: submissions,
  });
  return updated;
}

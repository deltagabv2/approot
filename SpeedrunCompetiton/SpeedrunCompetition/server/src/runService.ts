import { Client } from "@rootsdk/server-app";
import {
  RunSubmission,
  RunSubmitRequest,
  RunSubmitResponse,
  RunListRequest,
  RunListResponse,
  RunReviewRequest,
  RunReviewResponse,
} from "@speedruncompetition/gen-shared";
import { RunServiceBase } from "@speedruncompetition/gen-server";
import { listRuns, saveRun, updateRun } from "./runRepository";
import { listTournaments, updateTournament } from "./tournamentRepository";
import { requireAdmin, requireTournamentModerator } from "./adminAccess";

function isYoutubeUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return ["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be", "youtube-nocookie.com"].includes(url.hostname)
      && url.protocol === "https:";
  } catch {
    return false;
  }
}

function isValidRunTime(value: string): boolean {
  return /^(?:\d{1,3}:)?[0-5]?\d:[0-5]\d(?:\.\d{1,3})?$/.test(value);
}

function runTimeMilliseconds(value: string): number {
  const parts = value.split(":").map(Number);
  const seconds = parts.pop() ?? 0;
  const minutes = parts.pop() ?? 0;
  const hours = parts.pop() ?? 0;
  return ((hours * 60 + minutes) * 60 + seconds) * 1000;
}

export class RunService extends RunServiceBase {
  async submit(request: RunSubmitRequest, client: Client): Promise<RunSubmitResponse> {
    const tournament = (await listTournaments()).find((item) => item.id === request.tournamentId);
    if (!tournament) throw new Error("Tournoi introuvable.");
    if (Date.now() < Date.parse(tournament.startsAt)) throw new Error("Les soumissions ouvriront à la date de début du tournoi.");
    if (tournament.endsAt && Date.now() > Date.parse(tournament.endsAt)) throw new Error("La période de soumission de ce tournoi est terminée.");
    if (!isValidRunTime(request.time)) throw new Error("Format du temps invalide (ex. 12:34.567).");
    if (!isYoutubeUrl(request.videoUrl)) throw new Error("Ajoute un lien vidéo YouTube valide en HTTPS.");

    const submission: RunSubmission = {
      id: crypto.randomUUID(),
      tournamentId: request.tournamentId,
      userId: client.userId,
      time: request.time,
      videoUrl: request.videoUrl,
      status: "pending",
      submittedAt: new Date().toISOString(),
      reviewedAt: "",
      reviewerId: "",
      moderatorComment: "",
    };
    const alreadyEntered = (await listRuns()).some((run) => run.tournamentId === tournament.id && run.userId === client.userId);
    await saveRun(submission);
    if (!alreadyEntered) {
      await updateTournament({ ...tournament, entrants: tournament.entrants + 1 });
    }
    return { submission };
  }

  async listByTournament(request: RunListRequest, _client: Client): Promise<RunListResponse> {
    const approved = (await listRuns()).filter(
      (item) => item.tournamentId === request.tournamentId && item.status === "approved",
    );
    const bestByRunner = new Map<string, RunSubmission>();
    for (const run of approved) {
      const current = bestByRunner.get(run.userId);
      if (!current || runTimeMilliseconds(run.time) < runTimeMilliseconds(current.time)) {
        bestByRunner.set(run.userId, run);
      }
    }
    return {
      submissions: [...bestByRunner.values()].sort(
        (a, b) => runTimeMilliseconds(a.time) - runTimeMilliseconds(b.time),
      ),
    };
  }

  async listPending(request: RunListRequest, client: Client): Promise<RunListResponse> {
    const tournaments = await listTournaments();
    const runs = await listRuns();
    if (!request.tournamentId) {
      await requireAdmin(client);
      return { submissions: runs.filter((item) => item.status === "pending") };
    }
    const tournament = tournaments.find((item) => item.id === request.tournamentId);
    if (!tournament) throw new Error("Tournoi introuvable.");
    await requireTournamentModerator(client, tournament.authorizedAdminIds ?? []);
    return {
      submissions: runs.filter((item) => item.tournamentId === request.tournamentId && item.status === "pending"),
    };
  }

  async review(request: RunReviewRequest, client: Client): Promise<RunReviewResponse> {
    const existing = (await listRuns()).find((item) => item.id === request.submissionId);
    if (!existing) throw new Error("Soumission introuvable.");
    const tournament = (await listTournaments()).find((item) => item.id === existing.tournamentId);
    if (!tournament) throw new Error("Tournoi introuvable.");
    await requireTournamentModerator(client, tournament.authorizedAdminIds ?? []);
    if (existing.status !== "pending") throw new Error("Cette run a déjà été modérée.");

    const updated: RunSubmission = {
      ...existing,
      status: request.approved ? "approved" : "rejected",
      reviewedAt: new Date().toISOString(),
      reviewerId: client.userId,
      moderatorComment: request.moderatorComment.trim(),
    };
    const saved = await updateRun(updated);
    if (!saved) throw new Error("Impossible d’enregistrer la modération.");
    return { submission: saved };
  }
}

export const runService = new RunService();

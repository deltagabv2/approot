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
import { listTournaments } from "./tournamentRepository";
import { requireAdmin } from "./adminAccess";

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

export class RunService extends RunServiceBase {
  async submit(request: RunSubmitRequest, client: Client): Promise<RunSubmitResponse> {
    const tournament = (await listTournaments()).find((item) => item.id === request.tournamentId);
    if (!tournament) throw new Error("Tournoi introuvable.");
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
    await saveRun(submission);
    return { submission };
  }

  async listByTournament(request: RunListRequest, _client: Client): Promise<RunListResponse> {
    return {
      submissions: (await listRuns()).filter(
        (item) => item.tournamentId === request.tournamentId && item.status === "approved",
      ),
    };
  }

  async listPending(request: RunListRequest, client: Client): Promise<RunListResponse> {
    requireAdmin(client);
    return {
      submissions: (await listRuns()).filter(
        (item) => (!request.tournamentId || item.tournamentId === request.tournamentId) && item.status === "pending",
      ),
    };
  }

  async review(request: RunReviewRequest, client: Client): Promise<RunReviewResponse> {
    requireAdmin(client);
    const existing = (await listRuns()).find((item) => item.id === request.submissionId);
    if (!existing) throw new Error("Soumission introuvable.");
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

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runService = exports.RunService = void 0;
const gen_server_1 = require("@speedruncompetition/gen-server");
const runRepository_1 = require("./runRepository");
const tournamentRepository_1 = require("./tournamentRepository");
const adminAccess_1 = require("./adminAccess");
function isYoutubeUrl(value) {
    try {
        const url = new URL(value);
        return ["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be", "youtube-nocookie.com"].includes(url.hostname)
            && url.protocol === "https:";
    }
    catch {
        return false;
    }
}
function isValidRunTime(value) {
    return /^(?:\d{1,3}:)?[0-5]?\d:[0-5]\d(?:\.\d{1,3})?$/.test(value);
}
function runTimeMilliseconds(value) {
    const parts = value.split(":").map(Number);
    const seconds = parts.pop() ?? 0;
    const minutes = parts.pop() ?? 0;
    const hours = parts.pop() ?? 0;
    return ((hours * 60 + minutes) * 60 + seconds) * 1000;
}
class RunService extends gen_server_1.RunServiceBase {
    async submit(request, client) {
        const tournament = (await (0, tournamentRepository_1.listTournaments)()).find((item) => item.id === request.tournamentId);
        if (!tournament)
            throw new Error("Tournoi introuvable.");
        if (Date.now() < Date.parse(tournament.startsAt))
            throw new Error("Les soumissions ouvriront à la date de début du tournoi.");
        if (tournament.endsAt && Date.now() > Date.parse(tournament.endsAt))
            throw new Error("La période de soumission de ce tournoi est terminée.");
        if (!isValidRunTime(request.time))
            throw new Error("Format du temps invalide (ex. 12:34.567).");
        if (!isYoutubeUrl(request.videoUrl))
            throw new Error("Ajoute un lien vidéo YouTube valide en HTTPS.");
        const submission = {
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
        const alreadyEntered = (await (0, runRepository_1.listRuns)()).some((run) => run.tournamentId === tournament.id && run.userId === client.userId);
        await (0, runRepository_1.saveRun)(submission);
        if (!alreadyEntered) {
            await (0, tournamentRepository_1.updateTournament)({ ...tournament, entrants: tournament.entrants + 1 });
        }
        return { submission };
    }
    async listByTournament(request, _client) {
        const approved = (await (0, runRepository_1.listRuns)()).filter((item) => item.tournamentId === request.tournamentId && item.status === "approved");
        const bestByRunner = new Map();
        for (const run of approved) {
            const current = bestByRunner.get(run.userId);
            if (!current || runTimeMilliseconds(run.time) < runTimeMilliseconds(current.time)) {
                bestByRunner.set(run.userId, run);
            }
        }
        return {
            submissions: [...bestByRunner.values()].sort((a, b) => runTimeMilliseconds(a.time) - runTimeMilliseconds(b.time)),
        };
    }
    async listPending(request, client) {
        const tournaments = await (0, tournamentRepository_1.listTournaments)();
        const runs = await (0, runRepository_1.listRuns)();
        if (!request.tournamentId) {
            await (0, adminAccess_1.requireAdmin)(client);
            return { submissions: runs.filter((item) => item.status === "pending") };
        }
        const tournament = tournaments.find((item) => item.id === request.tournamentId);
        if (!tournament)
            throw new Error("Tournoi introuvable.");
        await (0, adminAccess_1.requireTournamentModerator)(client, tournament.authorizedAdminIds ?? []);
        return {
            submissions: runs.filter((item) => item.tournamentId === request.tournamentId && item.status === "pending"),
        };
    }
    async review(request, client) {
        const existing = (await (0, runRepository_1.listRuns)()).find((item) => item.id === request.submissionId);
        if (!existing)
            throw new Error("Soumission introuvable.");
        const tournament = (await (0, tournamentRepository_1.listTournaments)()).find((item) => item.id === existing.tournamentId);
        if (!tournament)
            throw new Error("Tournoi introuvable.");
        await (0, adminAccess_1.requireTournamentModerator)(client, tournament.authorizedAdminIds ?? []);
        if (existing.status !== "pending")
            throw new Error("Cette run a déjà été modérée.");
        const updated = {
            ...existing,
            status: request.approved ? "approved" : "rejected",
            reviewedAt: new Date().toISOString(),
            reviewerId: client.userId,
            moderatorComment: request.moderatorComment.trim(),
        };
        const saved = await (0, runRepository_1.updateRun)(updated);
        if (!saved)
            throw new Error("Impossible d’enregistrer la modération.");
        return { submission: saved };
    }
}
exports.RunService = RunService;
exports.runService = new RunService();

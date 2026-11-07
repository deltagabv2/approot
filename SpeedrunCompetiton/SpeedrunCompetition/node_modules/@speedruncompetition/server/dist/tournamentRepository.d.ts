import { Tournament } from "@speedruncompetition/gen-shared";
export declare function listTournaments(): Promise<Tournament[]>;
export declare function createTournament(tournament: Tournament): Promise<void>;
export declare function updateTournament(updatedTournament: Tournament): Promise<Tournament | null>;
export declare function deleteTournament(id: string): Promise<boolean>;

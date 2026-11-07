import { Game, GameCategory } from "@speedruncompetition/gen-shared";
export declare function listGames(search?: string): Game[];
export declare function listCategories(gameId: string, search?: string): GameCategory[];
export declare function findApprovedCategory(gameId: string, categoryId: string): GameCategory | undefined;

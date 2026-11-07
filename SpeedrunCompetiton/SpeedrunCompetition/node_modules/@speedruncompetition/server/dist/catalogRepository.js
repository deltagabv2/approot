"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listGames = listGames;
exports.listCategories = listCategories;
exports.findApprovedCategory = findApprovedCategory;
const games = [
    {
        id: "minecraft",
        name: "Minecraft",
        description: "Minecraft Java Edition",
        approved: true,
        categories: [
            {
                id: "minecraft-any-percent-glitchless",
                gameId: "minecraft",
                name: "Any% Glitchless",
                description: "Terminer le jeu sans glitches",
                approved: true,
            },
            {
                id: "minecraft-set-seed",
                gameId: "minecraft",
                name: "Set Seed",
                description: "Speedrun avec une graine prédéfinie",
                approved: true,
            },
        ],
    },
    {
        id: "celeste",
        name: "Celeste",
        description: "Plateforme et précision",
        approved: true,
        categories: [
            {
                id: "celeste-any-percent",
                gameId: "celeste",
                name: "Any%",
                description: "Terminer le jeu le plus rapidement possible",
                approved: true,
            },
            {
                id: "celeste-100-percent",
                gameId: "celeste",
                name: "100%",
                description: "Complétion à 100 %",
                approved: true,
            },
        ],
    },
    {
        id: "hollow-knight",
        name: "Hollow Knight",
        description: "Aventure et exploration",
        approved: true,
        categories: [
            {
                id: "hollow-knight-any-percent",
                gameId: "hollow-knight",
                name: "Any%",
                description: "Terminer le jeu le plus rapidement possible",
                approved: true,
            },
            {
                id: "hollow-knight-all-bosses",
                gameId: "hollow-knight",
                name: "All Bosses",
                description: "Vaincre tous les boss requis",
                approved: true,
            },
        ],
    },
];
function listGames(search = "") {
    const query = search.trim().toLowerCase();
    return games
        .filter((game) => game.approved)
        .filter((game) => game.name.toLowerCase().includes(query))
        .map((game) => ({
        ...game,
        categories: [],
    }));
}
function listCategories(gameId, search = "") {
    const query = search.trim().toLowerCase();
    return games
        .find((game) => game.id === gameId && game.approved)
        ?.categories.filter((category) => category.approved &&
        category.name.toLowerCase().includes(query)) ?? [];
}
function findApprovedCategory(gameId, categoryId) {
    return games
        .find((game) => game.id === gameId && game.approved)
        ?.categories.find((category) => category.id === categoryId && category.approved);
}

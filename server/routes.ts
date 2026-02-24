import type { Express } from "express";
import type { Server } from "http";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Simple in-memory storage for the demo
  const episodes = [
    { id: 1, episodeNumber: 1, title: "Chien et Tronçonneuse", videoUrl: "https://video.sibnet.ru/shell.php?videoid=4937378", characters: ["Denji", "Pochita"] },
    { id: 2, episodeNumber: 2, title: "Arrivée à Tokyo", videoUrl: "https://video.sibnet.ru/shell.php?videoid=4946635", characters: ["Denji", "Makima"] },
    { id: 3, episodeNumber: 3, title: "Meowy, la Vie de mon Chat", videoUrl: "https://video.sibnet.ru/shell.php?videoid=4953801", characters: ["Denji", "Power"] },
    { id: 4, episodeNumber: 4, title: "Sauvetage", videoUrl: "https://video.sibnet.ru/shell.php?videoid=4960196", characters: ["Power", "Denji"] },
    { id: 5, episodeNumber: 5, title: "Un Bon Toutou", videoUrl: "https://video.sibnet.ru/shell.php?videoid=4966361", characters: ["Denji", "Power"] },
    { id: 6, episodeNumber: 6, title: "Tue Denji", videoUrl: "https://video.sibnet.ru/shell.php?videoid=4972066", characters: ["Denji", "Power"] },
    { id: 7, episodeNumber: 7, title: "Le Goût du Raisin", videoUrl: "https://video.sibnet.ru/shell.php?videoid=4978094", characters: ["Denji", "Power"] },
    { id: 8, episodeNumber: 8, title: "Des Balles Qui Tuent", videoUrl: "https://video.sibnet.ru/shell.php?videoid=4984679", characters: ["Denji", "Power"] },
    { id: 9, episodeNumber: 9, title: "De Kyoto", videoUrl: "https://video.sibnet.ru/shell.php?videoid=4992301", characters: ["Denji", "Power"] },
    { id: 10, episodeNumber: 10, title: "Une Journée de Brutalité", videoUrl: "https://video.sibnet.ru/shell.php?videoid=4997900", characters: ["Denji", "Power"] },
    { id: 11, episodeNumber: 11, title: "Mission : Viens chez Moi", videoUrl: "https://video.sibnet.ru/shell.php?videoid=5005898", characters: ["Denji", "Power"] },
    { id: 12, episodeNumber: 12, title: "Même les Démons Japonais Pleurent", videoUrl: "https://video.sibnet.ru/shell.php?videoid=5012199", characters: ["Denji", "Power"] }
  ];

  app.get("/api/episodes", (req, res) => {
    res.json(episodes);
  });

  return httpServer;
}

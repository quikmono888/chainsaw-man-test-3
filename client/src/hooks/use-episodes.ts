import { useQuery } from "@tanstack/react-query";
import type { Episode } from "@shared/schema";
import { episodes } from "@/lib/episodes-data";

export function useEpisodes() {
  return useQuery({
    queryKey: ["episodes"],
    queryFn: async () => {
      // Return static data directly
      return episodes as Episode[];
    },
  });
}

export function useEpisode(id: number | null) {
  return useQuery({
    queryKey: ["episode", id],
    queryFn: async () => {
      if (!id) return null;
      const episode = episodes.find(e => e.id === id);
      return (episode || null) as Episode | null;
    },
    enabled: !!id,
  });
}

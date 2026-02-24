import { useQuery } from "@tanstack/react-query";

export function useDemons() {
  return useQuery({
    queryKey: ['/api/demons'],
    queryFn: async () => {
      return [];
    },
  });
}

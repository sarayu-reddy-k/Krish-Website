import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

export function useCrops(season?: string, lang: string = 'en') {
  return useQuery({
    queryKey: [api.crops.list.path, season, lang],
    queryFn: async () => {
      const url = buildUrl(api.crops.list.path);
      const params = new URLSearchParams({ lang });
      if (season) params.append("season", season);

      const res = await fetch(`${url}?${params.toString()}`);
      if (!res.ok) throw new Error("Failed to fetch crops");
      
      return api.crops.list.responses[200].parse(await res.json());
    },
  });
}

export function useCrop(id: number, lang: string = 'en') {
  return useQuery({
    queryKey: [api.crops.get.path, id, lang],
    queryFn: async () => {
      const url = buildUrl(api.crops.get.path, { id });
      const params = new URLSearchParams({ lang });
      
      const res = await fetch(`${url}?${params.toString()}`);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch crop details");
      
      return api.crops.get.responses[200].parse(await res.json());
    },
  });
}

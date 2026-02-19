import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

export function useSchemes(category?: string, lang: string = 'en') {
  return useQuery({
    queryKey: [api.schemes.list.path, category, lang],
    queryFn: async () => {
      const url = buildUrl(api.schemes.list.path);
      const params = new URLSearchParams({ lang });
      if (category) params.append("category", category);

      const res = await fetch(`${url}?${params.toString()}`);
      if (!res.ok) throw new Error("Failed to fetch schemes");
      
      return api.schemes.list.responses[200].parse(await res.json());
    },
  });
}

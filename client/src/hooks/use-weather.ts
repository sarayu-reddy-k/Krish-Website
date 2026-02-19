import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

export function useWeather(lat?: number, lon?: number, lang: string = 'en') {
  return useQuery({
    queryKey: [api.weather.get.path, lat, lon, lang],
    queryFn: async () => {
      if (!lat || !lon) throw new Error("Location required");
      
      const url = buildUrl(api.weather.get.path);
      // Construct query params manually since buildUrl only handles path params
      const queryParams = new URLSearchParams({
        lat: String(lat),
        lon: String(lon),
        lang
      });

      const res = await fetch(`${url}?${queryParams.toString()}`);
      if (!res.ok) throw new Error("Failed to fetch weather");
      
      return api.weather.get.responses[200].parse(await res.json());
    },
    enabled: !!lat && !!lon,
  });
}

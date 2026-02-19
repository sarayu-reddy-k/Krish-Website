import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { z } from "zod";

type SoilAnalysisInput = z.infer<typeof api.soil.analyze.input>;

export function useSoilAnalysis() {
  return useMutation({
    mutationFn: async (data: SoilAnalysisInput) => {
      const res = await fetch(api.soil.analyze.path, {
        method: api.soil.analyze.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Failed to analyze soil data");
      return api.soil.analyze.responses[200].parse(await res.json());
    },
  });
}

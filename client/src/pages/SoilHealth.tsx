import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useSoilAnalysis } from "@/hooks/use-soil";
import { useLanguage } from "@/context/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, FlaskConical, Sprout, ArrowRight } from "lucide-react";
import ReactMarkdown from "react-markdown";

const schema = z.object({
  n: z.coerce.number().min(0, "Nitrogen cannot be negative"),
  p: z.coerce.number().min(0, "Phosphorus cannot be negative"),
  k: z.coerce.number().min(0, "Potassium cannot be negative"),
  ph: z.coerce.number().min(0).max(14, "pH must be between 0 and 14"),
  crop: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function SoilHealth() {
  const { language, t } = useLanguage();
  const { mutate: analyze, isPending, data: result } = useSoilAnalysis();
  
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    analyze({ ...data, lang: language });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="h-16 w-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <FlaskConical className="h-8 w-8 text-amber-700" />
        </div>
        <h1 className="text-3xl font-display font-bold text-primary mb-2">{t("nav.soil")} Analysis</h1>
        <p className="text-muted-foreground text-lg">
          Enter your soil test report values (NPK) to get AI-powered fertilizer recommendations and crop suggestions.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Input Form */}
        <Card className="border-border shadow-lg">
          <CardHeader>
            <CardTitle>Enter Soil Details</CardTitle>
            <CardDescription>All values are required for accurate analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="n" className="text-green-700 font-bold">N (Nitrogen)</Label>
                  <Input id="n" type="number" step="0.1" placeholder="0" {...register("n")} className="bg-green-50/50 border-green-200 focus-visible:ring-green-500" />
                  {errors.n && <p className="text-xs text-red-500">{errors.n.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="p" className="text-blue-700 font-bold">P (Phosphorus)</Label>
                  <Input id="p" type="number" step="0.1" placeholder="0" {...register("p")} className="bg-blue-50/50 border-blue-200 focus-visible:ring-blue-500" />
                  {errors.p && <p className="text-xs text-red-500">{errors.p.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="k" className="text-orange-700 font-bold">K (Potassium)</Label>
                  <Input id="k" type="number" step="0.1" placeholder="0" {...register("k")} className="bg-orange-50/50 border-orange-200 focus-visible:ring-orange-500" />
                  {errors.k && <p className="text-xs text-red-500">{errors.k.message}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="ph">pH Level (0-14)</Label>
                <div className="relative">
                  <Input id="ph" type="number" step="0.1" placeholder="7.0" {...register("ph")} className="pl-10" />
                  <div className="absolute left-3 top-2.5 h-5 w-5 rounded-full bg-gradient-to-r from-red-500 via-green-500 to-blue-500 opacity-50" />
                </div>
                {errors.ph && <p className="text-xs text-red-500">{errors.ph.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="crop">Planned Crop (Optional)</Label>
                <Input id="crop" placeholder="e.g. Wheat, Rice, Cotton" {...register("crop")} />
              </div>

              <Button 
                type="submit" 
                className="w-full h-12 text-lg bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25 rounded-xl transition-all hover:-translate-y-1"
                disabled={isPending}
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Analyzing...
                  </>
                ) : (
                  <>
                    Generate Report <ArrowRight className="ml-2 h-5 w-5" />
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Results Panel */}
        <div className="space-y-6">
          {result ? (
            <Card className="bg-gradient-to-br from-green-50 to-white border-green-100 shadow-xl overflow-hidden">
              <div className="h-2 bg-green-500 w-full" />
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-800">
                  <Sprout className="h-6 w-6" /> Analysis Report
                </CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm md:prose-base prose-green max-w-none text-gray-700 pb-8">
                <ReactMarkdown>{result.markdown}</ReactMarkdown>
              </CardContent>
            </Card>
          ) : (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50/50">
              <FlaskConical className="h-16 w-16 text-gray-300 mb-4" />
              <h3 className="text-lg font-medium text-gray-500">No Analysis Yet</h3>
              <p className="text-gray-400 max-w-xs mx-auto mt-2">
                Fill out the form to receive customized advice for your soil.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

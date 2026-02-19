import { useSchemes } from "@/hooks/use-schemes";
import { useLanguage } from "@/context/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Schemes() {
  const { language, t } = useLanguage();
  const { data: schemes, isLoading } = useSchemes(undefined, language);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-primary">{t("nav.schemes")}</h1>
        <p className="text-muted-foreground">Government support, subsidies, and insurance for farmers.</p>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-40 rounded-2xl bg-gray-100 animate-pulse" />
          ))}
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid gap-6"
        >
          {schemes?.map((scheme) => (
            <Card key={scheme.id} className="overflow-hidden border-l-4 border-l-accent rounded-r-2xl rounded-l-md shadow-sm hover:shadow-md transition-shadow">
              <div className="md:flex">
                <div className="flex-1 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <Badge variant="secondary" className="mb-2 bg-orange-100 text-orange-800 hover:bg-orange-100">
                        {scheme.category}
                      </Badge>
                      <h2 className="text-2xl font-bold text-gray-900">{scheme.title}</h2>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {scheme.description}
                  </p>

                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                      <h4 className="font-semibold text-green-900 mb-2 flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4" /> Benefits
                      </h4>
                      <p className="text-sm text-green-800">{scheme.benefits}</p>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                      <h4 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
                         <CheckCircle2 className="h-4 w-4" /> Eligibility
                      </h4>
                      <p className="text-sm text-blue-800">{scheme.eligibility}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-6 flex flex-col justify-center items-center border-t md:border-t-0 md:border-l border-gray-100 md:w-64 shrink-0">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 h-12 text-lg rounded-xl" onClick={() => window.open(scheme.applicationLink || '#', '_blank')}>
                    Apply Now <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                  <p className="text-xs text-muted-foreground mt-4 text-center px-4">
                    Redirects to official government portal
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </motion.div>
      )}
    </div>
  );
}

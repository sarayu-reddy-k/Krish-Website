import { Button } from "@/components/ui/button";
import { Sprout, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Login() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background">
      {/* Left Panel - Hero */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        className="w-full md:w-1/2 bg-primary p-8 md:p-12 lg:p-16 flex flex-col justify-between text-primary-foreground relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1625246333195-5819acf42449?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80')] opacity-20 bg-cover bg-center" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-8">
            <Sprout className="h-8 w-8 text-accent" />
            <span className="text-2xl font-bold font-display">KrishiSahay</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display leading-tight mb-6">
            Empowering Farmers with AI Technology
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-md">
            Get instant crop advice, weather alerts, and soil health analysis in your local language.
          </p>
        </div>

        <div className="relative z-10 mt-12 md:mt-0">
          <p className="text-sm opacity-70">© 2024 KrishiSahay. All rights reserved.</p>
        </div>
      </motion.div>

      {/* Right Panel - Login CTA */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-white">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-md w-full text-center"
        >
          <div className="h-20 w-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <Sprout className="h-10 w-10 text-primary" />
          </div>
          
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Welcome Back</h2>
          <p className="text-gray-500 mb-8 text-lg">
            Sign in to access your personalized farm dashboard and AI assistant.
          </p>

          <Button 
            className="w-full h-14 text-lg bg-primary hover:bg-primary/90 text-white rounded-xl shadow-xl shadow-primary/20 transition-all hover:scale-[1.02]"
            onClick={() => window.location.href = "/api/login"}
          >
            Login with Replit <ArrowRight className="ml-2 h-5 w-5" />
          </Button>

          <div className="mt-8 text-sm text-gray-400">
            Secure authentication provided by Replit
          </div>
        </motion.div>
      </div>
    </div>
  );
}

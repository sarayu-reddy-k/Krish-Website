import { useState, useEffect } from "react";
import { useVoiceRecorder, useVoiceStream } from "@/replit_integrations/audio";
import { useLanguage } from "@/context/LanguageContext";
import { Mic, Square, Volume2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

export function VoiceAssistant() {
  const { t, language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  
  const recorder = useVoiceRecorder();
  
  // Assuming a conversation ID of 1 for the demo/MVP. 
  // In production, this would be dynamic based on the active chat session.
  const conversationId = 1;

  const stream = useVoiceStream({
    onUserTranscript: (text) => {
      setTranscript(text);
      setIsProcessing(true);
    },
    onTranscript: (_, full) => {
      setTranscript(full);
      setIsProcessing(false);
    },
    onComplete: (full) => {
      setTranscript(full);
      setIsProcessing(false);
    },
    onError: (err) => {
      console.error(err);
      setTranscript("Error: Could not process voice command.");
      setIsProcessing(false);
    }
  });

  const toggleRecording = async () => {
    if (recorder.state === "recording") {
      const blob = await recorder.stopRecording();
      setIsProcessing(true);
      await stream.streamVoiceResponse(
        `/api/conversations/${conversationId}/messages`,
        blob
      );
    } else {
      setTranscript("");
      await recorder.startRecording();
    }
  };

  // Close dialog when clicking outside or pressing escape if needed
  // but Dialog component handles this mostly.

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button 
          className={cn(
            "fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-2xl z-50 transition-all duration-300",
            "bg-accent hover:bg-accent/90 text-white",
            "border-4 border-white/20"
          )}
        >
          <Mic className="h-8 w-8" />
        </Button>
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-md bg-white/95 backdrop-blur-xl border-none shadow-2xl p-0 overflow-hidden">
        <div className="relative flex flex-col items-center justify-center p-8 min-h-[400px]">
          
          {/* Header */}
          <div className="absolute top-4 right-4">
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
              <X className="h-6 w-6 text-muted-foreground" />
            </Button>
          </div>
          
          <h2 className="text-2xl font-display font-bold text-center mb-2 text-primary">
            {t("app.title")} Assistant
          </h2>
          <p className="text-muted-foreground text-center mb-8">
            {language === 'en' ? "Ask about crops, weather, or schemes" : "फसल, मौसम या योजनाओं के बारे में पूछें"}
          </p>

          {/* Visualization Area */}
          <div className="flex-1 w-full flex items-center justify-center mb-8">
            <AnimatePresence mode="wait">
              {recorder.state === "recording" ? (
                <motion.div
                  key="recording"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="relative"
                >
                  <div className="absolute inset-0 bg-red-500/20 rounded-full animate-pulse-ring" />
                  <div className="h-32 w-32 bg-red-500 rounded-full flex items-center justify-center shadow-inner">
                    <Mic className="h-16 w-16 text-white" />
                  </div>
                  <p className="mt-4 text-center font-medium text-red-500 animate-pulse">
                    {t("voice.listening")}
                  </p>
                </motion.div>
              ) : stream.playbackState === "playing" ? (
                 <motion.div
                  key="playing"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="flex flex-col items-center"
                >
                  <div className="h-32 w-32 bg-blue-500 rounded-full flex items-center justify-center shadow-lg mb-4">
                    <Volume2 className="h-16 w-16 text-white animate-pulse" />
                  </div>
                   <p className="text-center font-medium text-blue-600">
                    Speaking...
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="idle"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  onClick={toggleRecording}
                  className="cursor-pointer group"
                >
                  <div className="h-32 w-32 bg-primary rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
                    <Mic className="h-16 w-16 text-white" />
                  </div>
                  <p className="mt-4 text-center font-medium text-primary">
                    {t("voice.tapToSpeak")}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Transcript Area */}
          <div className="w-full bg-secondary/50 rounded-xl p-4 min-h-[80px] text-center">
            {transcript ? (
               <p className="text-lg font-medium text-foreground">
                "{transcript}"
              </p>
            ) : (
              <p className="text-muted-foreground italic">
                ...
              </p>
            )}
          </div>
          
        </div>
      </DialogContent>
    </Dialog>
  );
}

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface VideoPlayerProps {
  url: string;
  title: string;
}

export function VideoPlayer({ url, title }: VideoPlayerProps) {
  const [isLoading, setIsLoading] = useState(true);

  // Reset state when url changes
  useEffect(() => {
    setIsLoading(true);
  }, [url]);

  return (
    <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden border-2 border-border focus-within:border-primary transition-colors duration-300 shadow-xl shadow-black/50 group" style={{ height: "calc(100vh - 250px)", minHeight: "500px" }}>
      
      <AnimatePresence>
        {isLoading && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-card"
          >
            <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4" />
            <p className="text-primary font-display text-xl tracking-widest animate-pulse">CHARGEMENT...</p>
          </motion.div>
        )}
      </AnimatePresence>

      <iframe
        src={url}
        title={title}
        className="absolute inset-0 w-full h-full"
        allowFullScreen
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        onLoad={() => setIsLoading(false)}
      />
    </div>
  );
}

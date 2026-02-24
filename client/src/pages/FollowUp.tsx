import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Play, MessageSquare, Lock, Unlock, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface VideoCardProps {
  vid: {
    title: string;
    chapter: string;
    url: string;
  };
  idx: number;
  onWatched: () => void;
}

function VideoCard({ vid, idx, onWatched }: VideoCardProps) {
  const [showWarning, setShowWarning] = useState(true);
  const [hasWatched, setHasWatched] = useState(false);

  const handleReveal = () => {
    setShowWarning(false);
  };

  const handleWatched = () => {
    setHasWatched(true);
    onWatched();
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.1 }}
      className="bg-card border border-border rounded-xl overflow-hidden shadow-lg"
    >
      <div className="p-4 border-b border-border bg-secondary/20 flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold">{vid.title}</h3>
          <p className="text-muted-foreground">{vid.chapter}</p>
        </div>
        {hasWatched && <div className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">Vu</div>}
      </div>
      <div className="aspect-video bg-black relative">
        <AnimatePresence>
          {showWarning ? (
            <motion.div 
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-10 bg-slate-900/95 flex flex-col items-center justify-center p-6 text-center cursor-pointer group"
              onClick={handleReveal}
            >
              <AlertTriangle className="w-12 h-12 text-yellow-500 mb-4 group-hover:scale-110 transition-transform" />
              <h4 className="text-xl font-bold text-white mb-2">SPOILER WARNING</h4>
              <p className="text-slate-300 text-sm mb-6">
                Cette vidéo contient des spoilers pour le manga.<br/>
                Assurez-vous d'avoir lu jusqu'au <span className="text-yellow-500 font-bold">{vid.chapter}</span>.
              </p>
              <Button variant="outline" className="border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black">
                VOIR LA VIDÉO
              </Button>
            </motion.div>
          ) : (
            <iframe
              src={vid.url}
              className="w-full h-full"
              allowFullScreen
            />
          )}
        </AnimatePresence>
      </div>
      <div className="p-4 flex justify-end">
        <button 
          onClick={handleWatched}
          disabled={hasWatched}
          className={`text-xs px-3 py-1 rounded transition-colors ${hasWatched ? 'bg-muted text-muted-foreground cursor-not-allowed' : 'bg-secondary hover:bg-primary'}`}
        >
          {hasWatched ? "Déjà marqué comme vu" : "Marquer comme vu"}
        </button>
      </div>
    </motion.div>
  );
}

export default function FollowUp() {
  const [unlocked, setUnlocked] = useState(false);
  const [watchedCount, setWatchedCount] = useState(0);
  const totalVideos = 5;

  const handleVideoWatched = () => {
    setWatchedCount(prev => {
      const nextCount = prev + 1;
      if (nextCount >= totalVideos) {
        setUnlocked(true);
      }
      return nextCount;
    });
  };

  const videos = [
    {
      title: "Apparition du Darkness devil",
      chapter: "À partir du chapitre 64",
      url: "https://www.youtube.com/embed/rQGMlCGgSxE"
    },
    {
      title: "Makima :0",
      chapter: "À partir du chapitre 81",
      url: "https://www.youtube.com/embed/KInRa3-4P0U"
    },
    {
      title: "Makima ?",
      chapter: "Chapitre 95",
      url: "https://www.youtube.com/embed/KVS-MPO385A"
    },
    {
      title: "Yoru vs Chainsaw",
      chapter: "Chapitre 128",
      url: "https://www.youtube.com/embed/JrTwLUHOp_U"
    },
    {
      title: "Chainsaw man noir Combat",
      chapter: "À partir du chapitre 178",
      url: "https://www.youtube.com/embed/JrTwLUHOp_U"
    }
  ];

  const communityUrl = "https://discord.gg/chainsawman"; // Replaced with a placeholder as user message was cut off

  return (
    <div className="min-h-screen bg-background text-foreground p-6 pb-24">
      <header className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-display text-primary mb-4">CONTINUER L'AVENTURE</h1>
      </header>

      <main className="max-w-4xl mx-auto space-y-12 pb-20">
        <section className="grid gap-8">
          {videos.map((vid, idx) => (
            <VideoCard 
              key={idx}
              idx={idx}
              vid={vid}
              onWatched={handleVideoWatched}
            />
          ))}
        </section>

        <section className="mt-12 flex flex-col items-center gap-12">
          {/* Read Scans Button */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-2xl"
          >
            <div className="bg-card border-4 border-primary p-8 rounded-3xl neon-box flex flex-col items-center text-center gap-6">
              <h2 className="text-4xl md:text-5xl font-display text-white mb-2">LIRE LES SCANS</h2>
              <div className="bg-destructive/20 border border-destructive px-6 py-3 rounded-full">
                <p className="text-destructive font-bold text-xl uppercase tracking-wider">
                  Commencer au Chapitre 53
                </p>
              </div>
              <a 
                href="https://anime-sama.tv/catalogue/chainsaw-man/scan/vf/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full bg-primary hover:bg-primary/90 text-white text-3xl font-black py-8 rounded-2xl transition-all hover:scale-105 shadow-[0_0_30px_rgba(255,59,59,0.5)] flex items-center justify-center gap-4"
              >
                <ExternalLink className="w-10 h-10" />
                LIRE MAINTENANT
              </a>
            </div>
          </motion.div>

          {/* Discord Club Access */}
          <div className="relative w-full max-w-md">
            <AnimatePresence mode="wait">
              {!unlocked ? (
                <motion.div 
                  key="locked"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-card border-2 border-dashed border-border p-8 rounded-2xl flex flex-col items-center gap-4 cursor-help group"
                  onClick={() => alert("Terminez de regarder les vidéos ci-dessus pour débloquer l'accès !")}
                >
                  <Lock className="w-16 h-16 text-muted-foreground group-hover:text-primary transition-colors animate-pulse" />
                  <p className="text-center text-muted-foreground font-bold">
                    CLUB CHAINSAW MAN (Bloqué)
                  </p>
                  <p className="text-xs text-muted-foreground/60">
                    Progression : {watchedCount}/{totalVideos} vidéos vues
                  </p>
                </motion.div>
              ) : (
                <motion.div 
                  key="unlocked"
                  initial={{ scale: 0.8, rotate: -5, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  transition={{ type: "spring", bounce: 0.5 }}
                  className="bg-primary/10 border-2 border-primary p-8 rounded-2xl flex flex-col items-center gap-6 neon-box"
                >
                  <div className="flex flex-col items-center gap-2">
                    <motion.div
                      initial={{ y: 0 }}
                      animate={{ y: [0, -10, 0] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    >
                      <Unlock className="w-16 h-16 text-primary" />
                    </motion.div>
                    <h3 className="text-2xl font-display text-white">ACCÈS AU CLUB</h3>
                  </div>

                  <div className="bg-yellow-500/10 border border-yellow-500/50 p-4 rounded-lg text-center">
                    <p className="text-yellow-500 text-sm font-bold">
                      ⚠️ Ne cliquez que si vous avez terminé de lire tous les scans !
                    </p>
                  </div>

                  <a 
                    href="https://discord.gg/ZHY577vueW" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 bg-[#5865F2] hover:bg-[#4752C4] text-white px-10 py-5 rounded-full font-bold text-2xl transition-all hover:scale-110 shadow-xl"
                  >
                    <MessageSquare className="w-8 h-8" />
                    REJOINDRE LE CLUB
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>
    </div>
  );
}

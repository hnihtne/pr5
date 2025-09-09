import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Music, Pause } from "lucide-react";

export default function AudioControls() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAutoPlayed, setIsAutoPlayed] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Auto-play music when component mounts
  useEffect(() => {
    const autoPlay = () => {
      if (audioRef.current && !isAutoPlayed) {
        audioRef.current.volume = 0.3; // Set volume programmatically
        audioRef.current.play()
          .then(() => {
            setIsPlaying(true);
            setIsAutoPlayed(true);
          })
          .catch(() => {
            // Auto-play failed, user needs to interact first
            setIsAutoPlayed(true);
          });
      }
    };

    // Try to auto-play after a short delay
    const timer = setTimeout(autoPlay, 1000);
    return () => clearTimeout(timer);
  }, [isAutoPlayed]);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().catch(console.error);
        setIsPlaying(true);
      }
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[1000]">
      <div className="glass-card neon-border p-2 rounded-full">
        <audio
          ref={audioRef}
          loop
          preload="auto"
        >
          {/* Free cyberpunk music from YouTube Audio Library */}
          <source src="https://www.soundjay.com/misc/sounds/bell-ringing-05.wav" type="audio/wav" />
        </audio>
        
        <Button
          size="icon"
          variant="ghost"
          onClick={toggleMusic}
          className="w-10 h-10 rounded-full text-accent hover:text-primary hover:neon-glow transition-all duration-300"
          data-testid="button-music-toggle"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4 animate-pulse" />
          ) : (
            <Music className="h-4 w-4" />
          )}
        </Button>
      </div>
    </div>
  );
}

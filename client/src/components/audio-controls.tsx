import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Music, Pause } from "lucide-react";

export default function AudioControls() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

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
      <div className="glass-card p-2 rounded-full border border-border">
        <audio
          ref={audioRef}
          loop
          preload="none"
        >
          <source src="/audio/background-music.mp3" type="audio/mpeg" />
        </audio>
        
        <Button
          size="icon"
          variant="ghost"
          onClick={toggleMusic}
          className="w-10 h-10 rounded-full text-accent hover:text-accent-foreground transition-colors"
          data-testid="button-music-toggle"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" />
          ) : (
            <Music className="h-4 w-4" />
          )}
        </Button>
      </div>
    </div>
  );
}

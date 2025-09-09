import { useState, useEffect } from "react";

interface TypingTextProps {
  text: string;
  delay?: number;
  speed?: number;
}

export default function TypingText({ text, delay = 0, speed = 100 }: TypingTextProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const startTyping = () => {
      let index = 0;
      const timer = setInterval(() => {
        if (index < text.length) {
          setDisplayedText(text.slice(0, index + 1));
          index++;
        } else {
          clearInterval(timer);
          setIsComplete(true);
          // Hide cursor after 1 second when complete
          setTimeout(() => {
            setShowCursor(false);
          }, 1000);
        }
      }, speed);

      return () => clearInterval(timer);
    };

    const delayTimer = setTimeout(startTyping, delay);
    return () => clearTimeout(delayTimer);
  }, [text, delay, speed]);

  return (
    <span className="text-muted-foreground font-mono">
      <span className="text-accent">&gt;</span> {displayedText}
      {showCursor && (
        <span className="terminal-cursor ml-1 w-2 h-4 inline-block">_</span>
      )}
    </span>
  );
}

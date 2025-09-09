import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import avatarImage from "@assets/259d29fb9c9037193ba1bc013aab7772_1757421296668.jpg";

export default function DiscordCard() {
  const [isAdded, setIsAdded] = useState(false);

  const handleAddDiscord = () => {
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  return (
    <Card className="glass-card neon-border p-6 hover:neon-glow hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500">
      <div className="flex items-center space-x-4 mb-4">
        <div className="w-12 h-12 rounded-full holo-avatar overflow-hidden">
          <img 
            src={avatarImage}
            alt="Discord avatar"
            className="w-full h-full object-cover rounded-full border-2 border-primary/50 transition-transform duration-300 hover:scale-110"
            data-testid="img-discord-avatar"
          />
        </div>
        
        <div className="flex-1">
          <p className="font-semibold text-foreground" data-testid="text-discord-username">
            @frenda3y
          </p>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full" />
            <span className="text-sm text-muted-foreground">Online</span>
          </div>
        </div>
      </div>
      
      <Button 
        className="w-full cyber-button bg-transparent hover:bg-primary text-primary hover:text-primary-foreground font-semibold py-3 px-6 transition-all duration-300 transform hover:scale-105 neon-glow"
        onClick={handleAddDiscord}
        data-testid="button-add-discord"
      >
        {isAdded ? (
          <>
            <Check className="mr-2 h-4 w-4" />
            Added!
          </>
        ) : (
          <>
            <i className="fab fa-discord mr-2" />
            Add on Discord
          </>
        )}
      </Button>
    </Card>
  );
}

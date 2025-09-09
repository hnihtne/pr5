import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function DiscordCard() {
  const [isAdded, setIsAdded] = useState(false);

  const handleAddDiscord = () => {
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  return (
    <Card className="glass-card p-6 hover:bg-card/40 hover:border-primary/30 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
      <div className="flex items-center space-x-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
            alt="Discord avatar"
            className="w-full h-full object-cover rounded-full"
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
        className="w-full ripple bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-accent text-primary-foreground font-semibold py-3 px-6 transition-all duration-300 transform hover:scale-105"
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

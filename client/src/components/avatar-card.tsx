import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import TypingText from "@/components/typing-text";
import avatarImage from "@assets/259d29fb9c9037193ba1bc013aab7772_1757421296668.jpg";

interface SocialLink {
  platform: string;
  icon: string;
  url: string;
  color: string;
}

interface AvatarCardProps {
  socialLinks: SocialLink[];
  onSocialClick: (url: string) => void;
}

export default function AvatarCard({ socialLinks, onSocialClick }: AvatarCardProps) {
  return (
    <Card className="glass-card neon-border p-8 text-center hover:bg-card/40 hover:neon-glow hover:-translate-y-1 hover:shadow-2xl transition-all duration-500">
      <div className="relative w-28 h-28 mx-auto mb-6">
        {/* Square frame around avatar */}
        <div className="absolute -inset-2 border-2 border-primary/30 bg-transparent transform rotate-45 animate-pulse"></div>
        <div className="absolute -inset-1 border border-secondary/20 bg-transparent"></div>
        
        <div className="relative w-full h-full holo-avatar">
          <img 
            src={avatarImage}
            alt="Frenda avatar"
            className="w-full h-full object-cover rounded-full relative z-10 transition-all duration-300 hover:scale-110 hover:rotate-6 border-2 border-primary/50"
            data-testid="img-avatar"
          />
        </div>
      </div>
      
      <h1 className="text-3xl font-bold mb-2 glitch" data-text="frenda">
        <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
          frenda
        </span>
      </h1>
      
      <div className="mb-4 font-mono text-sm h-6">
        <TypingText text="Hello :)" delay={500} speed={150} />
      </div>
      
      <div className="flex justify-center space-x-1 mb-4">
        <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
        <div className="w-2 h-2 bg-secondary rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
        <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
      </div>

      <div className="flex justify-center space-x-4">
        {socialLinks.map((link) => (
          <Button
            key={link.platform}
            size="icon"
            variant="ghost"
            onClick={() => onSocialClick(link.url)}
            className={`w-10 h-10 rounded-full text-muted-foreground hover:${link.color} hover:scale-110 transition-all duration-300 relative overflow-hidden`}
            data-testid={`button-social-${link.platform}`}
          >
            <i className={`${link.icon} text-lg`} />
          </Button>
        ))}
      </div>
    </Card>
  );
}

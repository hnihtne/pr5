import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import TypingText from "@/components/typing-text";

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
    <Card className="glass-card p-8 text-center hover:bg-card/40 hover:border-primary/30 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
      <div className="relative w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden">
        <div className="avatar-glow" />
        <img 
          src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300"
          alt="Frenda avatar"
          className="w-full h-full object-cover rounded-full relative z-10 transition-transform duration-300 hover:scale-110"
          data-testid="img-avatar"
        />
      </div>
      
      <h1 className="text-2xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
        frenda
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

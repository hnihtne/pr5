import { useState, useEffect } from "react";
import CyberpunkBackground from "@/components/cyberpunk-background";
import ParticleSystem from "@/components/particle-system";
import AudioControls from "@/components/audio-controls";
import AvatarCard from "@/components/avatar-card";
import LinkCard from "@/components/link-card";
import DiscordCard from "@/components/discord-card";

interface LinkData {
  id: string;
  title: string;
  url: string;
  icon: string;
  gradient: string;
}

export default function Profile() {
  const [links] = useState<LinkData[]>([
    {
      id: "1",
      title: "Loader",
      url: "https://www.nextudr.me",
      icon: "fas fa-external-link-alt",
      gradient: "from-primary to-secondary"
    },
    {
      id: "2", 
      title: "ChatGL Archive",
      url: "https://archive.chatgl.org",
      icon: "fas fa-archive",
      gradient: "from-secondary to-accent"
    },
    {
      id: "3",
      title: "Another BIO", 
      url: "https://frendalol.sexpage.app",
      icon: "fas fa-code",
      gradient: "from-accent to-primary"
    }
  ]);

  const [socialLinks] = useState([
    { platform: "twitter", icon: "fab fa-twitter", url: "https://twitter.com/frenda", color: "text-primary" },
    { platform: "instagram", icon: "fab fa-instagram", url: "https://instagram.com/frenda", color: "text-accent" },
    { platform: "github", icon: "fab fa-github", url: "https://github.com/frenda", color: "text-secondary" },
    { platform: "website", icon: "fas fa-link", url: "https://frenda.dev", color: "text-primary" }
  ]);

  const handleLinkClick = (url: string) => {
    window.open(url, '_blank');
  };

  const handleSocialClick = (url: string) => {
    window.open(url, '_blank'); 
  };

  return (
    <div className="min-h-screen relative">
      <CyberpunkBackground />
      <ParticleSystem />
      <AudioControls />
      
      <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
        <div className="w-full max-w-md mx-auto space-y-6">
          
          <AvatarCard 
            socialLinks={socialLinks}
            onSocialClick={handleSocialClick}
          />

          <div className="space-y-4">
            {links.map((link) => (
              <LinkCard
                key={link.id}
                title={link.title}
                url={link.url}
                icon={link.icon}
                gradient={link.gradient}
                onClick={() => handleLinkClick(link.url)}
              />
            ))}
          </div>

          <DiscordCard />

          <div className="text-center">
            <p className="text-xs text-muted-foreground font-mono">
              UI/UX Designer | <span className="text-accent">is.bvkt.java</span>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

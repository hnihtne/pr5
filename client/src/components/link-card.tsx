import { Card } from "@/components/ui/card";
import { ChevronRight } from "lucide-react";

interface LinkCardProps {
  title: string;
  url: string;
  icon: string;
  gradient: string;
  onClick: () => void;
}

export default function LinkCard({ title, url, icon, gradient, onClick }: LinkCardProps) {
  return (
    <Card 
      className="glass-card p-4 ripple cursor-pointer hover:bg-card/40 hover:border-primary/30 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 relative overflow-hidden"
      onClick={onClick}
      data-testid={`card-link-${title.toLowerCase().replace(' ', '-')}`}
    >
      <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-primary/20 to-transparent transition-all duration-500 hover:left-[100%]" />
      
      <div className="flex items-center space-x-3 relative z-10">
        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center`}>
          <i className={`${icon} text-primary-foreground text-sm`} />
        </div>
        
        <div className="flex-1">
          <h3 className="font-semibold text-foreground" data-testid={`text-link-title-${title.toLowerCase().replace(' ', '-')}`}>
            {title}
          </h3>
          <p className="text-sm text-muted-foreground font-mono truncate" data-testid={`text-link-url-${title.toLowerCase().replace(' ', '-')}`}>
            {url}
          </p>
        </div>
        
        <ChevronRight className="h-4 w-4 text-muted-foreground" />
      </div>
    </Card>
  );
}

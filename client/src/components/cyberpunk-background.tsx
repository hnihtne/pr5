export default function CyberpunkBackground() {
  return (
    <>
      {/* Base cyberpunk gradient background */}
      <div className="fixed top-0 left-0 w-full h-full z-[-3] bg-black">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-950/30 to-pink-950/30" />
        
        {/* Moving cyber grid */}
        <div className="absolute inset-0 cyber-grid opacity-20" />
        
        {/* Matrix rain effect */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-[10%] w-px h-full bg-gradient-to-b from-primary/0 via-primary/50 to-primary/0 animate-pulse" style={{ animationDelay: '0s' }} />
          <div className="absolute top-0 left-[25%] w-px h-full bg-gradient-to-b from-secondary/0 via-secondary/40 to-secondary/0 animate-pulse" style={{ animationDelay: '0.5s' }} />
          <div className="absolute top-0 left-[40%] w-px h-full bg-gradient-to-b from-accent/0 via-accent/30 to-accent/0 animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-0 left-[60%] w-px h-full bg-gradient-to-b from-primary/0 via-primary/35 to-primary/0 animate-pulse" style={{ animationDelay: '1.5s' }} />
          <div className="absolute top-0 left-[75%] w-px h-full bg-gradient-to-b from-secondary/0 via-secondary/45 to-secondary/0 animate-pulse" style={{ animationDelay: '2s' }} />
          <div className="absolute top-0 left-[90%] w-px h-full bg-gradient-to-b from-accent/0 via-accent/25 to-accent/0 animate-pulse" style={{ animationDelay: '0.3s' }} />
        </div>
        
        {/* Glowing energy orbs */}
        <div className="absolute inset-0">
          <div className="absolute top-[15%] left-[15%] w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-[10%] right-[20%] w-80 h-80 bg-secondary/25 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-[30%] left-[35%] w-72 h-72 bg-accent/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }} />
          <div className="absolute bottom-[20%] right-[15%] w-64 h-64 bg-primary/18 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
        </div>
      </div>

      {/* Cyber circuit patterns */}
      <div 
        className="fixed top-0 left-0 w-full h-full z-[-2] opacity-10"
        style={{
          backgroundImage: `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><defs><pattern id="circuit" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M20 0v8m0 24v8M0 20h8m24 0h8" stroke="%23ff00ff" stroke-width="1" fill="none"/><circle cx="20" cy="20" r="2" fill="%23ff00ff"/></pattern></defs><rect width="200" height="200" fill="url(%23circuit)"/></svg>')`,
          backgroundSize: '200px 200px'
        }}
      />

      {/* Scanlines overlay */}
      <div className="fixed top-0 left-0 w-full h-full z-[-1] scanlines pointer-events-none" />
    </>
  );
}

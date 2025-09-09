export default function CyberpunkBackground() {
  return (
    <>
      {/* Base cyberpunk gradient background */}
      <div className="fixed top-0 left-0 w-full h-full z-[-2]">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-purple-950/20 to-pink-950/20" />
        
        {/* Glowing orbs */}
        <div className="absolute inset-0">
          <div className="absolute top-[20%] left-[20%] w-96 h-96 bg-primary/15 rounded-full blur-3xl" />
          <div className="absolute top-[20%] right-[20%] w-96 h-96 bg-secondary/15 rounded-full blur-3xl" />
          <div className="absolute bottom-[40%] left-[40%] w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        </div>
      </div>

      {/* Industrial texture overlay */}
      <div 
        className="fixed top-0 left-0 w-full h-full z-[-1] opacity-15 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><defs><pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M 10 0 L 0 0 0 10" fill="none" stroke="%23ffffff" stroke-width="0.5" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)"/></svg>')`
        }}
      />
    </>
  );
}

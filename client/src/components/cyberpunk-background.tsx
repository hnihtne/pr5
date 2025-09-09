import bannerImage from "@assets/5b50898d35e4ae15839b0f9d96edd6d8_1757421698913.jpg";

export default function CyberpunkBackground() {
  return (
    <>
      {/* Angel banner background */}
      <div 
        className="fixed top-0 left-0 w-full h-full z-[-4] bg-black"
        style={{
          backgroundImage: `url(${bannerImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />
      
      {/* Dark overlay to maintain readability */}
      <div className="fixed top-0 left-0 w-full h-full z-[-3] bg-black/40" />
      
      {/* Monochrome gradient overlay */}
      <div className="fixed top-0 left-0 w-full h-full z-[-2]">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/50 via-black/60 to-gray-800/40" />
        
        {/* Moving cyber grid - white theme */}
        <div className="absolute inset-0 cyber-grid opacity-15" />
        
        {/* Light rays effect */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-[10%] w-px h-full bg-gradient-to-b from-white/0 via-white/30 to-white/0 animate-pulse" style={{ animationDelay: '0s' }} />
          <div className="absolute top-0 left-[25%] w-px h-full bg-gradient-to-b from-white/0 via-white/20 to-white/0 animate-pulse" style={{ animationDelay: '0.5s' }} />
          <div className="absolute top-0 left-[40%] w-px h-full bg-gradient-to-b from-white/0 via-white/25 to-white/0 animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-0 left-[60%] w-px h-full bg-gradient-to-b from-white/0 via-white/15 to-white/0 animate-pulse" style={{ animationDelay: '1.5s' }} />
          <div className="absolute top-0 left-[75%] w-px h-full bg-gradient-to-b from-white/0 via-white/35 to-white/0 animate-pulse" style={{ animationDelay: '2s' }} />
          <div className="absolute top-0 left-[90%] w-px h-full bg-gradient-to-b from-white/0 via-white/10 to-white/0 animate-pulse" style={{ animationDelay: '0.3s' }} />
        </div>
        
        {/* Glowing white orbs */}
        <div className="absolute inset-0">
          <div className="absolute top-[15%] left-[15%] w-96 h-96 bg-white/8 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-[10%] right-[20%] w-80 h-80 bg-gray-300/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-[30%] left-[35%] w-72 h-72 bg-white/6 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }} />
          <div className="absolute bottom-[20%] right-[15%] w-64 h-64 bg-gray-200/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
        </div>
      </div>

      {/* White circuit patterns */}
      <div 
        className="fixed top-0 left-0 w-full h-full z-[-1] opacity-8"
        style={{
          backgroundImage: `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><defs><pattern id="circuit" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M20 0v8m0 24v8M0 20h8m24 0h8" stroke="%23ffffff" stroke-width="1" fill="none"/><circle cx="20" cy="20" r="2" fill="%23ffffff"/></pattern></defs><rect width="200" height="200" fill="url(%23circuit)"/></svg>')`,
          backgroundSize: '200px 200px'
        }}
      />

      {/* Scanlines overlay */}
      <div className="fixed top-0 left-0 w-full h-full z-[0] scanlines pointer-events-none" />
    </>
  );
}

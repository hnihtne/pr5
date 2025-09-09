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
      <div className="fixed top-0 left-0 w-full h-full z-[-3] bg-black/70" />
    </>
  );
}

import { useEffect, useState } from "react";

export const BinaryRing = () => {
  const [binaryString, setBinaryString] = useState("");

  useEffect(() => {
    // Generate random binary string
    const generateBinary = () => {
      const length = 120;
      let binary = "";
      for (let i = 0; i < length; i++) {
        binary += Math.random() > 0.5 ? "1" : "0";
      }
      return binary;
    };

    setBinaryString(generateBinary());

    // Update binary every 2 seconds
    const interval = setInterval(() => {
      setBinaryString(generateBinary());
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-96 h-96 flex items-center justify-center">
      {/* Outer Ring - Atmosphere */}
      <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-spin-slow">
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 w-3 h-3 bg-primary rounded-full animate-glow"></div>
        <div className="absolute top-1/4 right-0 transform translate-x-2 w-2 h-2 bg-accent rounded-full animate-pulse-red"></div>
      </div>

      {/* Middle Ring - Orbit */}
      <div className="absolute inset-6 rounded-full border border-primary/40 animate-spin-slow" style={{ animationDirection: "reverse", animationDuration: "15s" }}>
        <div className="absolute top-0 right-1/4 w-2 h-2 bg-primary rounded-full animate-pulse-red"></div>
        <div className="absolute bottom-1/4 left-0 transform -translate-x-2 w-1.5 h-1.5 bg-accent rounded-full animate-glow"></div>
      </div>

      {/* Inner Ring - Satellite orbit */}
      <div className="absolute inset-12 rounded-full border border-primary/60 animate-spin-slow" style={{ animationDuration: "8s" }}>
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-2 w-2.5 h-2.5 bg-primary rounded-full animate-glow"></div>
      </div>

      {/* Binary Text Ring - Data streams */}
      <div className="absolute inset-16 rounded-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 rounded-full animate-spin-slow" style={{ animationDuration: "25s" }}>
          {binaryString.split("").map((bit, index) => (
            <span
              key={index}
              className="absolute text-primary/50 text-xs font-mono"
              style={{
                transform: `rotate(${(index * 360) / binaryString.length}deg) translateY(-35px)`,
                transformOrigin: "center 35px",
              }}
            >
              {bit}
            </span>
          ))}
        </div>
      </div>

      {/* Earth Core - Central sphere with continents */}
      <div className="relative w-32 h-32 bg-gradient-to-br from-primary/30 to-accent/30 rounded-full border-2 border-primary/50 flex items-center justify-center backdrop-blur-sm animate-glow overflow-hidden">
        {/* Continental patterns */}
        <div className="absolute inset-2 rounded-full bg-gradient-to-br from-primary/20 to-transparent">
          {/* Continent shapes using CSS */}
          <div className="absolute top-2 left-3 w-4 h-6 bg-primary/40 rounded-full transform rotate-12"></div>
          <div className="absolute top-6 right-2 w-3 h-4 bg-primary/30 rounded-full"></div>
          <div className="absolute bottom-3 left-4 w-5 h-3 bg-primary/35 rounded-full transform -rotate-6"></div>
          <div className="absolute bottom-2 right-3 w-3 h-5 bg-primary/25 rounded-full transform rotate-45"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-primary/60 rounded-full animate-pulse-red"></div>
        </div>
        
        {/* Inner glow */}
        <div className="w-16 h-16 bg-primary/20 rounded-full border border-primary/40 flex items-center justify-center">
          <div className="w-8 h-8 bg-gradient-to-br from-primary/40 to-accent/40 rounded-full animate-pulse-red"></div>
        </div>
      </div>

      {/* Floating Binary Particles - Digital debris */}
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="absolute text-primary/30 text-xs font-mono animate-binary-rain"
          style={{
            left: `${10 + (i * 30)}px`,
            animationDelay: `${i * 0.3}s`,
            animationDuration: `${4 + Math.random() * 3}s`,
          }}
        >
          {Math.random() > 0.5 ? "1" : "0"}
        </div>
      ))}

      {/* Additional orbital elements */}
      <div className="absolute inset-20 rounded-full border border-primary/20 animate-spin-slow" style={{ animationDuration: "30s", animationDirection: "reverse" }}>
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-accent rounded-full animate-pulse-red" style={{ animationDelay: "1s" }}></div>
        <div className="absolute bottom-1/3 right-1/3 w-1 h-1 bg-primary rounded-full animate-pulse-red" style={{ animationDelay: "2s" }}></div>
      </div>
    </div>
  );
};
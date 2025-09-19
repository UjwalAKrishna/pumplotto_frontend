import { useState, useEffect } from 'react';

interface BananaSpinningWheelProps {
  participants: string[];
  isSpinning: boolean;
  onSpinComplete: (winner: string) => void;
  actualWinner?: string | null;
}

const BananaSpinningWheel = ({ participants, isSpinning, onSpinComplete, actualWinner }: BananaSpinningWheelProps) => {
  const [wheelRotation, setWheelRotation] = useState(0);
  const [selectedWinner, setSelectedWinner] = useState<string | null>(null);
  const [selectedNumber, setSelectedNumber] = useState<number | null>(null);
  
  // Always use 10 segments for the wheel
  const wheelNumbers = Array.from({length: 10}, (_, i) => i + 1);
  const segmentAngle = 360 / 10;
  const wheelParticipants = participants.slice(0, 10);

  const spinWheel = () => {
    if (wheelParticipants.length === 0) return;
    
    // Reset previous winner
    setSelectedWinner(null);
    setSelectedNumber(null);
    
    // Play spinning sound
    const spinSound = new Audio('data:audio/wav;base64,UklGRvIGAABXQVZFZm10IBAAAAABAAEAK...');
    spinSound.volume = 0.3;
    spinSound.play().catch(() => {}); // Ignore errors for browsers without audio support
    
    // Much more realistic spin with many rotations
    const spins = Math.floor(Math.random() * 5) + 15; // 15-19 full rotations for long spinning
    const finalAngle = Math.random() * 360;
    const totalRotation = wheelRotation + (spins * 360) + finalAngle;
    
    setWheelRotation(totalRotation);
    
    // Play tick sounds during deceleration
    const tickSound = new Audio('data:audio/wav;base64,UklGRs4BAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0...');
    tickSound.volume = 0.2;
    
    // Add tick sounds during final seconds
    setTimeout(() => tickSound.play().catch(() => {}), 6000);
    setTimeout(() => tickSound.play().catch(() => {}), 6500);
    setTimeout(() => tickSound.play().catch(() => {}), 7000);
    setTimeout(() => tickSound.play().catch(() => {}), 7500);
    
    // Calculate winner based on final angle with realistic timing
    setTimeout(() => {
      const normalizedAngle = (360 - (totalRotation % 360) + 90) % 360;
      const winningNumber = Math.floor(normalizedAngle / segmentAngle) + 1;
      setSelectedNumber(winningNumber);
      
      // Play winner sound
      const winSound = new Audio('data:audio/wav;base64,UklGRsIGAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0...');
      winSound.volume = 0.4;
      winSound.play().catch(() => {});
      
      // Use actual winner from backend, not random selection
      if (actualWinner) {
        console.log('Using actual winner from backend:', actualWinner);
        setSelectedWinner(actualWinner);
        onSpinComplete(actualWinner);
      } else if (wheelParticipants.length > 0) {
        // Fallback to wheel-based selection only if no actual winner provided
        const participantIndex = (winningNumber - 1) % wheelParticipants.length;
        const winner = wheelParticipants[participantIndex];
        setSelectedWinner(winner);
        onSpinComplete(winner);
      }
    }, 8000); // Increased to 8 seconds for much longer spinning
  };

  useEffect(() => {
    if (isSpinning && wheelParticipants.length > 0) {
      spinWheel();
    }
  }, [isSpinning]);

  // Reset winner when actualWinner changes
  useEffect(() => {
    if (actualWinner) {
      console.log('Actual winner received:', actualWinner);
    }
  }, [actualWinner]);

  const truncateAddress = (address: string) => {
    if (address.length <= 8) return address;
    return `${address.slice(0, 4)}...${address.slice(-4)}`;
  };

  const getSegmentColor = (index: number) => {
    // 3 Pastel primary colors
    const colors = [
      '#FFF4B5',   // Pastel banana yellow
      '#FFB5A5',   // Pastel red/orange  
      '#B5D4FF',   // Pastel blue
    ];
    return colors[index % 3];
  };

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Banana Wheel Container */}
      <div className="relative w-80 h-80 mb-4">
        {/* Main Spinning Wheel - SVG Based */}
        <svg 
          className="absolute w-full h-full transition-transform duration-[8000ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{ transform: `rotate(${wheelRotation}deg)` }}
          viewBox="0 0 320 320"
        >
          {/* Inward-pointing pie slices */}
          {wheelNumbers.map((number, index) => {
            const startAngle = (index * segmentAngle) - 90; // -90 to start from top
            const endAngle = ((index + 1) * segmentAngle) - 90;
            const isWinner = selectedNumber === number;
            
            // Convert angles to radians
            const startRad = (startAngle * Math.PI) / 180;
            const endRad = (endAngle * Math.PI) / 180;
            
            // Calculate path coordinates for pie slice
            const centerX = 160;
            const centerY = 160;
            const radius = 150;
            
            const x1 = centerX + radius * Math.cos(startRad);
            const y1 = centerY + radius * Math.sin(startRad);
            const x2 = centerX + radius * Math.cos(endRad);
            const y2 = centerY + radius * Math.sin(endRad);
            
            const largeArcFlag = segmentAngle > 180 ? 1 : 0;
            
            const pathData = `M ${centerX} ${centerY} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;
            
            return (
              <g key={`segment-${number}`}>
                {/* Pie slice */}
                <path
                  d={pathData}
                  fill={getSegmentColor(index)}
                  stroke="white" 
                  strokeWidth="2"
                  className={isWinner ? 'animate-pulse' : ''}
                />
              </g>
            );
          })}
        </svg>
        
        {/* Content overlay for numbers */}
        <div 
          className="absolute w-full h-full transition-transform duration-[8000ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{ transform: `rotate(${wheelRotation}deg)` }}
        >
        {wheelNumbers.map((number, index) => {
          const angle = (index * segmentAngle + segmentAngle/2) - 90; // Center in slice
          const isWinner = selectedNumber === number;
          
          return (
            <div
              key={`content-${number}`}
              className={`absolute w-full h-full ${
                isWinner ? 'animate-pulse' : ''
              }`}
              style={{
                transform: `rotate(${angle}deg)`, // Already centered
              }}
            >
                {/* Number Display - clean and simple */}
                <div
                  className="absolute text-3xl font-black text-gray-900"
                  style={{
                    top: '50px', // Centered better without addresses
                    left: '50%',
                    transform: `translateX(-50%) rotate(90deg)`,
                    transformOrigin: 'center',
                    textShadow: '2px 2px 4px rgba(255,255,255,1), -1px -1px 2px rgba(0,0,0,0.5)',
                    filter: 'drop-shadow(0 0 3px rgba(255,255,255,0.9))',
                  }}
                >
                  {number}
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Unopened Banana Pointer */}
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-20">
          <div className="text-3xl">
            🍌
          </div>
        </div>
      </div>

      {/* Wheel Status */}
      <div className="text-center max-w-sm">
        {wheelParticipants.length === 0 ? (
          <p className="text-muted-foreground text-base font-inter">Add participants to spin!</p>
        ) : isSpinning ? (
          <div className="space-y-2">
            <p className="text-secondary text-xl font-bold font-lucky animate-pulse">🍌 SPINNING 🍌</p>
            <p className="text-sm text-muted-foreground">Finding the lucky banana...</p>
            <div className="text-xs text-muted-foreground mt-2">
              <div className="inline-block animate-spin">⭐</div> This will take about 8 seconds...
            </div>
          </div>
        ) : selectedWinner ? (
          <div className="space-y-3">
            <p className="text-2xl font-bold text-primary font-lucky animate-bounce">🎉 WINNER! 🎉</p>
            <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-xl shadow-xl">
              <p className="text-sm font-semibold opacity-90">Number #{selectedNumber}</p>
              <p className="text-lg font-black font-mono">
                {truncateAddress(selectedWinner)}
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div>
              <span className="text-sm bg-accent/20 text-accent px-3 py-1 rounded-full font-semibold">
                {wheelParticipants.length} Ready
              </span>
            </div>
            <button 
              className="gradient-subtle text-primary border-0 shadow-layered hover:scale-105 transition-all duration-300 px-6 py-3 rounded-lg font-bold text-base font-lucky"
              onClick={spinWheel}
              disabled={wheelParticipants.length === 0}
            >
              🍌 SPIN THE BANANA! 🍌
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BananaSpinningWheel;
import { useState, useEffect } from 'react';
import bananaIcon from '@/assets/banana-mascot.png';

interface NumberedRouletteWheelProps {
  participants: string[];
  isSpinning: boolean;
  onSpinComplete: (winner: string) => void;
}

const NumberedRouletteWheel = ({ participants, isSpinning, onSpinComplete }: NumberedRouletteWheelProps) => {
  const [wheelRotation, setWheelRotation] = useState(0);
  const [selectedNumber, setSelectedNumber] = useState<number | null>(null);
  const [selectedWinner, setSelectedWinner] = useState<string | null>(null);
  
  // Always use 25 segments for the numbered wheel
  const wheelNumbers = Array.from({length: 25}, (_, i) => i + 1);
  const segmentAngle = 360 / 25;
  
  // Take up to 25 participants for mapping to numbers
  const wheelParticipants = participants.slice(0, 25);

  const spinWheel = () => {
    if (wheelParticipants.length === 0) return;
    
    // Casino-style spin with realistic physics
    const spins = Math.floor(Math.random() * 3) + 5; // 5-7 full rotations
    const finalAngle = Math.random() * 360;
    const totalRotation = wheelRotation + (spins * 360) + finalAngle;
    
    setWheelRotation(totalRotation);
    
    // Calculate winning number and participant
    setTimeout(() => {
      const normalizedAngle = (360 - (totalRotation % 360) + 90) % 360; // +90 to align with top
      const winningNumber = Math.floor(normalizedAngle / segmentAngle) + 1;
      setSelectedNumber(winningNumber);
      
      // Map winning number to participant (if available)
      if (wheelParticipants.length > 0) {
        const participantIndex = (winningNumber - 1) % wheelParticipants.length;
        const winner = wheelParticipants[participantIndex];
        setSelectedWinner(winner);
        onSpinComplete(winner);
      }
    }, 4000);
  };

  useEffect(() => {
    if (isSpinning && wheelParticipants.length > 0) {
      spinWheel();
    }
  }, [isSpinning]);

  const truncateAddress = (address: string) => {
    if (address.length <= 8) return address;
    return `${address.slice(0, 4)}...${address.slice(-4)}`;
  };

  const getSegmentColor = (index: number) => {
    // Alternating colors: red, black, green pattern like casino
    const colors = [
      'hsl(0 70% 50%)',    // Red
      'hsl(220 25% 20%)',  // Black/Navy
      'hsl(150 60% 45%)',  // Green
    ];
    return colors[index % 3];
  };

  const getTextColor = (index: number) => {
    return index % 3 === 1 ? 'white' : 'white'; // All white text for visibility
  };

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Casino Wheel Container */}
      <div className="relative w-96 h-96 mb-6">
        {/* Outer Ring with Numbers */}
        <div className="absolute inset-0 rounded-full shadow-premium border-4 border-primary/30 bg-gradient-to-br from-card to-muted overflow-hidden">
          {/* Main Numbered Wheel */}
          <div 
            className={`relative w-full h-full rounded-full transition-transform duration-[4000ms] ease-out`}
            style={{ transform: `rotate(${wheelRotation}deg)` }}
          >
            {/* Number Segments */}
            {wheelNumbers.map((number, index) => {
              const angle = (index * segmentAngle) - 90; // -90 to start from top
              const isWinning = selectedNumber === number;
              
              return (
                <div
                  key={number}
                  className={`absolute w-full h-full ${
                    isWinning ? 'winner-shine' : ''
                  }`}
                  style={{
                    transform: `rotate(${angle}deg)`,
                  }}
                >
                  {/* Segment Background */}
                  <div
                    className="absolute top-0 left-1/2 transform -translate-x-1/2"
                    style={{
                      width: '0',
                      height: '0',
                      borderLeft: '192px solid transparent',
                      borderRight: '192px solid transparent',
                      borderTop: `192px solid ${getSegmentColor(index)}`,
                      clipPath: `polygon(50% 0%, ${50 - (segmentAngle/2) * (50/90)}% 100%, ${50 + (segmentAngle/2) * (50/90)}% 100%)`,
                    }}
                  />
                  
                  {/* Number Display */}
                  <div
                    className="absolute top-8 left-1/2 transform -translate-x-1/2 text-lg font-bold font-nunito"
                    style={{
                      transform: `translateX(-50%) rotate(${90 + segmentAngle/2}deg)`,
                      transformOrigin: 'center',
                      color: getTextColor(index),
                      textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
                    }}
                  >
                    {number}
                  </div>
                  
                  {/* Participant Address (if available) */}
                  {wheelParticipants[(number - 1) % wheelParticipants.length] && (
                    <div
                      className="absolute top-14 left-1/2 transform -translate-x-1/2 text-xs font-semibold opacity-80"
                      style={{
                        transform: `translateX(-50%) rotate(${90 + segmentAngle/2}deg)`,
                        transformOrigin: 'center',
                        color: getTextColor(index),
                        textShadow: '1px 1px 2px rgba(0,0,0,0.8)',
                      }}
                    >
                      {truncateAddress(wheelParticipants[(number - 1) % wheelParticipants.length])}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Center Circle */}
        <div className="absolute top-1/2 left-1/2 w-16 h-16 rounded-full border-4 border-primary/50 transform -translate-x-1/2 -translate-y-1/2 glass-morphism flex items-center justify-center z-10">
          <span className="text-xl">🎰</span>
        </div>
        
        {/* Green Triangle Pointer (like casino) */}
        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 z-20">
          <div 
            className="w-0 h-0 border-l-6 border-r-6 border-b-12 border-transparent border-b-accent shadow-premium"
            style={{
              borderLeftWidth: '12px',
              borderRightWidth: '12px',
              borderBottomWidth: '24px',
              borderBottomColor: 'hsl(var(--accent))',
            }}
          ></div>
        </div>
      </div>

      {/* Wheel Status */}
      <div className="text-center max-w-md">
        {wheelParticipants.length === 0 ? (
          <div className="bg-card/90 rounded-2xl p-4 shadow-premium border border-border/50">
            <p className="text-muted-foreground text-lg font-nunito mb-2">Add participants to spin!</p>
            <p className="text-sm text-muted-foreground">Need at least 1 participant to start</p>
          </div>
        ) : isSpinning ? (
          <div className="bg-card/90 rounded-2xl p-6 shadow-premium border border-border/50 space-y-3">
            <p className="text-secondary text-2xl font-bold font-nunito animate-pulse">🎰 SPINNING 🎰</p>
            <p className="text-sm text-muted-foreground">The wheel is choosing a winner...</p>
            <div className="flex justify-center items-center gap-2">
              <span className="text-xs bg-accent/20 text-accent px-3 py-1 rounded-full">
                {wheelParticipants.length} Participants
              </span>
              <span className="text-xs bg-primary/20 text-primary px-3 py-1 rounded-full">
                25 Numbers
              </span>
            </div>
          </div>
        ) : selectedWinner ? (
          <div className="bg-card/90 rounded-2xl p-6 shadow-winner border border-border/50 space-y-4">
            <div className="space-y-2">
              <p className="text-3xl font-bold text-primary font-nunito">🎉 WINNER! 🎉</p>
              <div className="bg-gradient-premium text-white px-6 py-3 rounded-xl shadow-premium">
                <p className="text-sm font-semibold">Winning Number</p>
                <p className="text-2xl font-bold font-nunito">#{selectedNumber}</p>
              </div>
              <div className="bg-card border-2 border-primary/50 px-4 py-3 rounded-xl shadow-participant">
                <p className="text-sm text-muted-foreground">Winner Address</p>
                <p className="text-lg font-semibold font-mono text-primary">
                  {truncateAddress(selectedWinner)}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-card/90 rounded-2xl p-4 shadow-premium border border-border/50">
              <div className="flex justify-center items-center gap-2 mb-3">
                <span className="text-sm bg-accent/20 text-accent px-3 py-1 rounded-full font-semibold">
                  {wheelParticipants.length} Participants Ready
                </span>
              </div>
              <button 
                className="w-full gradient-premium text-white border-0 shadow-premium hover:scale-105 transition-all duration-300 px-8 py-4 rounded-xl font-bold text-lg font-nunito"
                onClick={spinWheel}
                disabled={wheelParticipants.length === 0}
              >
                🎰 SPIN THE WHEEL 🎰
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NumberedRouletteWheel;
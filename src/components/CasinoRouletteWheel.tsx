import { useState, useEffect } from 'react';
import bananaIcon from '@/assets/banana-mascot.png';

interface CasinoRouletteWheelProps {
  participants: string[];
  isSpinning: boolean;
  onSpinComplete: (winner: string) => void;
}

const CasinoRouletteWheel = ({ participants, isSpinning, onSpinComplete }: CasinoRouletteWheelProps) => {
  const [wheelRotation, setWheelRotation] = useState(0);
  const [bananaRotation, setBananaRotation] = useState(0);
  const [selectedWinner, setSelectedWinner] = useState<string | null>(null);
  
  // Take up to 25 participants for the wheel
  const wheelParticipants = participants.slice(0, 25);
  const segmentAngle = 360 / Math.max(wheelParticipants.length, 1);

  const spinWheel = () => {
    if (wheelParticipants.length === 0) return;
    
    // Casino-style spin with realistic physics
    const wheelSpins = Math.floor(Math.random() * 3) + 4; // 4-6 full rotations
    const wheelFinalAngle = Math.random() * 360;
    const totalWheelRotation = wheelRotation + (wheelSpins * 360) + wheelFinalAngle;
    
    // Banana spins faster and more erratically
    const bananaSpins = Math.floor(Math.random() * 5) + 6; // 6-10 full rotations
    const bananaFinalAngle = Math.random() * 360;
    const totalBananaRotation = bananaRotation + (bananaSpins * 360) + bananaFinalAngle;
    
    setWheelRotation(totalWheelRotation);
    setBananaRotation(totalBananaRotation);
    
    // Calculate winner based on final wheel position
    setTimeout(() => {
      const normalizedAngle = (360 - (totalWheelRotation % 360)) % 360;
      const winnerIndex = Math.floor(normalizedAngle / segmentAngle) % wheelParticipants.length;
      const winner = wheelParticipants[winnerIndex];
      setSelectedWinner(winner);
      onSpinComplete(winner);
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
    const colors = [
      'hsl(45 35% 85%)', // Champagne
      'hsl(350 25% 85%)', // Blush
      'hsl(120 25% 85%)', // Mint
      'hsl(260 25% 85%)', // Lavender
    ];
    return colors[index % colors.length];
  };

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Casino Wheel Container */}
      <div className="relative w-96 h-96 mb-6">
        {/* Outer Ring */}
        <div className="absolute inset-0 rounded-full shadow-premium border-4 border-primary/30 bg-gradient-to-br from-card to-muted"></div>
        
        {/* Main Wheel */}
        <div 
          className={`relative w-full h-full rounded-full transition-transform duration-[4000ms] ease-out shadow-glass`}
          style={{ transform: `rotate(${wheelRotation}deg)` }}
        >
          {/* Wheel Segments */}
          {wheelParticipants.map((participant, index) => {
            const angle = (index * segmentAngle) - 90; // -90 to start from top
            const isWinner = selectedWinner === participant;
            
            return (
              <div
                key={`${participant}-${index}`}
                className={`absolute w-full h-full ${
                  isWinner ? 'winner-shine' : ''
                }`}
                style={{
                  transform: `rotate(${angle}deg)`,
                }}
              >
                {/* Segment Background */}
                <div
                  className="absolute top-0 left-1/2 transform -translate-x-1/2 shadow-participant"
                  style={{
                    width: '0',
                    height: '0',
                    borderLeft: '192px solid transparent',
                    borderRight: '192px solid transparent',
                    borderTop: `192px solid ${getSegmentColor(index)}`,
                    borderRadius: '50% 50% 0 0',
                    clipPath: `polygon(50% 0%, ${50 - (segmentAngle/2) * (50/90)}% 100%, ${50 + (segmentAngle/2) * (50/90)}% 100%)`,
                  }}
                />
                
                {/* Participant Address */}
                <div
                  className="absolute top-12 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-foreground"
                  style={{
                    transform: `translateX(-50%) rotate(${90 + segmentAngle/2}deg)`,
                    transformOrigin: 'center',
                  }}
                >
                  {truncateAddress(participant)}
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Center Circle */}
        <div className="absolute top-1/2 left-1/2 w-20 h-20 rounded-full border-4 border-primary/50 transform -translate-x-1/2 -translate-y-1/2 glass-morphism flex items-center justify-center">
          <span className="text-2xl">🎰</span>
        </div>
        
        {/* Spinning Banana in Center */}
        <div 
          className="absolute top-1/2 left-1/2 w-12 h-12 transition-transform duration-[4000ms] ease-out z-20"
          style={{ 
            transform: `translate(-50%, -50%) rotate(${bananaRotation}deg)`,
          }}
        >
          <img 
            src={bananaIcon} 
            alt="Spinning banana" 
            className="w-full h-full filter drop-shadow-lg"
          />
        </div>
        
        {/* Premium Pointer */}
        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 z-10">
          <div className="w-0 h-0 border-l-4 border-r-4 border-b-8 border-transparent border-b-primary shadow-premium"></div>
        </div>
      </div>

      {/* Wheel Status */}
      <div className="text-center">
        {wheelParticipants.length === 0 ? (
          <p className="text-muted-foreground text-lg font-playfair">Waiting for participants...</p>
        ) : isSpinning ? (
          <div className="space-y-2">
            <p className="text-primary text-xl font-bold font-playfair animate-pulse">🎰 Casino Spin in Progress 🎰</p>
            <p className="text-sm text-muted-foreground">The banana is choosing your winner...</p>
          </div>
        ) : selectedWinner ? (
          <div className="text-center space-y-3">
            <p className="text-3xl font-bold text-primary font-playfair">✨ WINNER ✨</p>
            <div className="bg-gradient-premium text-foreground px-6 py-3 rounded-full shadow-winner glass-morphism">
              <p className="text-lg font-semibold font-mono">
                {truncateAddress(selectedWinner)}
              </p>
            </div>
          </div>
        ) : (
          <button 
            className="gradient-premium text-foreground border-0 shadow-premium hover:scale-105 transition-all duration-300 px-8 py-4 rounded-full font-semibold glass-morphism"
            onClick={spinWheel}
            disabled={wheelParticipants.length === 0}
          >
            🎰 SPIN THE CASINO WHEEL 🎰
          </button>
        )}
      </div>
    </div>
  );
};

export default CasinoRouletteWheel;
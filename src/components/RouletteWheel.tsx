import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import bananaIcon from '@/assets/banana-mascot.png';

interface RouletteWheelProps {
  participants: string[];
  isSpinning: boolean;
  onSpinComplete: (winner: string) => void;
}

const RouletteWheel = ({ participants, isSpinning, onSpinComplete }: RouletteWheelProps) => {
  const [rotation, setRotation] = useState(0);
  const [selectedWinner, setSelectedWinner] = useState<string | null>(null);
  
  // Take up to 25 participants for the wheel
  const wheelParticipants = participants.slice(0, 25);
  const segmentAngle = 360 / Math.max(wheelParticipants.length, 1);

  const spinWheel = () => {
    if (wheelParticipants.length === 0) return;
    
    // Random number of rotations (3-6 full rotations plus random angle)
    const spins = Math.floor(Math.random() * 4) + 3;
    const finalAngle = Math.random() * 360;
    const totalRotation = rotation + (spins * 360) + finalAngle;
    
    setRotation(totalRotation);
    
    // Calculate winner based on final angle
    setTimeout(() => {
      const normalizedAngle = (360 - (totalRotation % 360)) % 360;
      const winnerIndex = Math.floor(normalizedAngle / segmentAngle) % wheelParticipants.length;
      const winner = wheelParticipants[winnerIndex];
      setSelectedWinner(winner);
      onSpinComplete(winner);
    }, 3000);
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

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Wheel Container */}
      <div className="relative w-80 h-80 mb-8">
        {/* Main Wheel */}
        <div 
          className={`relative w-full h-full rounded-full border-8 border-primary shadow-carnival transition-transform duration-[3000ms] ease-out ${
            isSpinning ? 'wheel-spin' : ''
          }`}
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          {/* Wheel Segments */}
          {wheelParticipants.map((participant, index) => {
            const angle = (index * segmentAngle) - 90; // -90 to start from top
            const isWinner = selectedWinner === participant;
            
            return (
              <div
                key={`${participant}-${index}`}
                className={`absolute w-full h-full ${
                  isWinner ? 'winner-glow' : ''
                }`}
                style={{
                  transform: `rotate(${angle}deg)`,
                }}
              >
                {/* Segment Background */}
                <div
                  className={`absolute top-0 left-1/2 w-0 h-0 origin-bottom transform -translate-x-1/2 ${
                    index % 2 === 0 ? 'gradient-primary' : 'gradient-secondary'
                  }`}
                  style={{
                    borderLeft: '160px solid transparent',
                    borderRight: '160px solid transparent',
                    borderTop: `160px solid ${index % 2 === 0 ? 'hsl(51 100% 50%)' : 'hsl(0 85% 55%)'}`,
                    clipPath: `polygon(0 0, 50% 100%, 100% 0)`,
                    height: '160px',
                    width: '320px',
                    marginLeft: '-160px',
                  }}
                />
                
                {/* Participant Address */}
                <div
                  className="absolute top-8 left-1/2 transform -translate-x-1/2 text-xs font-bold text-white rotate-90"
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
          
          {/* Center Circle */}
          <div className="absolute top-1/2 left-1/2 w-16 h-16 bg-card rounded-full border-4 border-primary transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center gradient-carnival">
            <span className="text-white font-bold text-sm">🎪</span>
          </div>
        </div>
        
        {/* Banana Pointer */}
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
          <img 
            src={bananaIcon} 
            alt="Banana pointer" 
            className="w-12 h-12 transform rotate-180"
          />
        </div>
      </div>

      {/* Wheel Status */}
      <div className="text-center">
        {wheelParticipants.length === 0 ? (
          <p className="text-muted-foreground text-lg">Waiting for participants...</p>
        ) : isSpinning ? (
          <p className="text-primary text-xl font-bold animate-pulse">🎡 Spinning the wheel! 🎡</p>
        ) : selectedWinner ? (
          <div className="text-center">
            <p className="text-2xl font-bold text-secondary mb-2">🎉 WINNER! 🎉</p>
            <p className="text-lg font-semibold bg-primary text-primary-foreground px-4 py-2 rounded-full shadow-winner">
              {truncateAddress(selectedWinner)}
            </p>
          </div>
        ) : (
          <Button 
            variant="outline" 
            size="lg" 
            className="gradient-primary text-primary-foreground border-0 shadow-carnival hover:scale-105 transition-transform"
            onClick={spinWheel}
            disabled={wheelParticipants.length === 0}
          >
            🎰 SPIN THE WHEEL! 🎰
          </Button>
        )}
      </div>
    </div>
  );
};

export default RouletteWheel;
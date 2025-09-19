import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Participant {
  address: string;
  timestamp: Date;
  amount: number;
}

interface ParticipantListProps {
  participants: Participant[];
}

const ParticipantList = ({ participants }: ParticipantListProps) => {
  const [animatingParticipants, setAnimatingParticipants] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Animate new participants
    const lastParticipant = participants[participants.length - 1];
    if (lastParticipant) {
      setAnimatingParticipants(prev => new Set([...prev, lastParticipant.address]));
      
      // Remove animation after it completes
      setTimeout(() => {
        setAnimatingParticipants(prev => {
          const newSet = new Set(prev);
          newSet.delete(lastParticipant.address);
          return newSet;
        });
      }, 600);
    }
  }, [participants.length]);

  const truncateAddress = (address: string) => {
    if (address.length <= 12) return address;
    return `${address.slice(0, 6)}...${address.slice(-6)}`;
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="circus-card p-3 lift-hover h-full">
      <div className="text-center mb-2">
        <h3 className="font-bold text-sm font-luckiest text-primary mb-1">PARTICIPANTS</h3>
        <div className="text-xs text-muted-foreground font-inter">
          {participants.length} Active
        </div>
      </div>
      
      <ScrollArea className="h-[320px]">
        {participants.length === 0 ? (
          <div className="text-center text-muted-foreground py-6">
            <div className="text-xl mb-1">🎪</div>
            <div className="text-xs font-inter">Waiting for players...</div>
          </div>
        ) : (
          <div className="space-y-1">
            {participants.slice(-10).map((participant, index) => (
              <div 
                key={`${participant.address}-${participant.timestamp}`} 
                className={`p-2 rounded-lg border-2 border-foreground dopamine-bounce lift-hover ${
                  animatingParticipants.has(participant.address)
                    ? 'bg-primary/20 shadow-button'
                    : 'bg-secondary/10'
                }`}
              >
                <div className="flex justify-between items-center text-xs font-inter">
                  <span className="font-mono text-xs truncate mr-1 font-medium">
                    {truncateAddress(participant.address)}
                  </span>
                  <span className="text-secondary font-bold text-xs">
                    {participant.amount.toFixed(3)} SOL
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  );
};

export default ParticipantList;
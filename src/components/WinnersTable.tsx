import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Winner {
  winner_address: string;
  start_time: string;
  won_at: string;
  total_participants: number;
  shortlist_size: number;
  game_id: number;
  prize_pool: number;
  total_volume: number;
}

interface WinnersTableProps {
  winners: Winner[];
}

const WinnersTable = ({ winners }: WinnersTableProps) => {
  const truncateAddress = (address: string) => {
    if (address.length <= 12) return address;
    return `${address.slice(0, 6)}...${address.slice(-6)}`;
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit'
    });
  };

  return (
    <div className="circus-card p-3 lift-hover h-full">
      <div className="text-center mb-2">
        <h3 className="font-bold text-sm font-luckiest text-primary mb-1">WINNERS</h3>
        <div className="text-xs text-muted-foreground font-inter">
          {winners.length} Total
        </div>
      </div>
      
      <ScrollArea className="h-[320px]">
        {winners.length === 0 ? (
          <div className="text-center text-muted-foreground py-6">
            <div className="text-xl mb-1">👑</div>
            <div className="text-xs font-inter">No winners yet...</div>
          </div>
        ) : (
          <div className="space-y-1">
            {winners.slice(0, 10).map((winner, index) => (
              <div 
                key={`${winner.winner_address}-${winner.game_id}`} 
                className={`p-2 rounded-lg border-2 border-foreground lift-hover ${
                  index === 0 
                    ? 'bg-primary/20 shadow-button confetti-fall' 
                    : 'bg-accent/10'
                }`}
              >
                <div className="text-xs font-inter">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-mono truncate mr-1 font-medium">
                      {truncateAddress(winner.winner_address)}
                    </span>
                    <span className="text-xs bg-primary text-primary-foreground px-1 rounded font-luckiest">
                      #{winner.game_id}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {formatTime(winner.won_at)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {winner.total_participants} players
                  </div>
                  <div className="text-xs font-bold text-green-600">
                    Won: {winner.prize_pool.toFixed(6)} SOL
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  );
};

export default WinnersTable;
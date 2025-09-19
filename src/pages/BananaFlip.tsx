import { useState, useEffect } from 'react';
import { io, Socket } from 'socket.io-client';
import BananaSpinningWheel from '@/components/BananaSpinningWheel';
import ParticipantList from '@/components/ParticipantList';
import WinnersTable from '@/components/WinnersTable';
import CountdownTimer from '@/components/CountdownTimer';
import BananaConfetti from '@/components/BananaConfetti';
import circusBackground from '@/assets/circus-background.jpg';

interface Participant {
  address: string;
  timestamp: Date;
  amount: number;
}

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

interface GameState {
  end_time: string | null;
  participants: { wallet_address: string; sol_amount: number }[];
  current_prize_pool: number;
  current_volume: number;
  recent_winners: Winner[];
}

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';

const BananaFlip = () => {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [winners, setWinners] = useState<Winner[]>([]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [gameEndTime, setGameEndTime] = useState<Date | null>(null);
  const [socket, setSocket] = useState<Socket | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'disconnected'>('connecting');
  const [actualWinner, setActualWinner] = useState<string | null>(null);
  const [currentPrizePool, setCurrentPrizePool] = useState<number>(0);
  const [currentVolume, setCurrentVolume] = useState<number>(0);

  // Fetch initial game state
  const fetchGameState = async () => {
    try {
      const response = await fetch(`${BACKEND_URL}/api/v1/gamestate`);
      if (!response.ok) throw new Error('Failed to fetch game state');
      
      const gameState: GameState = await response.json();
      
      // Set participants (use real SOL amounts)
      const participantList: Participant[] = gameState.participants.map((participant) => ({
        address: participant.wallet_address,
        timestamp: new Date(),
        amount: participant.sol_amount
      }));
      setParticipants(participantList);
      
      // Set prize pool and volume
      setCurrentPrizePool(gameState.current_prize_pool);
      setCurrentVolume(gameState.current_volume);
      
      // Set winners
      setWinners(gameState.recent_winners);
      
      // Set game end time
      if (gameState.end_time) {
        setGameEndTime(new Date(gameState.end_time));
      }
      
      setConnectionStatus('connected');
    } catch (error) {
      console.error('Error fetching game state:', error);
      setConnectionStatus('disconnected');
    }
  };

  // Initialize WebSocket connection
  useEffect(() => {
    const newSocket = io(BACKEND_URL);
    setSocket(newSocket);

    newSocket.on('connect', () => {
      console.log('Connected to backend');
      setConnectionStatus('connected');
      fetchGameState();
    });

    newSocket.on('disconnect', () => {
      console.log('Disconnected from backend');
      setConnectionStatus('disconnected');
    });

    // Listen for new participants
    newSocket.on('new_participant', (data: { wallet_address: string; sol_amount: number }) => {
      const newParticipant: Participant = {
        address: data.wallet_address,
        timestamp: new Date(),
        amount: data.sol_amount
      };
      setParticipants(prev => [...prev, newParticipant]);
      
      // Update prize pool and volume
      setCurrentVolume(prev => prev + data.sol_amount);
      setCurrentPrizePool(prev => prev + (data.sol_amount * 0.001)); // 0.1% of SOL amount
    });

    // Listen for winner declarations
    newSocket.on('winner_declared', (data: { winner: string; shortlist: string[] }) => {
      console.log('Winner declared:', data);
      if (data.winner) {
        // Set the actual winner from backend
        setActualWinner(data.winner);
        setIsSpinning(true);
        
        // The spinning wheel will handle the timing and show the correct winner
        // After 8 seconds (spin duration), show confetti and reset
        setTimeout(() => {
          setShowConfetti(true);
          setIsSpinning(false);
        }, 8000);

        // Hide confetti and reset for next game
        setTimeout(() => {
          setShowConfetti(false);
          setParticipants([]);
          setActualWinner(null);
          fetchGameState(); // Refresh game state for new game
        }, 13000); // 8s spin + 5s confetti
      }
    });

    // Listen for new game started
    newSocket.on('new_game_started', (data: { end_time: string }) => {
      console.log('New game started:', data);
      setGameEndTime(new Date(data.end_time));
      setParticipants([]);
      setIsSpinning(false);
      setShowConfetti(false);
      setActualWinner(null);
      setCurrentPrizePool(0);
      setCurrentVolume(0);
    });

    return () => {
      newSocket.close();
    };
  }, []);

  const handleSpinComplete = (winner: string) => {
    // Spin complete is now handled by WebSocket events from backend
    // This function is kept for wheel animation compatibility
  };

  return (
    <div className="h-screen gradient-bg overflow-hidden">
      {/* Single Page Layout - No Scrolling */}
      <div className="max-w-7xl mx-auto h-full flex flex-col p-4">
        {/* Compact Header */}
        <div className="text-center py-2">
          <h1 className="text-6xl md:text-7xl font-black font-luckiest tracking-wider text-foreground animate-bounce hover:scale-110 transition-transform duration-300 drop-shadow-lg">
            BANANA FLIP
            <span className="text-4xl ml-2 animate-pulse">🍌</span>
          </h1>
          {/* Connection Status */}
          <div className="text-xs mt-1">
            <span className={`inline-block w-2 h-2 rounded-full mr-1 ${
              connectionStatus === 'connected' ? 'bg-green-500' : 
              connectionStatus === 'connecting' ? 'bg-yellow-500' : 'bg-red-500'
            }`}></span>
            {connectionStatus === 'connected' ? 'Live' : 
             connectionStatus === 'connecting' ? 'Connecting...' : 'Disconnected'}
          </div>
        </div>

        {/* Main Content Card - Optimized for Single View */}
        <div className="flex-1 flex items-center justify-center min-h-0">
          <div className="main-card w-full max-w-6xl h-full max-h-[600px] overflow-hidden">
            
            {/* Compact Timer and Prize Pool */}
            <div className="mb-2 flex justify-center gap-4">
              <CountdownTimer 
                endTime={gameEndTime}
              />
              <div className="circus-card p-2 text-center lift-hover max-w-xs">
                <h3 className="text-sm font-bold font-luckiest text-primary mb-1">PRIZE POOL</h3>
                <div className="text-xl font-black font-luckiest text-secondary mb-1">
                  {currentPrizePool.toFixed(6)} SOL
                </div>
                <div className="text-xs text-muted-foreground font-inter">
                  Volume: {currentVolume.toFixed(3)} SOL
                </div>
              </div>
            </div>

            {/* Three-Column Compact Layout */}
            <div className="grid grid-cols-12 gap-4 h-[420px]">
              {/* Left - Participants */}
              <div className="col-span-3">
                <ParticipantList participants={participants} />
              </div>

              {/* Center - Wheel */}
              <div className="col-span-6 flex items-center justify-center">
                <div className="circus-card p-4 rounded-xl lift-hover">
              <BananaSpinningWheel
                participants={participants.map(p => p.address)}
                isSpinning={isSpinning}
                onSpinComplete={handleSpinComplete}
                actualWinner={actualWinner}
              />
                </div>
              </div>

              {/* Right - Winners */}
              <div className="col-span-3">
                <WinnersTable winners={winners} />
              </div>
            </div>

            {/* Compact Footer */}
            <div className="pt-3 text-center border-t border-foreground/20">
              <div className="flex justify-center gap-6 text-xs font-luckiest text-foreground">
                <span>{participants.length} Active</span>
                <span>{winners.length} Winners (24h)</span>
                <span>Status: {isSpinning ? 'Drawing...' : 'Active'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Confetti Effect */}
      <BananaConfetti isActive={showConfetti} />
    </div>
  );
};

export default BananaFlip;
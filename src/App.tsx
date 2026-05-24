import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import RoadSection from './components/RoadSection';
import WinnerModal from './components/WinnerModal';
import { knives } from './content/Content';

const KNIFE_ANGLES: Record<number, number> = {
  1: 303.7,
  2: 56.3,
  3: 270,
  4: 90,
  5: 236.3,
  6: 123.7,
};

function App() {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [winnerId, setWinnerId] = useState<number | null>(null);
  const [pendingWinnerId, setPendingWinnerId] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);

  const handleClick = () => {
    if (isSpinning) return;

    setShowModal(false);
    setWinnerId(null);

    const newWinnerId = Math.floor(Math.random() * 6) + 1;
    const winnerAngle = KNIFE_ANGLES[newWinnerId];

    const currentEffective = ((rotation % 360) + 360) % 360;
    const desiredEffective = (360 - winnerAngle) % 360;
    let delta = desiredEffective - currentEffective;
    if (delta < 0) delta += 360;

    const totalDelta = 4 * 360 + delta;

    setRotation((prev) => prev + totalDelta);
    setPendingWinnerId(newWinnerId);
    setIsSpinning(true);
  };

  const onTransitionEnd = () => {
    setIsSpinning(false);
    setWinnerId(pendingWinnerId);
    setShowModal(true);
  };

  const winner = winnerId ? knives.find((k) => k.id === winnerId) : null;

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-6">
        <div className="text-white text-2xl font-bold flex flex-col items-center gap-4">
          <button
            disabled={isSpinning}
            className="bg-blue-500 text-white px-6 py-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-600 transition-colors"
            onClick={handleClick}
          >
            {isSpinning ? 'Айналуда...' : 'Бұрау'}
          </button>
          <ArrowDown />
          <RoadSection
            choicedId={winnerId ?? 0}
            rotation={rotation}
            onTransitionEnd={onTransitionEnd}
          />
        </div>
      </div>

      {showModal && winner && (
        <WinnerModal
          name={winner.name}
          icon={winner.icon}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}

export default App;

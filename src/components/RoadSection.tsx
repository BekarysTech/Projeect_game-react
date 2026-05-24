import { knives } from "../content/Content";

interface RoadSectionProps {
    choicedId: number,
    rotation: number,
    onTransitionEnd?: () => void,
}

function RoadSection({ choicedId, rotation, onTransitionEnd }: RoadSectionProps) {

    return (
        <div
            className="w-[400px] h-[400px] grid grid-cols-2 bg-black rounded-full overflow-hidden"
            style={{
                transform: `rotate(${rotation}deg)`,
                transition: 'transform 3s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            onTransitionEnd={onTransitionEnd}
        >
            {knives.map((n) =>
                <div key={n.id} className={`flex items-center justify-center ${choicedId === n.id ? 'bg-blue-500' : 'bg-slate-300 border border-cyan-700'}`}>
                    <p className="text-red-500 text-sm font-bold">{n.name}</p>
                    {n.icon}
                </div>
            )}
        </div>
    );
}

export default RoadSection;

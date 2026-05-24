interface WinnerModalProps {
    name: string;
    icon: string;
    onClose: () => void;
}

function WinnerModal({ name, icon, onClose }: WinnerModalProps) {
    return (
        <div
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
            style={{ animation: 'overlayFade 0.25s ease-out' }}
            onClick={onClose}
        >
            <div
                className="bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center"
                style={{ animation: 'modalPop 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="text-2xl font-bold text-white/90 mb-1">🎉 Құттықтаймыз!</div>
                <div className="text-sm text-white/70 mb-4">Сіз ұтып алдыңыз</div>

                <div className="bg-white/20 rounded-2xl py-6 mb-6 backdrop-blur-sm">
                    <div className="text-7xl mb-3">{icon}</div>
                    <div className="text-2xl font-extrabold text-white">{name}</div>
                </div>

                <button
                    className="w-full bg-white text-black px-6 py-3 rounded-xl font-bold hover:scale-105 active:scale-95 transition-transform shadow-lg"
                    onClick={onClose}
                >
                    Жабу
                </button>
            </div>
        </div>
    );
}

export default WinnerModal;

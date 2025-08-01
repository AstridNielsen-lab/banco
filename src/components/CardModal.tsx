import React from 'react';
import { X, Zap, AlertTriangle } from 'lucide-react';
import { useGame } from '../contexts/GameContext';

export default function CardModal() {
  const { gameState, dispatch } = useGame();
  const { showCardModal, currentCard } = gameState;

  if (!showCardModal || !currentCard) return null;

  const handleClose = () => {
    dispatch({ type: 'CLOSE_CARD_MODAL' });
  };

  const isInnovation = currentCard.type === 'innovation';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 card-modal">
      <div className="max-w-md w-full">
        <div className={`rounded-2xl p-8 shadow-2xl border-2 ${
          isInnovation 
            ? 'bg-gradient-to-br from-blue-900 to-blue-800 border-blue-400' 
            : 'bg-gradient-to-br from-red-900 to-red-800 border-red-400'
        }`}>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              {isInnovation ? (
                <Zap className="w-8 h-8 text-blue-300" />
              ) : (
                <AlertTriangle className="w-8 h-8 text-red-300" />
              )}
              <h3 className={`text-xl font-bold ${isInnovation ? 'text-blue-100' : 'text-red-100'}`}>
                {isInnovation ? 'Inovação!' : 'Crise!'}
              </h3>
            </div>
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <div className="text-center mb-6">
            <h4 className="text-2xl font-bold text-white mb-3">
              {currentCard.title}
            </h4>
            <p className="text-gray-200 text-lg mb-4">
              {currentCard.description}
            </p>
            <div className={`p-4 rounded-xl ${
              isInnovation ? 'bg-blue-800/50' : 'bg-red-800/50'
            }`}>
              <p className="text-white font-semibold">
                {currentCard.effect.description}
              </p>
            </div>
          </div>
          
          <button
            onClick={handleClose}
            className={`w-full py-4 rounded-xl font-bold text-white transition-all ${
              isInnovation
                ? 'bg-blue-600 hover:bg-blue-700'
                : 'bg-red-600 hover:bg-red-700'
            }`}
          >
            Continuar
          </button>
        </div>
      </div>
    </div>
  );
}
import React from 'react';
import { Globe, Zap, Leaf, TrendingUp, Building } from 'lucide-react';
import { useGame } from '../contexts/GameContext';

export default function GameHeader() {
  const { gameState } = useGame();

  return (
    <div className="glass-effect rounded-xl p-6 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <Globe className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Brasil 2050</h1>
            <p className="text-gray-300">Metrópoles do Futuro</p>
          </div>
        </div>
        
        <div className="flex items-center gap-6 text-sm">
          <div className="text-center">
            <p className="text-gray-400">Rodada</p>
            <p className="text-white font-bold text-lg">{gameState.round}</p>
          </div>
          <div className="text-center">
            <p className="text-gray-400">Jogadores</p>
            <p className="text-white font-bold text-lg">{gameState.players.length}</p>
          </div>
        </div>
      </div>
      
      <div className="mt-4 grid grid-cols-4 gap-4">
        <div className="text-center p-3 bg-green-900/30 rounded-lg border border-green-500/30">
          <Leaf className="w-6 h-6 text-green-400 mx-auto mb-1" />
          <p className="text-xs text-green-300 font-semibold">Sustentabilidade</p>
        </div>
        <div className="text-center p-3 bg-blue-900/30 rounded-lg border border-blue-500/30">
          <Zap className="w-6 h-6 text-blue-400 mx-auto mb-1" />
          <p className="text-xs text-blue-300 font-semibold">Tecnologia</p>
        </div>
        <div className="text-center p-3 bg-orange-900/30 rounded-lg border border-orange-500/30">
          <TrendingUp className="w-6 h-6 text-orange-400 mx-auto mb-1" />
          <p className="text-xs text-orange-300 font-semibold">Investimento</p>
        </div>
        <div className="text-center p-3 bg-purple-900/30 rounded-lg border border-purple-500/30">
          <Building className="w-6 h-6 text-purple-400 mx-auto mb-1" />
          <p className="text-xs text-purple-300 font-semibold">Urbanismo</p>
        </div>
      </div>
    </div>
  );
}
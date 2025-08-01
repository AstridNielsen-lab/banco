import React from 'react';
import { useGame } from '../contexts/GameContext';
import { Coins, Building, Crown, Users } from 'lucide-react';

export default function PlayerPanel() {
  const { gameState, currentPlayer, endTurn } = useGame();
  const { players, properties } = gameState;

  const getPlayerProperties = (playerId: string) => {
    return properties.filter(p => p.ownerId === playerId);
  };

  const getPlayerNetWorth = (player: any) => {
    const playerProperties = getPlayerProperties(player.id);
    const propertyValue = playerProperties.reduce((sum, prop) => sum + prop.price + (prop.buildings * prop.buildingCost), 0);
    return player.money + propertyValue;
  };

  return (
    <div className="space-y-6">
      {/* Current Player */}
      <div className="glass-effect rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Crown className="w-5 h-5 text-yellow-400" />
          Jogador Atual
        </h3>
        
        <div className="bg-gray-800/50 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-3">
            <div 
              className="w-8 h-8 rounded-full"
              style={{ backgroundColor: currentPlayer.color }}
            />
            <div>
              <h4 className="font-bold text-white">{currentPlayer.name}</h4>
              <p className="text-sm text-gray-400 capitalize">{currentPlayer.character}</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-gray-300 flex items-center gap-1">
                <Coins className="w-4 h-4" />
                Créditos:
              </span>
              <span className="font-bold text-green-400">₢{currentPlayer.money.toLocaleString()}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-300 flex items-center gap-1">
                <Building className="w-4 h-4" />
                Propriedades:
              </span>
              <span className="font-bold text-blue-400">{currentPlayer.properties.length}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Patrimônio:</span>
              <span className="font-bold text-purple-400">₢{getPlayerNetWorth(currentPlayer).toLocaleString()}</span>
            </div>
          </div>
          
          <button
            onClick={endTurn}
            className="w-full mt-4 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all"
          >
            Finalizar Turno
          </button>
        </div>
      </div>

      {/* All Players */}
      <div className="glass-effect rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-blue-400" />
          Todos os Jogadores
        </h3>
        
        <div className="space-y-3">
          {players.map((player, index) => {
            const playerProperties = getPlayerProperties(player.id);
            const netWorth = getPlayerNetWorth(player);
            const isCurrentPlayer = player.id === currentPlayer.id;
            
            return (
              <div 
                key={player.id}
                className={`p-4 rounded-lg transition-all ${
                  isCurrentPlayer ? 'bg-blue-900/50 border border-blue-500' : 'bg-gray-800/30'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div 
                    className={`w-6 h-6 rounded-full border-2 ${isCurrentPlayer ? 'border-blue-400' : 'border-gray-500'}`}
                    style={{ backgroundColor: player.color }}
                  />
                  <div className="flex-1">
                    <h4 className={`font-semibold ${isCurrentPlayer ? 'text-blue-300' : 'text-white'}`}>
                      {player.name}
                    </h4>
                    <p className="text-xs text-gray-400 capitalize">{player.character}</p>
                  </div>
                  {isCurrentPlayer && (
                    <div className="text-xs bg-blue-500 text-white px-2 py-1 rounded-full">
                      Atual
                    </div>
                  )}
                </div>
                
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="text-center">
                    <p className="text-gray-400">Créditos</p>
                    <p className="font-semibold text-green-400">₢{player.money.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-400">Propriedades</p>
                    <p className="font-semibold text-blue-400">{playerProperties.length}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-400">Patrimônio</p>
                    <p className="font-semibold text-purple-400">₢{netWorth.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Game Info */}
      <div className="glass-effect rounded-xl p-6">
        <h3 className="text-lg font-bold text-white mb-3">Informações do Jogo</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-300">Rodada:</span>
            <span className="text-white font-semibold">{gameState.round}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-300">Propriedades Livres:</span>
            <span className="text-white font-semibold">
              {properties.filter(p => !p.ownerId).length}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-300">Total de Edifícios:</span>
            <span className="text-white font-semibold">
              {properties.reduce((sum, p) => sum + p.buildings, 0)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
import React from 'react';
import { useGame } from '../contexts/GameContext';
import { specialSpaces } from '../data/gameData';
import { Zap, AlertTriangle, Car, Building2, Coins, Users } from 'lucide-react';

export default function GameBoard() {
  const { gameState, currentPlayer, rollDice, buyProperty, buildBuilding } = useGame();
  const { properties, players, diceResult } = gameState;

  const getBoardPosition = (position: number) => {
    // Convert linear position to board coordinates
    const side = Math.floor(position / 10);
    const sidePosition = position % 10;
    
    switch (side) {
      case 0: return { x: 9 - sidePosition, y: 9 }; // Bottom (right to left)
      case 1: return { x: 0, y: 9 - sidePosition }; // Left (bottom to top)
      case 2: return { x: sidePosition, y: 0 }; // Top (left to right)
      case 3: return { x: 9, y: sidePosition }; // Right (top to bottom)
      default: return { x: 0, y: 0 };
    }
  };

  const getPropertyAtPosition = (position: number) => {
    return properties.find(p => p.position === position);
  };

  const getSpecialSpaceAtPosition = (position: number) => {
    return specialSpaces.find(s => s.position === position);
  };

  const canBuyProperty = (property: any) => {
    return property && 
           !property.ownerId && 
           currentPlayer.money >= property.price &&
           currentPlayer.position === property.position;
  };

  const canBuildOnProperty = (property: any) => {
    return property && 
           property.ownerId === currentPlayer.id &&
           property.buildings < property.maxBuildings &&
           currentPlayer.money >= property.buildingCost;
  };

  const renderBoardSpace = (position: number) => {
    const coords = getBoardPosition(position);
    const property = getPropertyAtPosition(position);
    const specialSpace = getSpecialSpaceAtPosition(position);
    const playersHere = players.filter(p => p.position === position);
    
    let bgColor = 'bg-gray-800';
    let borderColor = 'border-gray-600';
    let textColor = 'text-white';
    
    if (property) {
      switch (property.group) {
        case 'norte': bgColor = 'bg-green-800'; borderColor = 'border-green-400'; break;
        case 'nordeste': bgColor = 'bg-yellow-800'; borderColor = 'border-yellow-400'; break;
        case 'centro-oeste': bgColor = 'bg-orange-800'; borderColor = 'border-orange-400'; break;
        case 'sudeste': bgColor = 'bg-blue-800'; borderColor = 'border-blue-400'; break;
        case 'sul': bgColor = 'bg-purple-800'; borderColor = 'border-purple-400'; break;
        case 'especial': bgColor = 'bg-red-800'; borderColor = 'border-red-400'; break;
        case 'transporte': bgColor = 'bg-gray-700'; borderColor = 'border-gray-400'; break;
      }
    } else if (specialSpace) {
      switch (specialSpace.type) {
        case 'start': bgColor = 'bg-green-600'; borderColor = 'border-green-400'; break;
        case 'innovation': bgColor = 'bg-blue-600'; borderColor = 'border-blue-400'; break;
        case 'crisis': bgColor = 'bg-red-600'; borderColor = 'border-red-400'; break;
        case 'jail': bgColor = 'bg-gray-600'; borderColor = 'border-gray-400'; break;
        case 'free': bgColor = 'bg-purple-600'; borderColor = 'border-purple-400'; break;
      }
    }

    return (
      <div
        key={position}
        className={`absolute w-16 h-16 ${bgColor} ${borderColor} border-2 rounded-lg property-card cursor-pointer
                   flex flex-col items-center justify-center text-xs transition-all hover:scale-105`}
        style={{
          left: `${coords.x * 64}px`,
          top: `${coords.y * 64}px`,
        }}
        onClick={() => {
          if (property && canBuyProperty(property)) {
            buyProperty(property.id);
          }
        }}
      >
        {/* Property name */}
        <div className="text-center mb-1">
          {property && (
            <>
              <div className={`text-xs font-bold ${textColor} leading-tight`}>
                {property.name.split(' ')[0]}
              </div>
              <div className={`text-xs ${textColor} opacity-80`}>
                ₢{property.price}
              </div>
            </>
          )}
          {specialSpace && (
            <div className={`text-xs font-bold ${textColor} leading-tight text-center`}>
              {specialSpace.name}
            </div>
          )}
        </div>

        {/* Buildings indicator */}
        {property && property.buildings > 0 && (
          <div className="flex gap-1 mb-1">
            {Array.from({ length: property.buildings }, (_, i) => (
              <div key={i} className="w-2 h-2 bg-yellow-400 rounded-sm"></div>
            ))}
          </div>
        )}

        {/* Players on this space */}
        {playersHere.length > 0 && (
          <div className="flex gap-1 absolute -top-2 -right-2">
            {playersHere.map((player, index) => (
              <div
                key={player.id}
                className="w-4 h-4 rounded-full border-2 border-white player-token"
                style={{ backgroundColor: player.color, zIndex: 10 + index }}
              />
            ))}
          </div>
        )}

        {/* Ownership indicator */}
        {property && property.ownerId && (
          <div 
            className="absolute -bottom-1 -left-1 w-3 h-3 rounded-full border border-white"
            style={{ backgroundColor: players.find(p => p.id === property.ownerId)?.color }}
          />
        )}
      </div>
    );
  };

  return (
    <div className="relative">
      {/* Game Board */}
      <div className="relative w-full max-w-4xl mx-auto">
        <div className="game-board relative" style={{ width: '640px', height: '640px' }}>
          {/* Render all board spaces */}
          {Array.from({ length: 40 }, (_, i) => renderBoardSpace(i))}
          
          {/* Center area */}
          <div className="absolute top-16 left-16 w-96 h-96 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border-4 border-blue-500 flex flex-col items-center justify-center">
            <h2 className="text-3xl font-bold text-white mb-4 text-center">Brasil 2050</h2>
            <p className="text-lg text-blue-300 mb-6">Metrópoles do Futuro</p>
            
            {/* Dice and controls */}
            <div className="flex flex-col items-center gap-4">
              <div className="flex gap-3">
                {diceResult && (
                  <>
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-xl font-bold text-black dice-animation">
                      {diceResult.dice1}
                    </div>
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-xl font-bold text-black dice-animation">
                      {diceResult.dice2}
                    </div>
                  </>
                )}
              </div>
              
              <button
                onClick={rollDice}
                disabled={!!diceResult}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-bold hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                🎲 Rolar Dados
              </button>
              
              {diceResult && (
                <div className="text-center">
                  <p className="text-white font-semibold">Total: {diceResult.total}</p>
                  <p className="text-gray-300 text-sm">Turno de {currentPlayer.name}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Action buttons for current position */}
      <div className="mt-6 flex flex-wrap gap-4 justify-center">
        {(() => {
          const currentProperty = getPropertyAtPosition(currentPlayer.position);
          const currentSpecial = getSpecialSpaceAtPosition(currentPlayer.position);
          
          return (
            <>
              {currentProperty && canBuyProperty(currentProperty) && (
                <button
                  onClick={() => buyProperty(currentProperty.id)}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-all flex items-center gap-2"
                >
                  <Building2 className="w-4 h-4" />
                  Comprar {currentProperty.name} (₢{currentProperty.price})
                </button>
              )}
              
              {currentProperty && canBuildOnProperty(currentProperty) && (
                <button
                  onClick={() => buildBuilding(currentProperty.id)}
                  className="px-4 py-2 bg-yellow-600 text-white rounded-lg font-semibold hover:bg-yellow-700 transition-all flex items-center gap-2"
                >
                  <Building2 className="w-4 h-4" />
                  Construir Edifício (₢{currentProperty.buildingCost})
                </button>
              )}
            </>
          );
        })()}
      </div>
    </div>
  );
}
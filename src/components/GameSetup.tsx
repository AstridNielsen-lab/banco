import React, { useState } from 'react';
import { Play, Users, Zap, Leaf, TrendingUp, Building } from 'lucide-react';
import { useGame } from '../contexts/GameContext';
import { characters } from '../data/gameData';

export default function GameSetup() {
  const { startGame } = useGame();
  const [playerCount, setPlayerCount] = useState(2);
  const [playerNames, setPlayerNames] = useState(['', '', '', '']);

  const handleStartGame = () => {
    const names = playerNames.slice(0, playerCount).filter(name => name.trim() !== '');
    if (names.length === playerCount) {
      startGame(names);
    }
  };

  const handleNameChange = (index: number, name: string) => {
    const newNames = [...playerNames];
    newNames[index] = name;
    setPlayerNames(newNames);
  };

  const getCharacterIcon = (characterId: string) => {
    switch (characterId) {
      case 'ecologist': return <Leaf className="w-6 h-6" />;
      case 'technologist': return <Zap className="w-6 h-6" />;
      case 'investor': return <TrendingUp className="w-6 h-6" />;
      case 'urbanist': return <Building className="w-6 h-6" />;
      default: return <Users className="w-6 h-6" />;
    }
  };

  const isReadyToStart = playerNames.slice(0, playerCount).every(name => name.trim() !== '');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 bg-clip-text text-transparent mb-4">
            Brasil 2050
          </h1>
          <h2 className="text-3xl font-semibold text-white mb-2">Metrópoles do Futuro</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Construa as cidades mais sustentáveis do Brasil em 2050. Compete por recursos, 
            desenvolva tecnologias e domine o futuro urbano brasileiro!
          </p>
        </div>

        <div className="glass-effect rounded-2xl p-8 mb-8">
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <Users className="w-8 h-8 text-blue-400" />
            Configuração do Jogo
          </h3>
          
          <div className="mb-8">
            <label className="block text-white text-lg font-semibold mb-4">
              Número de Jogadores: {playerCount}
            </label>
            <div className="flex gap-4">
              {[2, 3, 4].map(count => (
                <button
                  key={count}
                  onClick={() => setPlayerCount(count)}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                    playerCount === count
                      ? 'bg-blue-500 text-white shadow-lg'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  {count} Jogadores
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {characters.slice(0, playerCount).map((character, index) => (
              <div key={character.id} className="bg-gray-800/50 rounded-xl p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: character.color }}
                  >
                    {getCharacterIcon(character.id)}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">{character.name}</h4>
                    <p className="text-gray-400 text-sm">{character.description}</p>
                  </div>
                </div>
                
                <div className="mb-4">
                  <p className="text-sm text-blue-300 mb-2 font-semibold">Habilidade Especial:</p>
                  <p className="text-gray-300 text-sm">{character.ability}</p>
                </div>
                
                <input
                  type="text"
                  placeholder={`Nome do Jogador ${index + 1}`}
                  value={playerNames[index]}
                  onChange={(e) => handleNameChange(index, e.target.value)}
                  className="w-full px-4 py-3 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            ))}
          </div>

          <button
            onClick={handleStartGame}
            disabled={!isReadyToStart}
            className={`w-full py-4 rounded-xl font-bold text-xl transition-all flex items-center justify-center gap-3 ${
              isReadyToStart
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 shadow-lg'
                : 'bg-gray-600 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Play className="w-6 h-6" />
            Iniciar Jogo Brasil 2050
          </button>
        </div>

        <div className="glass-effect rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Como Jogar</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-300">
            <div>
              <h4 className="font-semibold text-blue-300 mb-2">🎯 Objetivo</h4>
              <p>Seja o último jogador com recursos ou construa o império urbano mais sustentável!</p>
            </div>
            <div>
              <h4 className="font-semibold text-green-300 mb-2">🏗️ Construção</h4>
              <p>Compre propriedades e construa edifícios sustentáveis para aumentar os aluguéis.</p>
            </div>
            <div>
              <h4 className="font-semibold text-purple-300 mb-2">⚡ Cartas</h4>
              <p>Inovações trazem benefícios, enquanto crises testam sua resistência.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
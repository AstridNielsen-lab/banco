import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { GameState, Player, Property, Card } from '../types/game';
import { initialGameState, gameReducer } from '../reducers/gameReducer';

interface GameContextType {
  gameState: GameState;
  dispatch: React.Dispatch<any>;
  currentPlayer: Player;
  rollDice: () => void;
  buyProperty: (propertyId: string) => void;
  sellProperty: (propertyId: string) => void;
  buildBuilding: (propertyId: string) => void;
  payRent: (amount: number, toPlayerId: string) => void;
  drawCard: (type: 'innovation' | 'crisis') => void;
  endTurn: () => void;
  startGame: (playerNames: string[]) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
  const [gameState, dispatch] = useReducer(gameReducer, initialGameState);
  
  const currentPlayer = gameState.players[gameState.currentPlayerIndex] || gameState.players[0];

  const rollDice = () => {
    const dice1 = Math.floor(Math.random() * 6) + 1;
    const dice2 = Math.floor(Math.random() * 6) + 1;
    const total = dice1 + dice2;
    
    dispatch({ type: 'ROLL_DICE', payload: { dice1, dice2, total } });
    
    setTimeout(() => {
      dispatch({ type: 'MOVE_PLAYER', payload: { playerId: currentPlayer.id, steps: total } });
    }, 1000);
  };

  const buyProperty = (propertyId: string) => {
    dispatch({ type: 'BUY_PROPERTY', payload: { playerId: currentPlayer.id, propertyId } });
  };

  const sellProperty = (propertyId: string) => {
    dispatch({ type: 'SELL_PROPERTY', payload: { playerId: currentPlayer.id, propertyId } });
  };

  const buildBuilding = (propertyId: string) => {
    dispatch({ type: 'BUILD_BUILDING', payload: { playerId: currentPlayer.id, propertyId } });
  };

  const payRent = (amount: number, toPlayerId: string) => {
    dispatch({ type: 'PAY_RENT', payload: { fromPlayerId: currentPlayer.id, toPlayerId, amount } });
  };

  const drawCard = (type: 'innovation' | 'crisis') => {
    dispatch({ type: 'DRAW_CARD', payload: { playerId: currentPlayer.id, cardType: type } });
  };

  const endTurn = () => {
    dispatch({ type: 'END_TURN' });
  };

  const startGame = (playerNames: string[]) => {
    dispatch({ type: 'START_GAME', payload: { playerNames } });
  };

  return (
    <GameContext.Provider value={{
      gameState,
      dispatch,
      currentPlayer,
      rollDice,
      buyProperty,
      sellProperty,
      buildBuilding,
      payRent,
      drawCard,
      endTurn,
      startGame
    }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
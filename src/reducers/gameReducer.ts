import { GameState, GameAction, Player } from '../types/game';
import { properties, innovationCards, crisisCards, characters } from '../data/gameData';

export const initialGameState: GameState = {
  players: [],
  properties: [...properties],
  currentPlayerIndex: 0,
  gameStarted: false,
  round: 1,
  innovationCards: [...innovationCards],
  crisisCards: [...crisisCards],
  showCardModal: false
};

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START_GAME':
      const { playerNames } = action.payload;
      const newPlayers: Player[] = playerNames.map((name: string, index: number) => ({
        id: `player-${index}`,
        name,
        money: 15000,
        position: 0,
        properties: [],
        character: characters[index].id as any,
        color: characters[index].color,
        isActive: true,
        specialAbilityUsed: false
      }));
      
      return {
        ...state,
        players: newPlayers,
        gameStarted: true,
        currentPlayerIndex: 0
      };

    case 'ROLL_DICE':
      return {
        ...state,
        diceResult: action.payload,
        lastRoll: action.payload.total
      };

    case 'MOVE_PLAYER':
      const { playerId, steps } = action.payload;
      const playerIndex = state.players.findIndex(p => p.id === playerId);
      const currentPosition = state.players[playerIndex].position;
      const newPosition = (currentPosition + steps) % 40;
      
      let updatedPlayer = { ...state.players[playerIndex], position: newPosition };
      
      // Check if passed start (position 0)
      if (currentPosition + steps >= 40) {
        updatedPlayer.money += 2000; // Collect salary
      }
      
      const updatedPlayers = [...state.players];
      updatedPlayers[playerIndex] = updatedPlayer;
      
      return {
        ...state,
        players: updatedPlayers
      };

    case 'BUY_PROPERTY':
      const { propertyId } = action.payload;
      const buyerIndex = state.players.findIndex(p => p.id === action.payload.playerId);
      const property = state.properties.find(p => p.id === propertyId);
      
      if (!property || property.ownerId || state.players[buyerIndex].money < property.price) {
        return state;
      }
      
      const updatedPlayersAfterBuy = [...state.players];
      updatedPlayersAfterBuy[buyerIndex] = {
        ...updatedPlayersAfterBuy[buyerIndex],
        money: updatedPlayersAfterBuy[buyerIndex].money - property.price,
        properties: [...updatedPlayersAfterBuy[buyerIndex].properties, propertyId]
      };
      
      const updatedPropertiesAfterBuy = state.properties.map(p =>
        p.id === propertyId ? { ...p, ownerId: action.payload.playerId } : p
      );
      
      return {
        ...state,
        players: updatedPlayersAfterBuy,
        properties: updatedPropertiesAfterBuy
      };

    case 'SELL_PROPERTY':
      const sellerIndex = state.players.findIndex(p => p.id === action.payload.playerId);
      const sellProperty = state.properties.find(p => p.id === action.payload.propertyId);
      
      if (!sellProperty || sellProperty.ownerId !== action.payload.playerId) {
        return state;
      }
      
      const sellPrice = Math.floor(sellProperty.price * 0.8); // 80% of original price
      
      const updatedPlayersAfterSell = [...state.players];
      updatedPlayersAfterSell[sellerIndex] = {
        ...updatedPlayersAfterSell[sellerIndex],
        money: updatedPlayersAfterSell[sellerIndex].money + sellPrice,
        properties: updatedPlayersAfterSell[sellerIndex].properties.filter(id => id !== action.payload.propertyId)
      };
      
      const updatedPropertiesAfterSell = state.properties.map(p =>
        p.id === action.payload.propertyId ? { ...p, ownerId: undefined, buildings: 0 } : p
      );
      
      return {
        ...state,
        players: updatedPlayersAfterSell,
        properties: updatedPropertiesAfterSell
      };

    case 'BUILD_BUILDING':
      const builderIndex = state.players.findIndex(p => p.id === action.payload.playerId);
      const buildProperty = state.properties.find(p => p.id === action.payload.propertyId);
      
      if (!buildProperty || 
          buildProperty.ownerId !== action.payload.playerId || 
          buildProperty.buildings >= buildProperty.maxBuildings ||
          state.players[builderIndex].money < buildProperty.buildingCost) {
        return state;
      }
      
      const updatedPlayersAfterBuild = [...state.players];
      updatedPlayersAfterBuild[builderIndex] = {
        ...updatedPlayersAfterBuild[builderIndex],
        money: updatedPlayersAfterBuild[builderIndex].money - buildProperty.buildingCost
      };
      
      const updatedPropertiesAfterBuild = state.properties.map(p =>
        p.id === action.payload.propertyId ? { ...p, buildings: p.buildings + 1 } : p
      );
      
      return {
        ...state,
        players: updatedPlayersAfterBuild,
        properties: updatedPropertiesAfterBuild
      };

    case 'PAY_RENT':
      const { fromPlayerId, toPlayerId, amount } = action.payload;
      const payerIndex = state.players.findIndex(p => p.id === fromPlayerId);
      const receiverIndex = state.players.findIndex(p => p.id === toPlayerId);
      
      const updatedPlayersAfterRent = [...state.players];
      updatedPlayersAfterRent[payerIndex] = {
        ...updatedPlayersAfterRent[payerIndex],
        money: updatedPlayersAfterRent[payerIndex].money - amount
      };
      updatedPlayersAfterRent[receiverIndex] = {
        ...updatedPlayersAfterRent[receiverIndex],
        money: updatedPlayersAfterRent[receiverIndex].money + amount
      };
      
      return {
        ...state,
        players: updatedPlayersAfterRent
      };

    case 'DRAW_CARD':
      const { cardType } = action.payload;
      const cards = cardType === 'innovation' ? state.innovationCards : state.crisisCards;
      const randomCard = cards[Math.floor(Math.random() * cards.length)];
      
      return {
        ...state,
        currentCard: randomCard,
        showCardModal: true
      };

    case 'CLOSE_CARD_MODAL':
      return {
        ...state,
        showCardModal: false,
        currentCard: undefined
      };

    case 'END_TURN':
      const nextPlayerIndex = (state.currentPlayerIndex + 1) % state.players.length;
      const nextRound = nextPlayerIndex === 0 ? state.round + 1 : state.round;
      
      return {
        ...state,
        currentPlayerIndex: nextPlayerIndex,
        round: nextRound,
        diceResult: undefined,
        lastRoll: undefined
      };

    default:
      return state;
  }
}
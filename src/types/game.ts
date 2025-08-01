export interface Player {
  id: string;
  name: string;
  money: number;
  position: number;
  properties: string[];
  character: 'ecologist' | 'technologist' | 'investor' | 'urbanist';
  color: string;
  isActive: boolean;
  specialAbilityUsed: boolean;
}

export interface Property {
  id: string;
  name: string;
  price: number;
  rent: number;
  buildingCost: number;
  buildings: number;
  maxBuildings: number;
  ownerId?: string;
  group: string;
  position: number;
  description: string;
  sustainability: number;
}

export interface Card {
  id: string;
  type: 'innovation' | 'crisis';
  title: string;
  description: string;
  effect: CardEffect;
}

export interface CardEffect {
  type: 'money' | 'move' | 'property' | 'special';
  value?: number;
  target?: string;
  description: string;
}

export interface GameState {
  players: Player[];
  properties: Property[];
  currentPlayerIndex: number;
  diceResult?: { dice1: number; dice2: number; total: number };
  lastRoll?: number;
  gameStarted: boolean;
  winner?: string;
  round: number;
  innovationCards: Card[];
  crisisCards: Card[];
  currentCard?: Card;
  showCardModal: boolean;
}

export interface GameAction {
  type: string;
  payload?: any;
}
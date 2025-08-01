import { Property, Card } from '../types/game';

export const properties: Property[] = [
  // Região Norte
  { id: '1', name: 'Neo Manaus', price: 800, rent: 50, buildingCost: 500, buildings: 0, maxBuildings: 5, group: 'norte', position: 1, description: 'Capital da Bioeconomia Amazônica', sustainability: 95 },
  { id: '2', name: 'Belém Tech Hub', price: 600, rent: 35, buildingCost: 400, buildings: 0, maxBuildings: 5, group: 'norte', position: 3, description: 'Centro de Inovação do Norte', sustainability: 88 },
  
  // Região Nordeste
  { id: '3', name: 'Recife Solar City', price: 1000, rent: 70, buildingCost: 600, buildings: 0, maxBuildings: 5, group: 'nordeste', position: 6, description: 'Metrópole 100% Energia Solar', sustainability: 92 },
  { id: '4', name: 'Salvador Winds', price: 900, rent: 60, buildingCost: 550, buildings: 0, maxBuildings: 5, group: 'nordeste', position: 8, description: 'Cidade Movida por Energia Eólica', sustainability: 90 },
  { id: '5', name: 'Fortaleza Aquática', price: 850, rent: 55, buildingCost: 525, buildings: 0, maxBuildings: 5, group: 'nordeste', position: 9, description: 'Dessalinização e Aquicultura Urbana', sustainability: 87 },
  
  // Região Centro-Oeste
  { id: '6', name: 'Brasília AI', price: 1200, rent: 90, buildingCost: 700, buildings: 0, maxBuildings: 5, group: 'centro-oeste', position: 11, description: 'Capital da Inteligência Artificial', sustainability: 85 },
  { id: '7', name: 'Cuiabá Verde', price: 700, rent: 45, buildingCost: 450, buildings: 0, maxBuildings: 5, group: 'centro-oeste', position: 13, description: 'Portal do Pantanal Sustentável', sustainability: 94 },
  { id: '8', name: 'Goiânia Agro 4.0', price: 750, rent: 48, buildingCost: 475, buildings: 0, maxBuildings: 5, group: 'centro-oeste', position: 14, description: 'Agricultura Vertical e Robótica', sustainability: 82 },
  
  // Região Sudeste
  { id: '9', name: 'São Paulo Metroplex', price: 2000, rent: 150, buildingCost: 1000, buildings: 0, maxBuildings: 5, group: 'sudeste', position: 16, description: 'Megalópole Hiperconectada', sustainability: 78 },
  { id: '10', name: 'Rio Ocean City', price: 1800, rent: 130, buildingCost: 900, buildings: 0, maxBuildings: 5, group: 'sudeste', position: 18, description: 'Cidade Oceânica Sustentável', sustainability: 91 },
  { id: '11', name: 'BH Mining Tech', price: 1100, rent: 75, buildingCost: 650, buildings: 0, maxBuildings: 5, group: 'sudeste', position: 19, description: 'Mineração Inteligente e Limpa', sustainability: 80 },
  
  // Região Sul
  { id: '12', name: 'Porto Alegre Smart', price: 1300, rent: 85, buildingCost: 750, buildings: 0, maxBuildings: 5, group: 'sul', position: 21, description: 'Cidade Inteligente do Sul', sustainability: 89 },
  { id: '13', name: 'Curitiba Carbon Zero', price: 1150, rent: 80, buildingCost: 700, buildings: 0, maxBuildings: 5, group: 'sul', position: 23, description: 'Primeira Cidade Carbono Neutro', sustainability: 96 },
  { id: '14', name: 'Floripa Oceanic', price: 950, rent: 65, buildingCost: 575, buildings: 0, maxBuildings: 5, group: 'sul', position: 24, description: 'Ilha Tecnológica Sustentável', sustainability: 93 },
  
  // Propriedades Especiais
  { id: '15', name: 'Estação Orbital Brasil', price: 3000, rent: 250, buildingCost: 1500, buildings: 0, maxBuildings: 3, group: 'especial', position: 26, description: 'Base Espacial Brasileira', sustainability: 100 },
  { id: '16', name: 'Usina Fusão Angra', price: 2500, rent: 200, buildingCost: 1200, buildings: 0, maxBuildings: 3, group: 'especial', position: 28, description: 'Energia de Fusão Nuclear', sustainability: 98 },
  { id: '17', name: 'Centro Quântico', price: 2200, rent: 180, buildingCost: 1100, buildings: 0, maxBuildings: 3, group: 'especial', position: 31, description: 'Computação Quântica Nacional', sustainability: 97 },
  
  // Transportes do Futuro
  { id: '18', name: 'Hyperloop BR Norte-Sul', price: 4000, rent: 500, buildingCost: 0, buildings: 0, maxBuildings: 0, group: 'transporte', position: 5, description: 'Transporte Ultrarrápido', sustainability: 85 },
  { id: '19', name: 'Hyperloop BR Leste-Oeste', price: 4000, rent: 500, buildingCost: 0, buildings: 0, maxBuildings: 0, group: 'transporte', position: 15, description: 'Conectando o Brasil', sustainability: 85 },
  { id: '20', name: 'Frota Aérea Autônoma', price: 3500, rent: 400, buildingCost: 0, buildings: 0, maxBuildings: 0, group: 'transporte', position: 25, description: 'Táxis Voadores Elétricos', sustainability: 90 },
  { id: '21', name: 'Rede Neural Nacional', price: 3000, rent: 350, buildingCost: 0, buildings: 0, maxBuildings: 0, group: 'transporte', position: 35, description: 'Internet Quântica Brasileira', sustainability: 95 }
];

export const innovationCards: Card[] = [
  {
    id: 'inn1',
    type: 'innovation',
    title: 'Descoberta de Grafeno Verde',
    description: 'Sua pesquisa revoluciona a construção sustentável!',
    effect: { type: 'money', value: 1500, description: 'Receba 1500 Créditos Sustentáveis' }
  },
  {
    id: 'inn2',
    type: 'innovation',
    title: 'Parceria com SpaceX Brasil',
    description: 'Colaboração espacial traz grandes lucros!',
    effect: { type: 'money', value: 2000, description: 'Receba 2000 Créditos Sustentáveis' }
  },
  {
    id: 'inn3',
    type: 'innovation',
    title: 'Brevete de Energia Limpa',
    description: 'Sua patente é licenciada mundialmente!',
    effect: { type: 'money', value: 1800, description: 'Receba 1800 Créditos Sustentáveis' }
  },
  {
    id: 'inn4',
    type: 'innovation',
    title: 'Teletransporte Quântico',
    description: 'Avance para qualquer propriedade à sua escolha!',
    effect: { type: 'move', description: 'Mova-se para qualquer propriedade' }
  },
  {
    id: 'inn5',
    type: 'innovation',
    title: 'IA Superinteligente',
    description: 'Sua IA otimiza todas as propriedades!',
    effect: { type: 'special', description: 'Dobre o aluguel de todas suas propriedades por 3 turnos' }
  },
  {
    id: 'inn6',
    type: 'innovation',
    title: 'Cura do Aquecimento Global',
    description: 'Prêmio Nobel da Sustentabilidade!',
    effect: { type: 'money', value: 3000, description: 'Receba 3000 Créditos Sustentáveis' }
  }
];

export const crisisCards: Card[] = [
  {
    id: 'cri1',
    type: 'crisis',
    title: 'Tempestade Solar Intensa',
    description: 'Sistemas eletrônicos precisam de reparos urgentes!',
    effect: { type: 'money', value: -800, description: 'Pague 800 Créditos para manutenção' }
  },
  {
    id: 'cri2',
    type: 'crisis',
    title: 'Praga de Nanobots',
    description: 'Invasão de nanobots descontrolados na cidade!',
    effect: { type: 'money', value: -1200, description: 'Pague 1200 Créditos para descontaminação' }
  },
  {
    id: 'cri3',
    type: 'crisis',
    title: 'Falha na Matrix Nacional',
    description: 'Sistema central comprometido por 24h!',
    effect: { type: 'special', description: 'Perca um turno para rebootar sistemas' }
  },
  {
    id: 'cri4',
    type: 'crisis',
    title: 'Meteoro em Aproximação',
    description: 'Evacuação de emergência necessária!',
    effect: { type: 'move', description: 'Volte 10 casas imediatamente' }
  },
  {
    id: 'cri5',
    type: 'crisis',
    title: 'Crise Energética Regional',
    description: 'Racionamento afeta todas as propriedades!',
    effect: { type: 'special', description: 'Metade dos aluguéis por 2 turnos' }
  },
  {
    id: 'cri6',
    type: 'crisis',
    title: 'Vírus Cibernético',
    description: 'Ataque hacker aos sistemas financeiros!',
    effect: { type: 'money', value: -600, description: 'Pague 600 Créditos para segurança' }
  }
];

export const characters = [
  {
    id: 'ecologist',
    name: 'Dr. Ana Verde',
    description: 'Especialista em sustentabilidade urbana',
    ability: 'Desconto de 20% em construções sustentáveis',
    color: '#22C55E'
  },
  {
    id: 'technologist', 
    name: 'Prof. Carlos Tech',
    description: 'Pioneiro em cidades inteligentes',
    ability: 'Recebe 100 créditos extras ao passar no INÍCIO',
    color: '#3B82F6'
  },
  {
    id: 'investor',
    name: 'Marina Capital',
    description: 'Investidora em tecnologias do futuro',
    ability: 'Pode comprar propriedades com 10% de desconto',
    color: '#F97316'
  },
  {
    id: 'urbanist',
    name: 'Arq. João Futuro',
    description: 'Arquiteto de megalópoles sustentáveis',
    ability: 'Pode construir 2 edifícios por turno',
    color: '#8B5CF6'
  }
];

export const specialSpaces = [
  { position: 0, name: 'INÍCIO', description: 'Receba 2000 Créditos Sustentáveis', type: 'start' },
  { position: 10, name: 'Centro de Pesquisa', description: 'Área livre - Encontro de cientistas', type: 'free' },
  { position: 20, name: 'Prisão Quântica', description: 'Apenas visitando (ou preso)', type: 'jail' },
  { position: 30, name: 'Vá para Prisão', description: 'Vá diretamente para a Prisão Quântica', type: 'go-to-jail' },
  { position: 5, name: 'Inovação', description: 'Retire uma carta de Inovação', type: 'innovation' },
  { position: 15, name: 'Crise', description: 'Retire uma carta de Crise', type: 'crisis' },
  { position: 22, name: 'Inovação', description: 'Retire uma carta de Inovação', type: 'innovation' },
  { position: 33, name: 'Crise', description: 'Retire uma carta de Crise', type: 'crisis' },
  { position: 4, name: 'Taxa Ambiental', description: 'Pague 1500 Créditos', type: 'tax' },
  { position: 38, name: 'Taxa Tecnológica', description: 'Pague 2000 Créditos', type: 'tax' }
];
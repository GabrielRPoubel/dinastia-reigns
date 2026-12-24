// =============================================================================
// BARALHO DINÁSTICO EXCLUSIVO + CARTA DE SISTEMA (TRANSIÇÃO NO ANO 400)
// =============================================================================
import { ALL_DYNASTY_CARDS } from './decks/index.js';

// 960 cartas exclusivas: 6 dinastias × 32 eventos históricos × 5 cartas cada
export const DYNASTY_CARDS = ALL_DYNASTY_CARDS;

// =============================================================================
// CARTA CERIMONIAL DE TRANSIÇÃO DE DINASTIA (Ano 400)
// =============================================================================
export const DYNASTY_TRANSITION_CARD = {
  id: 'transicao_dinastica',
  isFollowUpOnly: true,
  isDynastyTransition: true,
  characterId: 'astrologo',
  prompt:
    'Quatro séculos se cumpriram e o ciclo celestial chega ao fim. Um novo fundador prepara-se para receber o Mandato do Céu.',
  left: {
    label: 'Abdicar em paz celestial',
    effects: { ceu: 12, povo: 10 },
  },
  right: {
    label: 'Refundar o império pela força',
    effects: { exercito: 14, ceu: -6 },
  },
};

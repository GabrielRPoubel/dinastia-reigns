// =============================================================================
// CARTA DE SISTEMA — TRANSIÇÃO DINÁSTICA (Ano 400)
// =============================================================================
// Os 6 baralhos dinásticos exclusivos (1.080 cartas / 216 eventos) são
// carregados sob demanda em ./decks/index.js via loadDynastyDeck(dynastyId).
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

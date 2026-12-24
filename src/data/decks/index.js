import { HAN_DECK } from './han.js';
import { TANG_DECK } from './tang.js';
import { SONG_DECK } from './song.js';
import { MING_DECK } from './ming.js';
import { QIN_DECK } from './qin.js';
import { YUAN_DECK } from './yuan.js';

export const DYNASTY_DECKS = {
  han: HAN_DECK,
  tang: TANG_DECK,
  song: SONG_DECK,
  ming: MING_DECK,
  qin: QIN_DECK,
  yuan: YUAN_DECK,
};

export const ALL_DYNASTY_CARDS = [
  ...HAN_DECK.cards,
  ...TANG_DECK.cards,
  ...SONG_DECK.cards,
  ...MING_DECK.cards,
  ...QIN_DECK.cards,
  ...YUAN_DECK.cards,
];

export const DYNASTY_EVENTS_BY_ID = {
  han: HAN_DECK.events,
  tang: TANG_DECK.events,
  song: SONG_DECK.events,
  ming: MING_DECK.events,
  qin: QIN_DECK.events,
  yuan: YUAN_DECK.events,
};

export function getDynastyEventCount(dynastyId) {
  return DYNASTY_EVENTS_BY_ID[dynastyId]?.length ?? 0;
}

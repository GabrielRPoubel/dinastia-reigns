import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CHARACTERS, getCharacterPortraitUrl } from './data/cards.js';
import {
  DYNASTIES,
  DYNASTY_DURATION,
  FLAG_EFFECTS,
  FLAG_LABELS,
  generateEmperor,
  getDynastyByIndex,
} from './data/emperors.js';
import {
  DYNASTY_HEIRLOOMS,
  getHeirWhisperForState,
  REIGN_VOWS,
  TIMED_PACTS,
} from './data/gameplaySystems.js';
import { getMissionById, refillActiveMissions } from './data/missions.js';
import { loadDynastyDeck } from './data/decks/index.js';
import { detectCapitalScene } from './data/capitalEvents.js';
import {
  applyChoice,
  createNewReign,
  evaluateMissions,
  getActiveCrises,
  getImpactIndicators,
  invokeDragonSeal,
  invokeRelic,
  isCardFogged,
  loadPersistence,
  normalizeUnlockedDynasties,
  performCourtAudience,
  rehydrateReign,
  savePersistence,
  serializeReign,
} from './engine/gameEngine.js';
import {
  DIPLOMACY_NATIONS,
  getAdvisorMood,
  getDiplomacyStatus,
  getDynastyAct,
  getSeasonForTurn,
  updateDiplomacyLog,
} from './engine/storyDirector.js';
import {
  getAudioSettings,
  playCardCommit,
  playChronicleOpen,
  playCoronation,
  playDangerDrum,
  playDeathGong,
  playDragonSeal,
  playDynastyChange,
  playMissionComplete,
  playPaperHover,
  setAmbienceDynasty,
  setSceneMood,
  startAmbience,
  stopAmbience,
  toggleAmbienceMute,
  toggleMute,
  toggleSfxMute,
} from './engine/soundEngine.js';
import { InkFilters } from './components/InkFilters.jsx';
import { SumieCanvas } from './components/SumieCanvas.jsx';
import { CrisisOverlay } from './components/CrisisOverlay.jsx';
import { StatusBars } from './components/StatusBars.jsx';
import { SwipeCard } from './components/SwipeCard.jsx';
import { TitleScreen } from './components/TitleScreen.jsx';
import { DeathScreen } from './components/DeathScreen.jsx';
import { LineageModal } from './components/LineageModal.jsx';
import { CourtModal } from './components/CourtModal.jsx';
import { CapitalMap } from './components/CapitalMap.jsx';
import { BellIcon } from './components/Icons.jsx';

function toRoman(num) {
  const n = Math.max(1, Math.floor(num));
  const pairs = [
    [1000, 'M'],
    [900, 'CM'],
    [500, 'D'],
    [400, 'CD'],
    [100, 'C'],
    [90, 'XC'],
    [50, 'L'],
    [40, 'XL'],
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ];
  let rem = n;
  let out = '';
  for (const [val, sym] of pairs) {
    while (rem >= val) {
      out += sym;
      rem -= val;
    }
  }
  return out;
}

const MAXIMS = [
  '天命無常',
  '水能載舟',
  '居安思危',
  '民為邦本',
  '和而不同',
];

const CEREMONY_DURATION_MS = 3400;
const MISSION_TOAST_DURATION_MS = 3200;

export function App() {
  const bootData = useMemo(() => {
    const loaded = loadPersistence();
    const dynastyIndex = Number.isInteger(loaded.dynastyIndex) ? loaded.dynastyIndex : 0;
    const dynastyYear = Number.isFinite(loaded.dynastyYear) ? loaded.dynastyYear : 1;
    const lineage = Array.isArray(loaded.lineage) ? loaded.lineage : [];
    const completedMissionIds = Array.isArray(loaded.completedMissionIds)
      ? loaded.completedMissionIds
      : [];
    const seenEventIds = Array.isArray(loaded.seenEventIds) ? loaded.seenEventIds : [];
    const unlockedDynastyIds = normalizeUnlockedDynasties(
      loaded.unlockedDynastyIds,
      lineage
    );

    const savedActiveReign =
      loaded.activeReign && typeof loaded.activeReign === 'object'
        ? loaded.activeReign
        : null;
    const restoredReign = rehydrateReign(savedActiveReign);
    const hasPendingSavedReign = Boolean(savedActiveReign?.currentCardId);
    const savedDynasty = getDynastyByIndex(dynastyIndex);
    const effectiveDynastyIndex =
      restoredReign || hasPendingSavedReign || unlockedDynastyIds.includes(savedDynasty.id)
        ? dynastyIndex
        : 0;
    const effectiveDynastyYear =
      restoredReign || hasPendingSavedReign || unlockedDynastyIds.includes(savedDynasty.id)
        ? dynastyYear
        : 1;

    const initialGameState =
      restoredReign ||
      createNewReign(lineage, {
        dynastyIndex: effectiveDynastyIndex,
        dynastyYear: effectiveDynastyYear,
      });

    const initialDynastyId =
      initialGameState.dynasty?.id ?? getDynastyByIndex(effectiveDynastyIndex).id;
    const mergedUnlockedDynastyIds = normalizeUnlockedDynasties(
      [...unlockedDynastyIds, initialDynastyId],
      lineage
    );
    const activeMissionIds = refillActiveMissions(
      loaded.activeMissionIds,
      completedMissionIds,
      initialDynastyId,
      3
    );

    return {
      initialPersistence: {
        bestYears: loaded.bestYears ?? 0,
        lineage,
        dynastyIndex: initialGameState.dynastyIndex ?? effectiveDynastyIndex,
        dynastyYear: initialGameState.dynastyYear ?? effectiveDynastyYear,
        activeReign: restoredReign ? savedActiveReign : hasPendingSavedReign ? savedActiveReign : null,
        activeMissionIds,
        completedMissionIds,
        seenEventIds,
        unlockedDynastyIds: mergedUnlockedDynastyIds,
        diplomacyLog: loaded.diplomacyLog && typeof loaded.diplomacyLog === 'object' ? loaded.diplomacyLog : {},
        completedTrialsByDynasty:
          loaded.completedTrialsByDynasty && typeof loaded.completedTrialsByDynasty === 'object'
            ? loaded.completedTrialsByDynasty
            : {},
        goldenAgeDynasties: Array.isArray(loaded.goldenAgeDynasties)
          ? loaded.goldenAgeDynasties
          : [],
        consecutiveShortReigns: Number.isFinite(loaded.consecutiveShortReigns)
          ? loaded.consecutiveShortReigns
          : 0,
        heirloomsByDynasty:
          loaded.heirloomsByDynasty && typeof loaded.heirloomsByDynasty === 'object'
            ? loaded.heirloomsByDynasty
            : {},
      },
      initialGameState,
    };
  }, []);

  const [persistence, setPersistence] = useState(bootData.initialPersistence);
  const [gameState, setGameState] = useState(bootData.initialGameState);
  const [screen, setScreen] = useState('title');
  const [previewDirection, setPreviewDirection] = useState(null);
  const [isLineageOpen, setIsLineageOpen] = useState(false);
  const [isCourtOpen, setIsCourtOpen] = useState(false);
  const [isMobileLedgerOpen, setIsMobileLedgerOpen] = useState(false);
  const [sheetDragY, setSheetDragY] = useState(0);
  const [isSheetDragging, setIsSheetDragging] = useState(false);
  const [isNewRecord, setIsNewRecord] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);
  const [audioSettings, setAudioSettings] = useState(() => getAudioSettings());
  const [isAudioMenuOpen, setIsAudioMenuOpen] = useState(false);
  const [ceremonyDynasty, setCeremonyDynasty] = useState(null);
  const [missionToast, setMissionToast] = useState(null);

  const persistenceRef = useRef(persistence);
  const gameStateRef = useRef(gameState);
  const audioControlRef = useRef(null);
  const ceremonyTimerRef = useRef(null);
  const missionToastTimerRef = useRef(null);
  const sheetTouchStartYRef = useRef(null);
  const sheetDragYRef = useRef(0);

  useEffect(() => {
    persistenceRef.current = persistence;
  }, [persistence]);

  useEffect(() => {
    gameStateRef.current = gameState;
  }, [gameState]);

  useEffect(() => {
    return () => {
      stopAmbience();
      if (ceremonyTimerRef.current !== null) {
        window.clearTimeout(ceremonyTimerRef.current);
        ceremonyTimerRef.current = null;
      }
      if (missionToastTimerRef.current !== null) {
        window.clearTimeout(missionToastTimerRef.current);
        missionToastTimerRef.current = null;
      }
    };
  }, []);

  // Preload portraits & key art so card swaps are instantaneous
  useEffect(() => {
    const urls = [
      ...Object.values(CHARACTERS)
        .map((c) => c.portraitImage)
        .filter(Boolean),
      `${import.meta.env.BASE_URL}images/ui/card-back.jpg`,
      `${import.meta.env.BASE_URL}images/ui/death-edict.jpg`,
    ];
    for (const url of urls) {
      const img = new Image();
      img.src = url;
    }
  }, []);

  const activeDynasty = useMemo(() => {
    if (gameState.dynasty) return gameState.dynasty;
    return getDynastyByIndex(gameState.dynastyIndex ?? persistence.dynastyIndex ?? 0);
  }, [gameState.dynasty, gameState.dynastyIndex, persistence.dynastyIndex]);

  // Lazy-load the active dynasty deck and hydrate pending saved reign or opening card
  useEffect(() => {
    const dynastyId = activeDynasty?.id;
    if (!dynastyId) return undefined;
    let cancelled = false;

    loadDynastyDeck(dynastyId).then(() => {
      if (cancelled) return;
      const currentState = gameStateRef.current;
      if (currentState?.currentCard || currentState?.status !== 'playing') {
        return;
      }

      const currentPersistence = persistenceRef.current;
      const saved = currentPersistence.activeReign;
      const savedDynasty = saved
        ? getDynastyByIndex(saved.dynastyIndex ?? 0)
        : null;
      const hydrated =
        saved && savedDynasty?.id === dynastyId ? rehydrateReign(saved) : null;

      const resolvedState =
        hydrated ||
        createNewReign(currentPersistence.lineage, {
          dynastyIndex: currentState.dynastyIndex ?? currentPersistence.dynastyIndex ?? 0,
          dynastyYear: currentState.dynastyYear ?? currentPersistence.dynastyYear ?? 1,
        });

      gameStateRef.current = resolvedState;
      setGameState(resolvedState);
    });

    return () => {
      cancelled = true;
    };
  }, [activeDynasty?.id]);

  // Preload dynasty-specific costumes whenever active dynasty changes
  useEffect(() => {
    const dynastyId = activeDynasty?.id;
    if (!dynastyId || dynastyId === 'han') return;
    for (const c of Object.values(CHARACTERS)) {
      const img = new Image();
      img.src = getCharacterPortraitUrl(c.id, dynastyId);
    }
  }, [activeDynasty?.id]);

  // Prefetch next dynasty deck when approaching year 400 so transition is instant
  useEffect(() => {
    if (screen !== 'playing') return;
    const yearNow = gameState.dynastyYear ?? 1;
    if (yearNow < 380) return;
    const nextIdx = ((gameState.dynastyIndex ?? 0) + 1) % DYNASTIES.length;
    loadDynastyDeck(getDynastyByIndex(nextIdx).id);
  }, [screen, gameState.dynastyYear, gameState.dynastyIndex]);

  // Close audio mixer popover on outside click or Escape
  useEffect(() => {
    if (!isAudioMenuOpen) return undefined;
    const handlePointerDown = (event) => {
      if (audioControlRef.current && !audioControlRef.current.contains(event.target)) {
        setIsAudioMenuOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsAudioMenuOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isAudioMenuOpen]);

  const activeCrises = useMemo(
    () => (screen === 'playing' ? getActiveCrises(gameState.stats) : []),
    [gameState.stats, screen]
  );

  const previewIndicators = useMemo(() => {
    if (!previewDirection || !gameState.currentCard) return null;
    const choice =
      previewDirection === 'left'
        ? gameState.currentCard.left
        : gameState.currentCard.right;
    return getImpactIndicators(choice?.effects, gameState.flags);
  }, [previewDirection, gameState.currentCard, gameState.flags]);

  const activeMissions = useMemo(() => {
    const ids = Array.isArray(persistence.activeMissionIds)
      ? persistence.activeMissionIds
      : [];
    return ids.map((id) => getMissionById(id)).filter(Boolean);
  }, [persistence.activeMissionIds]);

  const triggerDynastyCeremony = useCallback((dynasty) => {
    if (!dynasty) return;
    if (ceremonyTimerRef.current !== null) {
      window.clearTimeout(ceremonyTimerRef.current);
    }
    setCeremonyDynasty(dynasty);
    ceremonyTimerRef.current = window.setTimeout(() => {
      setCeremonyDynasty(null);
      ceremonyTimerRef.current = null;
    }, CEREMONY_DURATION_MS);
  }, []);

  const triggerMissionToast = useCallback((mission) => {
    if (!mission) return;
    if (missionToastTimerRef.current !== null) {
      window.clearTimeout(missionToastTimerRef.current);
    }
    setMissionToast(mission);
    missionToastTimerRef.current = window.setTimeout(() => {
      setMissionToast(null);
      missionToastTimerRef.current = null;
    }, MISSION_TOAST_DURATION_MS);
  }, []);

  const handleSelectDynasty = useCallback(async (idx) => {
    const safeIndex = ((idx % DYNASTIES.length) + DYNASTIES.length) % DYNASTIES.length;
    const chosenDynasty = getDynastyByIndex(safeIndex);
    const current = persistenceRef.current;
    const unlocked = normalizeUnlockedDynasties(
      current.unlockedDynastyIds,
      current.lineage
    );
    if (!unlocked.includes(chosenDynasty.id)) {
      return;
    }

    await loadDynastyDeck(chosenDynasty.id);
    const latest = persistenceRef.current;
    const latestUnlocked = normalizeUnlockedDynasties(
      latest.unlockedDynastyIds,
      latest.lineage
    );

    const nextReign = createNewReign(latest.lineage, {
      dynastyIndex: safeIndex,
      dynastyYear: 1,
    });
    const nextMissionIds = refillActiveMissions(
      [],
      latest.completedMissionIds,
      chosenDynasty.id,
      3
    );

    const updatedPersistence = {
      ...latest,
      dynastyIndex: safeIndex,
      dynastyYear: 1,
      activeReign: null,
      activeMissionIds: nextMissionIds,
      unlockedDynastyIds: latestUnlocked,
    };

    persistenceRef.current = updatedPersistence;
    savePersistence(updatedPersistence);
    setPersistence(updatedPersistence);

    gameStateRef.current = nextReign;
    setGameState(nextReign);
    setPreviewDirection(null);
    setIsNewRecord(false);
    setPulseKey(0);

    playDynastyChange(chosenDynasty.id);
    setAmbienceDynasty(chosenDynasty.id);
  }, []);

  const handleStart = useCallback(async () => {
    const currentPersistence = persistenceRef.current;
    const activeIdx =
      gameStateRef.current?.dynastyIndex ?? currentPersistence.dynastyIndex ?? 0;
    const activeDynastyObj = getDynastyByIndex(activeIdx);
    const activeId = gameStateRef.current?.dynasty?.id ?? activeDynastyObj.id;

    await loadDynastyDeck(activeId);
    if (!gameStateRef.current?.currentCard && gameStateRef.current?.status === 'playing') {
      const saved = persistenceRef.current.activeReign;
      const hydrated = saved ? rehydrateReign(saved) : null;
      const readyReign =
        hydrated ||
        createNewReign(persistenceRef.current.lineage, {
          dynastyIndex: activeIdx,
          dynastyYear: gameStateRef.current?.dynastyYear ?? persistenceRef.current.dynastyYear ?? 1,
        });
      gameStateRef.current = readyReign;
      setGameState(readyReign);
    }

    startAmbience(activeId);
    playCoronation(activeId);
    setPreviewDirection(null);
    setIsNewRecord(false);
    setPulseKey(0);
    setScreen('playing');
  }, []);

  const handleNewReign = useCallback(async () => {
    const current = persistenceRef.current;
    const dynastyIndex = current.dynastyIndex ?? 0;
    const chosenDynasty = getDynastyByIndex(dynastyIndex);
    await loadDynastyDeck(chosenDynasty.id);

    const latest = persistenceRef.current;
    const nextReign = createNewReign(latest.lineage, {
      dynastyIndex,
      dynastyYear: 1,
      skipMemoryCard: true,
    });
    const nextMissionIds = refillActiveMissions(
      latest.activeMissionIds,
      latest.completedMissionIds,
      chosenDynasty.id,
      3
    );
    const updatedPersistence = {
      ...latest,
      dynastyYear: 1,
      activeReign: null,
      activeMissionIds: nextMissionIds,
    };

    persistenceRef.current = updatedPersistence;
    savePersistence(updatedPersistence);
    setPersistence(updatedPersistence);

    gameStateRef.current = nextReign;
    setGameState(nextReign);
    startAmbience(chosenDynasty.id);
    playCoronation(chosenDynasty.id);
    setPreviewDirection(null);
    setIsNewRecord(false);
    setPulseKey(0);
    setScreen('playing');
  }, []);

  const closeMobileLedger = useCallback(() => {
    sheetTouchStartYRef.current = null;
    sheetDragYRef.current = 0;
    setIsSheetDragging(false);
    setSheetDragY(0);
    setIsMobileLedgerOpen(false);
  }, []);

  const handleSheetTouchStart = useCallback((event) => {
    if (event.touches.length !== 1) return;
    sheetTouchStartYRef.current = event.touches[0].clientY;
    sheetDragYRef.current = 0;
    setIsSheetDragging(true);
  }, []);

  const handleSheetTouchMove = useCallback((event) => {
    if (sheetTouchStartYRef.current === null || event.touches.length !== 1) return;
    const dy = event.touches[0].clientY - sheetTouchStartYRef.current;
    const nextY = dy > 0 ? dy : 0;
    sheetDragYRef.current = nextY;
    setSheetDragY(nextY);
  }, []);

  const handleSheetTouchEnd = useCallback(() => {
    if (sheetTouchStartYRef.current === null) return;
    const dragged = sheetDragYRef.current;
    sheetTouchStartYRef.current = null;
    sheetDragYRef.current = 0;
    setIsSheetDragging(false);
    setSheetDragY(0);
    if (dragged >= 72) {
      setIsMobileLedgerOpen(false);
    }
  }, []);

  useEffect(() => {
    if (!isMobileLedgerOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeMobileLedger();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closeMobileLedger, isMobileLedgerOpen]);

  const handleReturnToTitle = useCallback(() => {
    playPaperHover();
    setPreviewDirection(null);
    closeMobileLedger();
    setScreen('title');
  }, [closeMobileLedger]);

  const handleChoose = useCallback(
    (direction) => {
      const prev = gameStateRef.current;
      if (!prev || prev.status !== 'playing' || !prev.currentCard) {
        return;
      }

      const prevCrises = getActiveCrises(prev.stats);
      const prevDynastyId =
        prev.dynasty?.id ?? getDynastyByIndex(prev.dynastyIndex ?? 0).id;
      const chosenChoice = direction === 'left' ? prev.currentCard.left : prev.currentCard.right;
      const prevScene = detectCapitalScene({
        dynastyId: prevDynastyId,
        dynastyYear: prev.dynastyYear ?? 1,
        stats: prev.stats,
        flags: prev.flags,
        activeCrises: prevCrises,
        currentCard: prev.currentCard,
      });

      setPreviewDirection(null);
      setPulseKey((k) => k + 1);
      playCardCommit(direction, {
        dynastyId: prevDynastyId,
        hasCrisis: prevCrises.length > 0,
      });

      const currentBefore = persistenceRef.current;
      const dipLog = currentBefore.diplomacyLog || {};
      let alliedCount = 0;
      let hostileCount = 0;
      for (const nation of DIPLOMACY_NATIONS) {
        const status = getDiplomacyStatus(dipLog[nation.id]);
        if (status.code === 'ally') alliedCount += 1;
        if (status.code === 'hostile') hostileCount += 1;
      }

      const next = applyChoice(prev, direction, Math.random, {
        diplomacySummary: { alliedCount, hostileCount },
      });
      const current = persistenceRef.current;
      const prevSeenEvents = Array.isArray(current.seenEventIds)
        ? current.seenEventIds
        : [];
      const chosenEventId = prev.currentCard?.eventId;
      const nextSeenEventIds =
        chosenEventId && !prevSeenEvents.includes(chosenEventId)
          ? [...prevSeenEvents, chosenEventId]
          : prevSeenEvents;
      const nextDiplomacyLog = updateDiplomacyLog(
        current.diplomacyLog,
        prev.currentCard,
        chosenChoice,
        prevScene.diplomacyOrigin
      );

      const nextDynastyIndex =
        Number.isInteger(next.dynastyIndex) ? next.dynastyIndex : current.dynastyIndex;
      const nextDynastyYear =
        Number.isFinite(next.dynastyYear) ? next.dynastyYear : current.dynastyYear;

      const missionResult = evaluateMissions(
        next,
        current.activeMissionIds,
        current.completedMissionIds
      );

      // Update Reign Vow mission counter & check completion immediately
      let finalNext = next;
      if (missionResult.newlyCompleted.length > 0) {
        playMissionComplete();
        triggerMissionToast(missionResult.newlyCompleted[0]);
        if (finalNext.reignVow && !finalNext.reignVow.completed) {
          const updatedCount = (finalNext.reignVow.missionsCompleted ?? 0) + missionResult.newlyCompleted.length;
          const nextVow = { ...finalNext.reignVow, missionsCompleted: updatedCount };
          const vowDef = REIGN_VOWS[nextVow.id];
          if (vowDef?.check({ ...finalNext, reignVow: nextVow })) {
            nextVow.completed = true;
            const nextRelics = Array.isArray(finalNext.relics) ? [...finalNext.relics] : [];
            if (vowDef.rewardRelicId && !nextRelics.includes(vowDef.rewardRelicId) && nextRelics.length < 3) {
              nextRelics.push(vowDef.rewardRelicId);
            }
            finalNext = {
              ...finalNext,
              reignVow: nextVow,
              relics: nextRelics,
              lastSystemNote: finalNext.lastSystemNote || `Voto cumprido: ${vowDef.title}!`,
            };
          } else {
            finalNext = { ...finalNext, reignVow: nextVow };
          }
        }
      }

      gameStateRef.current = finalNext;
      setGameState(finalNext);

      // Track completed trials per dynasty & Golden Age achievement
      const dynastyIdForTrials = finalNext.dynasty?.id ?? prevDynastyId;
      const prevTrialsByDynasty = current.completedTrialsByDynasty || {};
      const nextTrialsByDynasty = {
        ...prevTrialsByDynasty,
        [dynastyIdForTrials]: Array.isArray(finalNext.completedTrials)
          ? finalNext.completedTrials
          : prevTrialsByDynasty[dynastyIdForTrials] || [],
      };
      const prevGolden = Array.isArray(current.goldenAgeDynasties) ? current.goldenAgeDynasties : [];
      const achievedGolden =
        (nextTrialsByDynasty[dynastyIdForTrials]?.length ?? 0) >= 3 &&
        (finalNext.dynastyYear ?? 1) >= 350;
      const nextGolden =
        achievedGolden && !prevGolden.includes(dynastyIdForTrials)
          ? [...prevGolden, dynastyIdForTrials]
          : prevGolden;

      if (finalNext.lastSystemNote) {
        triggerMissionToast({
          hanzi: finalNext.lastTrialResult?.won ? '勝' : finalNext.activeConspiracy ? '諜' : '璽',
          title: finalNext.lastSystemNote,
        });
      }

      const prevHeirloomsByDynasty = current.heirloomsByDynasty || {};
      const nextHeirloomsByDynasty = {
        ...prevHeirloomsByDynasty,
        [dynastyIdForTrials]: Array.isArray(finalNext.heirlooms)
          ? finalNext.heirlooms
          : prevHeirloomsByDynasty[dynastyIdForTrials] || [],
      };

      if (finalNext.status === 'dead' && prev.status === 'playing') {
        playDeathGong();
        setScreen('dead');

        const yearsRuled = finalNext.year;
        const recordBroken = yearsRuled > current.bestYears;
        const isFall = Boolean(finalNext.deathCause?.isDynastyFall);
        const newEntry = {
          reignNumber: finalNext.emperor.reignNumber,
          name: finalNext.emperor.name,
          dynasty: finalNext.emperor.dynasty,
          dynastyId: finalNext.emperor.dynastyId ?? finalNext.dynasty?.id ?? prevDynastyId,
          eraName: finalNext.emperor.eraName,
          years: yearsRuled,
          dynastyYear: isFall ? 1 : nextDynastyYear,
          deathKey: finalNext.deathCause.key,
          deathTitle: finalNext.deathCause.title,
          epithet: finalNext.deathCause.epithet || '',
          chronicleSummary: finalNext.deathCause.chronicleSummary || '',
        };
        const nextUnlockedDynastyIds = normalizeUnlockedDynasties(
          current.unlockedDynastyIds,
          [newEntry, ...current.lineage]
        );
        const updatedPersistence = {
          bestYears: Math.max(current.bestYears, yearsRuled),
          lineage: [newEntry, ...current.lineage].slice(0, 50),
          dynastyIndex: nextDynastyIndex,
          dynastyYear: isFall ? 1 : nextDynastyYear,
          activeReign: null,
          activeMissionIds: missionResult.activeMissionIds,
          completedMissionIds: missionResult.completedMissionIds,
          seenEventIds: nextSeenEventIds,
          unlockedDynastyIds: nextUnlockedDynastyIds,
          diplomacyLog: nextDiplomacyLog,
          completedTrialsByDynasty: isFall
            ? { ...nextTrialsByDynasty, [dynastyIdForTrials]: [] }
            : nextTrialsByDynasty,
          goldenAgeDynasties: nextGolden,
          consecutiveShortReigns: isFall ? 0 : finalNext.consecutiveShortReigns ?? 0,
          heirloomsByDynasty: isFall
            ? { ...nextHeirloomsByDynasty, [dynastyIdForTrials]: [] }
            : nextHeirloomsByDynasty,
        };
        persistenceRef.current = updatedPersistence;
        savePersistence(updatedPersistence);
        setPersistence(updatedPersistence);
        setIsNewRecord(recordBroken);
        return;
      }

      let nextLineage = current.lineage;
      let nextBestYears = current.bestYears;
      if (finalNext.completedEmperor) {
        nextLineage = [finalNext.completedEmperor, ...current.lineage].slice(0, 50);
        nextBestYears = Math.max(current.bestYears, finalNext.completedEmperor.years ?? 0);
      }

      const nextUnlockedDynastyIds = normalizeUnlockedDynasties(
        finalNext.dynasty?.id
          ? [...(current.unlockedDynastyIds || []), finalNext.dynasty.id]
          : current.unlockedDynastyIds,
        nextLineage
      );

      const updatedPersistence = {
        bestYears: nextBestYears,
        lineage: nextLineage,
        dynastyIndex: nextDynastyIndex,
        dynastyYear: nextDynastyYear,
        activeReign: serializeReign(finalNext),
        activeMissionIds: missionResult.activeMissionIds,
        completedMissionIds: missionResult.completedMissionIds,
        seenEventIds: nextSeenEventIds,
        unlockedDynastyIds: nextUnlockedDynastyIds,
        diplomacyLog: nextDiplomacyLog,
        completedTrialsByDynasty: nextTrialsByDynasty,
        goldenAgeDynasties: nextGolden,
        consecutiveShortReigns: finalNext.consecutiveShortReigns ?? 0,
        heirloomsByDynasty: nextHeirloomsByDynasty,
      };
      persistenceRef.current = updatedPersistence;
      savePersistence(updatedPersistence);
      setPersistence(updatedPersistence);

      if (finalNext.dynastyChanged && finalNext.dynasty) {
        setAmbienceDynasty(finalNext.dynasty.id);
        playDynastyChange(finalNext.dynasty.id);
        triggerDynastyCeremony(finalNext.dynasty);
      } else {
        const prevKeys = new Set(prevCrises.map((c) => c.key));
        const nextCrises = getActiveCrises(finalNext.stats);
        const enteredNewCrisis = nextCrises.some((c) => !prevKeys.has(c.key));
        if (enteredNewCrisis) {
          playDangerDrum();
        }
      }
    },
    [triggerDynastyCeremony, triggerMissionToast]
  );

  const handleRestart = useCallback(
    async (successorOptions = {}) => {
      const current = persistenceRef.current;
      const interregnumYears = gameStateRef.current?.interregnumYears ?? 0;
      const willAdvanceDynasty =
        interregnumYears > 0 && (current.dynastyYear ?? 1) + interregnumYears > DYNASTY_DURATION;
      const targetDynastyIndex = willAdvanceDynasty
        ? ((current.dynastyIndex ?? 0) + 1) % DYNASTIES.length
        : current.dynastyIndex ?? 0;
      const targetDynasty = getDynastyByIndex(targetDynastyIndex);
      await loadDynastyDeck(targetDynasty.id);

      const latest = persistenceRef.current;
      const completedTrials = latest.completedTrialsByDynasty?.[targetDynasty.id] || [];
      const heirlooms = latest.heirloomsByDynasty?.[targetDynasty.id] || [];
      const nextReign = createNewReign(latest.lineage, {
        dynastyIndex: latest.dynastyIndex,
        dynastyYear: latest.dynastyYear,
        interregnumYears,
        customName: successorOptions?.customName || '',
        heirArchetypeId: successorOptions?.heirArchetypeId || null,
        vowId: successorOptions?.vowId || null,
        completedTrials,
        heirlooms,
        consecutiveShortReigns: latest.consecutiveShortReigns ?? 0,
      });
      const nextMissionIds = refillActiveMissions(
        latest.activeMissionIds,
        latest.completedMissionIds,
        nextReign.dynasty.id,
        3
      );
      const nextUnlockedDynastyIds = normalizeUnlockedDynasties(
        [...(latest.unlockedDynastyIds || []), nextReign.dynasty.id],
        latest.lineage
      );
      const updatedPersistence = {
        ...latest,
        dynastyIndex: nextReign.dynastyIndex,
        dynastyYear: nextReign.dynastyYear,
        activeReign: serializeReign(nextReign),
        activeMissionIds: nextMissionIds,
        unlockedDynastyIds: nextUnlockedDynastyIds,
      };
      persistenceRef.current = updatedPersistence;
      savePersistence(updatedPersistence);
      setPersistence(updatedPersistence);

      startAmbience(nextReign.dynasty.id);
      if (nextReign.dynastyChanged) {
        setAmbienceDynasty(nextReign.dynasty.id);
        playDynastyChange(nextReign.dynasty.id);
        triggerDynastyCeremony(nextReign.dynasty);
      } else {
        playCoronation(nextReign.dynasty.id);
      }

      setPreviewDirection(null);
      setIsNewRecord(false);
      setPulseKey(0);
      gameStateRef.current = nextReign;
      setGameState(nextReign);
      setScreen('playing');
    },
    [triggerDynastyCeremony]
  );

  const handleDynastyReset = useCallback(async () => {
    const current = persistenceRef.current;
    const targetDynastyIndex = current.dynastyIndex ?? 0;
    const targetDynasty = getDynastyByIndex(targetDynastyIndex);
    await loadDynastyDeck(targetDynasty.id);

    const latest = persistenceRef.current;
    const nextReign = createNewReign(latest.lineage, {
      dynastyIndex: targetDynastyIndex,
      dynastyYear: 1,
      skipMemoryCard: true,
      completedTrials: [],
      consecutiveShortReigns: 0,
    });
    const nextMissionIds = refillActiveMissions(
      [],
      latest.completedMissionIds,
      targetDynasty.id,
      3
    );
    const updatedPersistence = {
      ...latest,
      dynastyIndex: targetDynastyIndex,
      dynastyYear: 1,
      activeReign: serializeReign(nextReign),
      activeMissionIds: nextMissionIds,
      completedTrialsByDynasty: {
        ...(latest.completedTrialsByDynasty || {}),
        [targetDynasty.id]: [],
      },
      heirloomsByDynasty: {
        ...(latest.heirloomsByDynasty || {}),
        [targetDynasty.id]: [],
      },
      consecutiveShortReigns: 0,
    };
    persistenceRef.current = updatedPersistence;
    savePersistence(updatedPersistence);
    setPersistence(updatedPersistence);

    startAmbience(targetDynasty.id);
    playCoronation(targetDynasty.id);
    setPreviewDirection(null);
    setIsNewRecord(false);
    setPulseKey(0);
    gameStateRef.current = nextReign;
    setGameState(nextReign);
    setScreen('playing');
  }, []);

  const handleInvokeRelic = useCallback(
    (relicId) => {
      const prev = gameStateRef.current;
      if (!prev || prev.status !== 'playing') return;
      const next = invokeRelic(prev, relicId);
      if (next === prev) return;
      playDragonSeal();
      setPulseKey((k) => k + 1);
      gameStateRef.current = next;
      setGameState(next);
      if (next.lastSystemNote) {
        triggerMissionToast({ hanzi: '寶', title: next.lastSystemNote });
      }
      const updatedPersistence = {
        ...persistenceRef.current,
        activeReign: serializeReign(next),
      };
      persistenceRef.current = updatedPersistence;
      savePersistence(updatedPersistence);
      setPersistence(updatedPersistence);
    },
    [triggerMissionToast]
  );

  const handleCourtAudience = useCallback(
    (advisorId, actionId) => {
      const prev = gameStateRef.current;
      if (!prev || prev.status !== 'playing') return;
      const next = performCourtAudience(prev, advisorId, actionId);
      if (next === prev) return;
      playPaperHover();
      setPulseKey((k) => k + 1);
      gameStateRef.current = next;
      setGameState(next);
      if (next.lastSystemNote) {
        triggerMissionToast({ hanzi: '廷', title: next.lastSystemNote });
      }
      const updatedPersistence = {
        ...persistenceRef.current,
        activeReign: serializeReign(next),
      };
      persistenceRef.current = updatedPersistence;
      savePersistence(updatedPersistence);
      setPersistence(updatedPersistence);
    },
    [triggerMissionToast]
  );

  const handleOpenLineage = useCallback(() => {
    playChronicleOpen();
    setIsLineageOpen(true);
  }, []);

  const handleCloseLineage = useCallback(() => {
    setIsLineageOpen(false);
  }, []);

  const handleToggleAudioMenu = useCallback(() => {
    setIsAudioMenuOpen((prev) => !prev);
  }, []);

  const handleToggleAmbience = useCallback(() => {
    const next = toggleAmbienceMute();
    setAudioSettings(next);
  }, []);

  const handleToggleSfx = useCallback(() => {
    const next = toggleSfxMute();
    setAudioSettings(next);
    if (!next.muted && !next.sfxMuted) {
      playPaperHover();
    }
  }, []);

  const handleToggleMute = useCallback(() => {
    toggleMute();
    const next = getAudioSettings();
    setAudioSettings(next);
    if (!next.muted && !next.sfxMuted) {
      playPaperHover();
    }
  }, []);

  const handlePreviewChange = useCallback((dir) => {
    setPreviewDirection(dir);
  }, []);

  const dynastyYear = gameState.dynastyYear ?? persistence.dynastyYear ?? 1;
  const currentSeason = useMemo(
    () => getSeasonForTurn(gameState.turn ?? 0, gameState.year ?? 1),
    [gameState.turn, gameState.year]
  );
  const currentAct = useMemo(() => getDynastyAct(dynastyYear), [dynastyYear]);
  const currentAdvisorMood = useMemo(() => {
    const charId = gameState.currentCard?.characterId;
    if (!charId) return 'neutro';
    return getAdvisorMood(gameState.courtLoyalty?.[charId] ?? 0);
  }, [gameState.currentCard?.characterId, gameState.courtLoyalty]);

  // Reactive scene soundscape (distant war drum, gentle rain wash, omen bell)
  useEffect(() => {
    if (screen !== 'playing' || !gameState.currentCard) {
      setSceneMood(null);
      return undefined;
    }
    const scene = detectCapitalScene({
      dynastyId: activeDynasty.id,
      dynastyYear,
      stats: gameState.stats,
      flags: gameState.flags,
      activeCrises,
      currentCard: gameState.currentCard,
    });
    setSceneMood(scene.effects);
    return undefined;
  }, [screen, activeDynasty.id, dynastyYear, gameState.stats, gameState.flags, activeCrises, gameState.currentCard]);

  const handleInvokeDragonSeal = useCallback(() => {
    const prev = gameStateRef.current;
    if (!prev || prev.status !== 'playing' || prev.dragonSealUsed) return;
    const next = invokeDragonSeal(prev);
    if (next === prev) return;

    playDragonSeal();
    setPreviewDirection(null);
    setPulseKey((k) => k + 1);
    gameStateRef.current = next;
    setGameState(next);

    const current = persistenceRef.current;
    const updatedPersistence = {
      ...current,
      activeReign: serializeReign(next),
    };
    persistenceRef.current = updatedPersistence;
    savePersistence(updatedPersistence);
    setPersistence(updatedPersistence);
  }, []);
  const dynastyProgressPct = Math.min(
    100,
    Math.max(1, (dynastyYear / DYNASTY_DURATION) * 100)
  );

  const currentMaxim = useMemo(() => {
    const dynastyMaxim = activeDynasty?.maxim;
    if (!dynastyMaxim) {
      return MAXIMS[(gameState.year - 1) % MAXIMS.length];
    }
    const rotationalPool = [
      dynastyMaxim,
      dynastyMaxim,
      ...MAXIMS.filter((m) => m !== dynastyMaxim),
    ];
    return rotationalPool[(gameState.year - 1) % rotationalPool.length];
  }, [activeDynasty, gameState.year]);

  const progressRatio =
    persistence.bestYears > 0
      ? Math.min(1, gameState.year / Math.max(persistence.bestYears, gameState.year))
      : Math.min(1, gameState.year / 20);

  return (
    <div
      className={`scroll-viewport screen--${screen}`}
      data-dynasty={activeDynasty.id}
      data-crisis-level={activeCrises.length > 0 ? 'active' : 'calm'}
    >
      {/* SVG organic ink-bleed & handmade paper filters */}
      <InkFilters />

      {/* Living full-viewport Shan Shui ink-wash canvas */}
      <SumieCanvas
        stats={gameState.stats}
        screen={screen}
        dynastyId={activeDynasty.id}
        season={currentSeason.id}
      />

      {/* Full-interface thematic Chinese crisis border & omens */}
      <CrisisOverlay crises={activeCrises} />

      {/* Subtle woodblock / silk brocade scroll mounting accents on widescreen monitors */}
      <div className="scroll-edge scroll-edge--left" aria-hidden="true" />
      <div className="scroll-edge scroll-edge--right" aria-hidden="true" />
      <div className="scroll-brocade scroll-brocade--left" aria-hidden="true" />
      <div className="scroll-brocade scroll-brocade--right" aria-hidden="true" />

      {/* Non-blocking ceremonial dynasty transition banner */}
      {ceremonyDynasty && (
        <div
          className="dynasty-ceremony-banner"
          role="status"
          aria-live="polite"
        >
          <span className="dynasty-ceremony-hanzi" aria-hidden="true">
            {ceremonyDynasty.hanzi}
          </span>
          <div className="dynasty-ceremony-copy">
            <span className="dynasty-ceremony-kicker">Novo Ciclo Celestial</span>
            <strong className="dynasty-ceremony-title">
              Dinastia {ceremonyDynasty.name}
            </strong>
            {ceremonyDynasty.eraSubtitle && (
              <span className="dynasty-ceremony-subtitle">
                {ceremonyDynasty.eraSubtitle}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Discreet calligraphic mission completion seal toast */}
      {missionToast && (
        <div
          className="mission-toast"
          role="status"
          aria-live="polite"
        >
          <span className="mission-toast-hanzi" aria-hidden="true">
            {missionToast.hanzi}
          </span>
          <div className="mission-toast-copy">
            <span className="mission-toast-kicker">Mandato Cumprido</span>
            <strong className="mission-toast-title">{missionToast.title}</strong>
          </div>
        </div>
      )}

      {/* Floating top-right bronze bell with separated audio mixer popover */}
      <div className="audio-control-wrap" ref={audioControlRef}>
        <button
          type="button"
          className={`bell-toggle${isAudioMenuOpen ? ' is-open' : ''}`}
          onClick={handleToggleAudioMenu}
          aria-expanded={isAudioMenuOpen}
          aria-haspopup="menu"
          aria-label="Controles de som"
          title="Controles de som"
        >
          <BellIcon
            muted={
              audioSettings.muted ||
              (audioSettings.ambienceMuted && audioSettings.sfxMuted)
            }
            size={20}
          />
        </button>

        {isAudioMenuOpen && (
          <div className="audio-popover" role="menu" aria-label="Configurações de áudio">
            <button
              type="button"
              role="menuitemcheckbox"
              aria-checked={!audioSettings.muted && !audioSettings.ambienceMuted}
              className={`audio-popover-row${
                !audioSettings.muted && !audioSettings.ambienceMuted ? ' is-active' : ''
              }`}
              onClick={handleToggleAmbience}
            >
              <span className="audio-popover-copy">
                <strong>Ambiente</strong>
                <small>Riacho e pássaros</small>
              </span>
              <span className="audio-popover-state">
                {!audioSettings.muted && !audioSettings.ambienceMuted ? 'ON' : 'OFF'}
              </span>
            </button>

            <button
              type="button"
              role="menuitemcheckbox"
              aria-checked={!audioSettings.muted && !audioSettings.sfxMuted}
              className={`audio-popover-row${
                !audioSettings.muted && !audioSettings.sfxMuted ? ' is-active' : ''
              }`}
              onClick={handleToggleSfx}
            >
              <span className="audio-popover-copy">
                <strong>Música e Efeitos</strong>
                <small>Guzheng e cartas</small>
              </span>
              <span className="audio-popover-state">
                {!audioSettings.muted && !audioSettings.sfxMuted ? 'ON' : 'OFF'}
              </span>
            </button>

            <div className="audio-popover-divider" aria-hidden="true" />

            <button
              type="button"
              role="menuitem"
              className="audio-popover-master"
              onClick={handleToggleMute}
            >
              {audioSettings.muted ||
              (audioSettings.ambienceMuted && audioSettings.sfxMuted)
                ? 'Ativar tudo'
                : 'Silenciar tudo'}
            </button>
          </div>
        )}
      </div>

      {screen === 'title' ? (
        <TitleScreen
          bestYears={persistence.bestYears}
          totalReigns={persistence.lineage.length}
          selectedDynastyIndex={
            gameState.dynastyIndex ?? persistence.dynastyIndex ?? 0
          }
          unlockedDynastyIds={persistence.unlockedDynastyIds}
          hasSavedReign={
            (gameState.status === 'playing' && gameState.turn > 0) ||
            Boolean(persistence.activeReign && persistence.activeReign.turn > 0)
          }
          onSelectDynasty={handleSelectDynasty}
          onStart={handleStart}
          onNewReign={handleNewReign}
          onOpenLineage={handleOpenLineage}
        />
      ) : (
        <div className="widescreen-shell">
          {/* LEFT MARGIN FLANK — Tactile vertical woodblock cartouche, marginalia & Anais */}
          <aside className="margin-flank margin-flank--left" aria-label="Identidade Imperial">
            <div className="sovereign-cartouche">
              <div className="sovereign-mark">
                <span className="dynasty-calligraphy" aria-hidden="true">
                  {gameState.emperor.dynastyHanzi}
                </span>
                <div className="sovereign-meta">
                  <span className="sovereign-dynasty">
                    Dinastia {gameState.emperor.dynasty}
                  </span>
                  <strong className="sovereign-name">{gameState.emperor.name}</strong>
                  <span className="sovereign-era">Era “{gameState.emperor.eraName}”</span>
                </div>
              </div>

              <div className="reign-divider" aria-hidden="true" />

              <div className="reign-year-block" aria-label={`Ano ${gameState.year} do reinado`}>
                <span className="reign-year-kicker">Ano do Reinado</span>
                <strong className="reign-year-roman">{toRoman(gameState.year)}</strong>
                <span className="reign-year-arabic">
                  {gameState.year} {gameState.year === 1 ? 'ano' : 'anos'}
                </span>
              </div>

              <div
                className="dynasty-century-progress"
                aria-label={`Ciclo da dinastia: ano ${dynastyYear} de ${DYNASTY_DURATION}`}
              >
                <div className="dynasty-century-meta">
                  <span className="dynasty-century-label">
                    Dinastia · Ano {dynastyYear} / {DYNASTY_DURATION}
                  </span>
                </div>
                <div className="dynasty-century-track" aria-hidden="true">
                  <div
                    className="dynasty-century-fill"
                    style={{ width: `${dynastyProgressPct}%` }}
                  />
                </div>
                <div className="sovereign-season-row" aria-label={`${currentSeason.label} · ${currentAct.fullLabel}`}>
                  <span className={`season-pill season-pill--${currentSeason.tone}`}>
                    <span className="season-hanzi" aria-hidden="true">{currentSeason.hanzi}</span>
                    {currentSeason.label}
                  </span>
                  <span className="act-label">{currentAct.fullLabel}</span>
                </div>
              </div>
            </div>

            {screen === 'playing' && (
                <CapitalMap
                  dynastyId={activeDynasty.id}
                  dynastyYear={dynastyYear}
                  stats={gameState.stats}
                  flags={gameState.flags}
                  activeCrises={activeCrises}
                  currentCard={gameState.currentCard}
                  season={currentSeason.id}
                />
            )}

            {screen === 'playing' && activeMissions.length > 0 && (
              <div className="missions-ledger" aria-label="Mandatos Ativos">
                <span className="marginalia-kicker">Mandatos</span>
                {activeMissions.map((mission) => (
                  <div key={mission.id} className="mission-item">
                    <span className="mission-hanzi" aria-hidden="true">
                      {mission.hanzi}
                    </span>
                    <div className="mission-meta">
                      <span className="mission-title">{mission.title}</span>
                      {typeof mission.progressText === 'function' && (
                        <span className="mission-progress">
                          {mission.progressText(gameState, activeCrises)}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="flank-footer-actions">
              {screen === 'playing' && (
                <button
                  type="button"
                  className={`flank-tally flank-tally--court${gameState.activeConspiracy ? ' has-alert' : ''}`}
                  onClick={() => {
                    playPaperHover();
                    setIsCourtOpen(true);
                  }}
                  aria-label="Abrir Conselho Imperial (Audiência Privada)"
                >
                  <span className="flank-tally-chop" aria-hidden="true">廷</span>
                  <span className="flank-tally-label">Corte</span>
                  <span className="flank-tally-ornament" aria-hidden="true">
                    {gameState.activeConspiracy ? '!' : (gameState.audienceCooldown ?? 0) <= 0 ? '●' : `${gameState.audienceCooldown}t`}
                  </span>
                </button>
              )}
              <button
                type="button"
                className="flank-tally flank-tally--chronicle"
                onClick={handleOpenLineage}
                aria-label={
                  persistence.lineage.length > 0
                    ? `Abrir Anais (${persistence.lineage.length} reinados)`
                    : 'Abrir Anais da Crônica Imperial'
                }
              >
                <span className="flank-tally-chop" aria-hidden="true">史</span>
                <span className="flank-tally-label">Anais</span>
                <span className="flank-tally-ornament" aria-hidden="true">卷</span>
              </button>
              <button
                type="button"
                className="flank-tally flank-tally--home"
                onClick={handleReturnToTitle}
                title="Voltar à Tela Inicial"
                aria-label="Voltar ao Início — Salão do Trono"
              >
                <span className="flank-tally-chop" aria-hidden="true">天</span>
                <span className="flank-tally-label">Início</span>
                <span className="flank-tally-ornament" aria-hidden="true">門</span>
              </button>
            </div>
          </aside>

          {/* CENTER THEATER — Borderless Pillars + Audience Card / Editorial Edict */}
          <main className="center-theater">
            {screen === 'playing' ? (
              gameState.currentCard ? (
              <>
                <StatusBars
                  stats={gameState.stats}
                  previewIndicators={previewIndicators}
                  lastDelta={gameState.lastDelta}
                  pulseKey={pulseKey}
                  crises={activeCrises}
                  isFogged={isCardFogged(gameState)}
                />

                {activeCrises.length > 0 && (
                  <div className="mobile-crisis-bar" role="status" aria-live="polite">
                    {activeCrises.map((crisis) => (
                      <span
                        key={crisis.key}
                        className={`mobile-crisis-chip crisis-omen-item--${crisis.pillar} crisis-omen-item--${crisis.side}`}
                      >
                        <span className="crisis-omen-chop" aria-hidden="true">
                          {crisis.hanzi}
                        </span>
                        <span className="crisis-omen-label">{crisis.label}</span>
                      </span>
                    ))}
                  </div>
                )}

                <SwipeCard
                  key={`${activeDynasty.id}-${gameState.currentCard.id}`}
                  card={gameState.currentCard}
                  dynastyId={activeDynasty.id}
                  advisorMood={currentAdvisorMood}
                  dragonSealUsed={Boolean(gameState.dragonSealUsed)}
                  onInvokeDragonSeal={
                    gameState.currentCard.id !== 'transicao_dinastica'
                      ? handleInvokeDragonSeal
                      : null
                  }
                  activeTrial={gameState.activeTrial}
                  relics={gameState.relics || []}
                  activeRelicBuffs={gameState.activeRelicBuffs}
                  onInvokeRelic={handleInvokeRelic}
                  isFogged={isCardFogged(gameState)}
                  showExactEffects={(gameState.activeRelicBuffs?.starMapTurns ?? 0) > 0}
                  activeConspiracy={gameState.activeConspiracy}
                  heirWhisper={getHeirWhisperForState(gameState)}
                  onChoose={handleChoose}
                  onPreviewChange={handlePreviewChange}
                  onHoverSound={playPaperHover}
                />
              </>
              ) : (
                <div className="deck-loading-note" role="status" aria-live="polite">
                  Abrindo os anais da Dinastia {activeDynasty.name}...
                </div>
              )
            ) : (
              <DeathScreen
                emperor={gameState.emperor}
                yearsRuled={gameState.year}
                dynastyYear={dynastyYear}
                deathCause={gameState.deathCause}
                isNewRecord={isNewRecord}
                suggestedSuccessorName={
                  generateEmperor(
                    (gameState.emperor?.reignNumber ?? 1) + 1,
                    gameState.dynastyIndex ?? persistence.dynastyIndex ?? 0,
                    gameState.emperor
                  ).name
                }
                onRestart={handleRestart}
                onDynastyReset={handleDynastyReset}
                onOpenLineage={handleOpenLineage}
              />
            )}
          </main>

          {/* RIGHT MARGIN FLANK — Alerts, active decrees, vertical brush maxim & timeline */}
          <aside className="margin-flank margin-flank--right" aria-label="Alertas e Decretos da Corte">
            {screen === 'playing' && activeCrises.length > 0 && (
              <div className="flank-crisis-ledger" role="status" aria-live="polite">
                <span className="marginalia-kicker flank-crisis-kicker">Presságios</span>
                {activeCrises.map((crisis) => (
                  <div
                    key={crisis.key}
                    className={`crisis-omen-item crisis-omen-item--${crisis.pillar} crisis-omen-item--${crisis.side} flank-crisis-item`}
                  >
                    <span className="crisis-omen-chop" aria-hidden="true">
                      {crisis.hanzi}
                    </span>
                    <span className="crisis-omen-label">{crisis.label}</span>
                  </div>
                ))}
              </div>
            )}

            {screen === 'playing' && gameState.reignVow && REIGN_VOWS[gameState.reignVow.id] && (
              <div className={`marginalia-list right-flank-vow${gameState.reignVow.completed ? ' is-done' : ''}`}>
                <span className="marginalia-kicker">Voto de Reinado</span>
                <div className="marginalia-entry">
                  <span className="marginalia-stamp">
                    {REIGN_VOWS[gameState.reignVow.id].hanzi} {REIGN_VOWS[gameState.reignVow.id].title}
                  </span>
                  <span className="marginalia-hint">
                    {gameState.reignVow.completed
                      ? 'Cumprido ✓'
                      : REIGN_VOWS[gameState.reignVow.id].progressText(gameState)}
                  </span>
                </div>
              </div>
            )}

            {screen === 'playing' && Array.isArray(gameState.heirlooms) && gameState.heirlooms.length > 0 && (
              <div className="marginalia-list right-flank-heirlooms" aria-label="Tesouro da Linhagem">
                <span className="marginalia-kicker">Tesouro da Linhagem</span>
                {gameState.heirlooms.map((hid) => {
                  const item = DYNASTY_HEIRLOOMS[hid];
                  if (!item) return null;
                  return (
                    <div key={hid} className="marginalia-entry marginalia-entry--heirloom" title={item.description}>
                      <span className="marginalia-stamp">
                        {item.hanzi} {item.title}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            {screen === 'playing' && Array.isArray(gameState.timedPacts) && gameState.timedPacts.length > 0 && (
              <div className="marginalia-list right-flank-pacts" aria-label="Pactos temporários">
                <span className="marginalia-kicker">Cicatrizes & Pactos</span>
                {gameState.timedPacts.map((pact) => {
                  const def = TIMED_PACTS[pact.id];
                  if (!def) return null;
                  return (
                    <div key={pact.id} className="marginalia-entry marginalia-entry--pact">
                      <span className="marginalia-stamp">
                        {def.hanzi} {def.label} ({pact.turnsLeft}t)
                      </span>
                      <span className="marginalia-hint">{def.shortHint}</span>
                    </div>
                  );
                })}
              </div>
            )}

            {gameState.flags.length > 0 && screen === 'playing' && (
              <div className="marginalia-list right-flank-decrees" aria-label="Decretos ativos">
                <span className="marginalia-kicker">Em Vigor</span>
                {gameState.flags.map((flag) => {
                  const hint = FLAG_EFFECTS[flag]?.shortHint;
                  return (
                    <div
                      key={flag}
                      className="marginalia-entry"
                      title={hint || undefined}
                    >
                      <span className="marginalia-stamp">
                        {FLAG_LABELS[flag] || flag}
                      </span>
                      {hint && (
                        <span className="marginalia-hint">{hint}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            <div className="right-flank-ornament" aria-hidden="true">
              <div className="vertical-maxim">{currentMaxim}</div>

              <div className="timeline-brush">
                <div className="timeline-track">
                  <div
                    className="timeline-fill"
                    style={{ height: `${Math.round(progressRatio * 100)}%` }}
                  />
                </div>
                {persistence.bestYears > 0 && (
                  <span className="timeline-record">
                    Recorde {toRoman(persistence.bestYears)}
                  </span>
                )}
              </div>
            </div>
          </aside>

          {/* COMPACT MOBILE FOOTER (only shown on <= 980px viewports) */}
          <footer className="compact-footer">
            <button
              type="button"
              className="compact-court-btn"
              onClick={() => {
                playPaperHover();
                setIsMobileLedgerOpen(true);
              }}
              aria-expanded={isMobileLedgerOpen}
              aria-label={
                activeCrises.length > 0
                  ? `Abrir Mandatos, Presságios (${activeCrises.length}) e Decretos`
                  : 'Abrir Mandatos e Decretos'
              }
            >
              <span className="compact-hanzi">{gameState.emperor.dynastyHanzi}</span>
              <span className="compact-name">
                {gameState.emperor.name} · {toRoman(gameState.year)}
              </span>
              {activeCrises.length + gameState.flags.length > 0 && (
                <span
                  className={`compact-badge${activeCrises.length > 0 ? ' is-alert' : ''}`}
                  aria-hidden="true"
                >
                  {activeCrises.length > 0 ? activeCrises.length : gameState.flags.length}
                </span>
              )}
            </button>
            <div className="compact-footer-actions">
              <button
                type="button"
                className={`compact-tally compact-tally--court${gameState.activeConspiracy ? ' is-alert' : ''}`}
                onClick={() => {
                  playPaperHover();
                  setIsCourtOpen(true);
                }}
                aria-label="Abrir Conselho Imperial"
              >
                <span className="compact-tally-chop" aria-hidden="true">廷</span>
                <span>Corte</span>
              </button>
              <button
                type="button"
                className="compact-tally compact-tally--home"
                onClick={handleReturnToTitle}
                aria-label="Voltar ao Início"
              >
                <span className="compact-tally-chop" aria-hidden="true">天</span>
                <span>Início</span>
              </button>
              <button
                type="button"
                className="compact-tally compact-tally--chronicle"
                onClick={handleOpenLineage}
                aria-label="Abrir Anais"
              >
                <span className="compact-tally-chop" aria-hidden="true">史</span>
                <span>Anais</span>
              </button>
            </div>
          </footer>

          {isMobileLedgerOpen && (
            <div
              className="mobile-ledger-backdrop"
              role="dialog"
              aria-modal="true"
              aria-label="Mandatos e Decretos"
              onClick={closeMobileLedger}
            >
              <div
                className={`mobile-ledger-sheet${isSheetDragging ? ' is-dragging' : ''}`}
                style={
                  sheetDragY > 0
                    ? { transform: `translateY(${sheetDragY}px)` }
                    : undefined
                }
                onClick={(event) => event.stopPropagation()}
              >
                <div
                  className="mobile-ledger-drag-zone"
                  onTouchStart={handleSheetTouchStart}
                  onTouchMove={handleSheetTouchMove}
                  onTouchEnd={handleSheetTouchEnd}
                  onTouchCancel={handleSheetTouchEnd}
                >
                  <div className="mobile-ledger-handle" aria-hidden="true" />
                  <div className="mobile-ledger-head">
                    <div className="mobile-ledger-id">
                      <span className="mobile-ledger-hanzi" aria-hidden="true">
                        {gameState.emperor.dynastyHanzi}
                      </span>
                      <div>
                        <span className="sovereign-dynasty">
                          Dinastia {gameState.emperor.dynasty}
                        </span>
                        <strong className="mobile-ledger-name">
                          {gameState.emperor.name} · Ano {toRoman(gameState.year)}
                        </strong>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="handscroll-close"
                      onClick={closeMobileLedger}
                      aria-label="Fechar Mandatos e Decretos"
                    >
                      ✕
                    </button>
                  </div>
                </div>

                <div className="dynasty-century-progress">
                  <div className="dynasty-century-meta">
                    <span className="dynasty-century-label">
                      Dinastia · Ano {dynastyYear} / {DYNASTY_DURATION}
                    </span>
                  </div>
                  <div className="dynasty-century-track" aria-hidden="true">
                    <div
                      className="dynasty-century-fill"
                      style={{ width: `${dynastyProgressPct}%` }}
                    />
                  </div>
                  <div className="sovereign-season-row" aria-label={`${currentSeason.label} · ${currentAct.fullLabel}`}>
                    <span className={`season-pill season-pill--${currentSeason.tone}`}>
                      <span className="season-hanzi" aria-hidden="true">{currentSeason.hanzi}</span>
                      {currentSeason.label}
                    </span>
                    <span className="act-label">{currentAct.fullLabel}</span>
                  </div>
                </div>

                {activeCrises.length > 0 && (
                  <div
                    className="flank-crisis-ledger mobile-ledger-section"
                    role="status"
                    aria-live="polite"
                  >
                    <span className="marginalia-kicker flank-crisis-kicker">
                      Presságios
                    </span>
                    {activeCrises.map((crisis) => (
                      <div
                        key={crisis.key}
                        className={`crisis-omen-item crisis-omen-item--${crisis.pillar} crisis-omen-item--${crisis.side} flank-crisis-item`}
                      >
                        <span className="crisis-omen-chop" aria-hidden="true">
                          {crisis.hanzi}
                        </span>
                        <span className="crisis-omen-label">{crisis.label}</span>
                      </div>
                    ))}
                  </div>
                )}

                <CapitalMap
                  dynastyId={activeDynasty.id}
                  dynastyYear={dynastyYear}
                  stats={gameState.stats}
                  flags={gameState.flags}
                  activeCrises={activeCrises}
                  currentCard={gameState.currentCard}
                  season={currentSeason.id}
                  compact
                />

                {activeMissions.length > 0 && (
                  <div className="missions-ledger mobile-ledger-section">
                    <span className="marginalia-kicker">Mandatos Ativos</span>
                    {activeMissions.map((mission) => (
                      <div key={mission.id} className="mission-item">
                        <span className="mission-hanzi" aria-hidden="true">
                          {mission.hanzi}
                        </span>
                        <div className="mission-meta">
                          <span className="mission-title">{mission.title}</span>
                          {typeof mission.progressText === 'function' && (
                            <span className="mission-progress">
                              {mission.progressText(gameState, activeCrises)}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {gameState.flags.length > 0 && (
                  <div className="marginalia-list mobile-ledger-section">
                    <span className="marginalia-kicker">Decretos em Vigor</span>
                    {gameState.flags.map((flag) => {
                      const hint = FLAG_EFFECTS[flag]?.shortHint;
                      return (
                        <div key={flag} className="marginalia-entry">
                          <span className="marginalia-stamp">
                            {FLAG_LABELS[flag] || flag}
                          </span>
                          {hint && (
                            <span className="marginalia-hint">{hint}</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      <LineageModal
        isOpen={isLineageOpen}
        onClose={handleCloseLineage}
        bestYears={persistence.bestYears}
        lineage={persistence.lineage}
        currentDynasty={activeDynasty}
        dynastyYear={dynastyYear}
        seenEventIds={persistence.seenEventIds}
        diplomacyLog={persistence.diplomacyLog}
        goldenAgeDynasties={persistence.goldenAgeDynasties}
        heirloomsByDynasty={persistence.heirloomsByDynasty}
      />

      <CourtModal
        isOpen={isCourtOpen}
        onClose={() => setIsCourtOpen(false)}
        courtLoyalty={gameState.courtLoyalty}
        audienceCooldown={gameState.audienceCooldown ?? 0}
        activeConspiracy={gameState.activeConspiracy}
        onAudienceAction={handleCourtAudience}
      />
    </div>
  );
}

export default App;

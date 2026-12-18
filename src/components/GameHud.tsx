import { nextWearable, progressForPrize, ALL_WEARABLES, ALL_FURNITURE, TROPHIES, STICKER_COLLECTIONS } from '../data/motivation';
import { WearableIcon } from '../art/WardrobeArt';
import type { Profile, WardrobeSelection } from '../types/lea';
import React from 'react';
import { createPortal } from 'react-dom';
import { Lightbulb, RotateCcw, ArrowLeft, House, Pencil, ArrowRight } from 'lucide-react';
import { ListenSpeakerIcon } from '../art/CategoryIcons';
import { ThematicCompanion } from '../art/ThematicCompanion';
import { WorldObjectArt } from '../art/WorldObjectArt';
import { buildStarRewardAnnouncement } from '../audio/audioEngine';
import { WORLDS } from '../data/worlds';
import { emitEffectFromEvent } from '../engine/effectsBus';
import { useViewportFit } from '../hooks/useViewportFit';
import {
  CompanionAccessoryId,
  CompanionId,
  CompanionMood,
  WorldId,
  WorldRewardItem,
} from '../types/lea';

interface TopBarProps {
  title: string;
  worldId: WorldId;
  /** Goes one step back (submenu/map/home) */
  onBack?: () => void;
  /** Goes directly to Home */
  onHome: () => void;
  onReplayAudio?: () => void;
  onHint?: () => void;
  showHintBtn?: boolean;
  showHomeBtn?: boolean;
  rightSlot?: React.ReactNode;
  compact?: boolean;
}

/**
 * Exact approved Fantasía contemporánea compact top HUD bar (LEA_diseno_aprobado.html):
 * Back button (left) · World/activity title chip (center) · Hint & Listen buttons (right).
 */
export const ChildTopBar: React.FC<TopBarProps> = ({
  title,
  worldId,
  onBack,
  onHome,
  onReplayAudio,
  onHint,
  showHintBtn = false,
  showHomeBtn = false,
  rightSlot,
  compact = false,
}) => {
  const world = WORLDS[worldId] ?? WORLDS.hadas;
  const fit = useViewportFit();
  const isTight = compact || fit.isUltraCompactHeight || fit.isCompactHeight;
  const handleBackClick = onBack ?? onHome;

  return (
    <header
      className={`flex shrink-0 items-center justify-between gap-2 ${isTight ? 'mb-1.5' : 'mb-2.5'}`}
      data-hud-topbar="true"
    >
      <div className="flex shrink-0 items-center gap-1.5"><button
        type="button"
        onClick={handleBackClick}
        aria-label="Regresar"
        data-testid="hud-back"
        className="lea-iconbtn lea-back-large text-2xl font-bold leading-none"
      >
        <ArrowLeft size={34} strokeWidth={3} aria-hidden="true"/>
      </button>{showHomeBtn&&<button type="button" data-testid="hud-home" aria-label="Ir a Inicio" className="lea-iconbtn lea-activity-home" onClick={onHome}><svg viewBox="0 0 40 40" width="31" height="31" aria-hidden="true"><ellipse cx="20" cy="35" rx="15" ry="3" fill="#8d7a8c" opacity=".15"/><path d="M8 18L20 8 32 18V33Q20 36 8 33Z" fill="#f1d9b5" stroke="#bda18b" strokeWidth="1.5"/><path d="M4 18L18 5Q20 3 22 5L36 18Q37 20 34 22L20 10 6 22Q3 20 4 18Z" fill="#c4a5d0" stroke="#aa8db7" strokeWidth="1.5" strokeLinejoin="round"/><path d="M16 34V24Q20 19 24 24V34Z" fill="#a7c6ae" stroke="#91ae9a" strokeWidth="1.3"/><circle cx="22" cy="28" r="1" fill="#e9c98e"/><rect x="10.5" y="22" width="5" height="6" rx="1.5" fill="#b3d1db"/><rect x="24.5" y="22" width="5" height="6" rx="1.5" fill="#b3d1db"/><path d="M18 7L6 18" stroke="#e8d5ed" strokeWidth="2" strokeLinecap="round"/></svg></button>}</div>

      <div className="min-w-0 flex-1 text-center">
        <strong
          className="inline-block max-w-full truncate rounded-xl px-3 py-1.5 text-[15px] font-extrabold leading-tight sm:text-base"
          style={{ backgroundColor: '#fffdf7', color: 'var(--lea-ink)' }}
        >
          {title}
        </strong>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        {showHintBtn && onHint && (
          <button
            type="button"
            onClick={(e) => {
              emitEffectFromEvent(e, 'hint', world.particleType, { color: '#eabb5c' });
              onHint();
            }}
            aria-label="Pedir una pista"
            data-testid="hud-hint"
            className="lea-iconbtn"
          >
            <Lightbulb className="h-5 w-5" strokeWidth={2.1} />
          </button>
        )}
        {onReplayAudio && (
          <button
            type="button"
            onClick={(e) => {
              emitEffectFromEvent(e, 'tap', world.particleType);
              onReplayAudio();
            }}
            aria-label="Escuchar pregunta"
            data-testid="hud-audio"
            className="lea-iconbtn"
          >
            <ListenSpeakerIcon size={22} />
          </button>
        )}
        {rightSlot}
      </div>
    </header>
  );
};

interface PromptBannerProps {
  text: string;
  companionId: CompanionId;
  accessoryId: CompanionAccessoryId;
  showCompanion: boolean;
  mood: CompanionMood;
  onReplay: () => void;
  round?: number;
  totalRounds?: number;
  mechanicBadge?: string;
}

/**
 * Exact approved 6-segment progress indicator + clean #FFFDF7 question bubble (LEA_diseno_aprobado.html).
 */
export const InstructionBanner: React.FC<PromptBannerProps> = ({
  text,
  onReplay,
  round,
  totalRounds,
}) => {
  const fit = useViewportFit();
  const ultra = fit.isUltraCompactHeight;

  return (
    <div className={`shrink-0 ${ultra ? 'mb-1.5' : 'mb-2.5'}`} data-hud-instruction="true">
      {typeof round === 'number' && typeof totalRounds === 'number' && totalRounds > 0 && (
        <div
          className={`flex items-center gap-1.5 ${ultra ? 'mb-1.5' : 'mb-2.5'}`}
          aria-label={`Actividad ${round} de ${totalRounds}`}
          data-hud-progress="true"
        >
          {Array.from({ length: totalRounds }, (_, i) => {
            const filled = i < round;
            return (
              <i
                key={i}
                className="block h-1.5 flex-1 rounded-full transition-colors duration-300"
                style={{
                  backgroundColor: filled ? 'var(--lea-accent)' : 'rgba(255, 255, 255, 0.65)',
                }}
              />
            );
          })}
          <span
            className="ml-1 text-xs font-extrabold tabular-nums"
            style={{ color: 'var(--lea-ink)' }}
          >
            {round}/{totalRounds}
          </span>
        </div>
      )}

      <button
        type="button"
        onClick={onReplay}
        aria-label="Escuchar instrucción"
        className={`lea-question-card w-full border-0 transition-transform active:scale-[0.99] ${
          ultra ? '!py-2 !text-sm' : ''
        }`}
      >
        {text}
      </button>
    </div>
  );
};

interface ResultProps {
  rewardProfile?: Profile;
  learningRewards?: boolean;
  newPrizeIds?: string[];
  creditedStars?: number;
  onOpenRewards?:()=>void;
  stars: 1 | 2 | 3;
  worldId: WorldId;
  unlockedReward?: WorldRewardItem | null;
  isNewReward?: boolean;
  outfitId?: 'auto'|WorldId;
  companionId: CompanionId;
  accessoryId: CompanionAccessoryId;
  showCompanion: boolean;
  subtitle: string;
  reducedMotion: boolean;
  nextLevelTitle?: string;
  onNextLevel?: () => void;
  onPlayAgain: () => void;
  onReturnActivity?: () => void;
  tracePractice?: boolean;
  onHome: () => void;
}

const CONFETTI_COLORS = ['#e7b34d', '#d98ab9', '#88b995', '#87aed6', '#b79bd5', '#f1c76e', '#e2a38b'];

/**
 * Approved Fantasía contemporánea Session Celebration Screen:
 * Big golden stars, grammatically exact Spanish star heading, circular reward showcase,
 * and clean white primary "Continuar mi aventura →" action.
 */
export const SessionResultCard: React.FC<ResultProps> = ({
  stars,
  rewardProfile,onOpenRewards,newPrizeIds,creditedStars,learningRewards=true,
  worldId,
  unlockedReward,
  isNewReward = true,
  companionId, accessoryId, outfitId, showCompanion,
  subtitle,
  reducedMotion,
  nextLevelTitle,
  onNextLevel,
  onPlayAgain,
  onReturnActivity,tracePractice=false,
  onHome,
}) => {
  const world = WORLDS[worldId] ?? WORLDS.hadas;
  const announcement = buildStarRewardAnnouncement(stars, unlockedReward, isNewReward);
  const rewardTitle = unlockedReward?.name;
  const newId=newPrizeIds?.[0];
  const newGift=ALL_WEARABLES.find(a=>a.id===newId);
  const newTrophy=TROPHIES.find(a=>a.id===newId);
  const newFurniture=ALL_FURNITURE.find(a=>a.id===newId);
  const newSticker=STICKER_COLLECTIONS.flatMap(c=>c.stickers).find(a=>a.id===newId);
  const newPrize=newTrophy??newGift??newFurniture??newSticker;
  const newLabel=newTrophy?'¡Nuevo trofeo!':newGift?'¡Nueva prenda!':newFurniture?'¡Nuevo objeto para tu casita!':'¡Nueva estampita!';
  const nextGift=learningRewards&&rewardProfile?nextWearable(rewardProfile,worldId):undefined;
  const giftProgress=nextGift&&rewardProfile?progressForPrize(rewardProfile,nextGift):undefined;

  return (
    <div
      data-testid="session-result-card"
      className="lea-result-layout relative mx-auto flex min-h-0 w-full flex-1 flex-col items-center justify-center gap-3 py-4 text-center"
    >
      {typeof document !== 'undefined' && createPortal(
        <div className="lea-session-confetti pointer-events-none fixed inset-0 overflow-hidden" data-testid="session-confetti" aria-hidden="true" style={{ zIndex: 100, pointerEvents: 'none' }}>
          {Array.from({ length: reducedMotion ? 24 : stars===3 ? 148 : 84 }, (_, i) => (
            <span
              key={i}
              className="lea-confetti-piece absolute rounded-sm"
              style={{
                left: reducedMotion ? `${(i * 23.7 + 2) % 96}%` : `${[24,76,50][i%3]}%`,
                top: `${reducedMotion ? 8 + (i * 17 % 78) : [42,48,25][i%3]}%`,
                ...(!reducedMotion?{'--confetti-x':`${Math.cos(i*2.399963)* (18+i%39)}vw`,'--confetti-y':`${Math.sin(i*2.399963)*(24+i%34)}vh`,'--confetti-spin':`${180+(i%7)*95}deg`}:{}),
                width: 9 + (i % 3) * 3,
                height: 11 + (i % 2) * 4,
                backgroundColor: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
                opacity: reducedMotion ? .65 : undefined,
                animation: reducedMotion ? 'none' : `lea-confetti-explosion ${3.4 + (i % 5) * .27}s cubic-bezier(.12,.65,.35,1) ${(i % 11) * .045}s both`,
              }}
            />
          ))}
        </div>, document.fullscreenElement ?? document.body
      )}

      <div className="lea-result-celebration" data-testid="result-celebration">
      <div className="lea-result-stars animate-lea-pop flex justify-center gap-2" aria-label={announcement.starHeadline}>
        {[1,2,3].map(idx=><svg key={idx} viewBox="0 0 120 120" width="62" height="62" aria-hidden="true" data-earned={idx<=stars} style={{opacity:idx<=stars?1:.28,animationDelay:`${idx*.13}s`}}>
          <path d="M56 10Q60 2 64 10L78 39 110 43Q119 44 112 51L88 73 94 104Q96 113 88 109L60 94 32 109Q24 113 26 104L32 73 8 51Q1 44 10 43L42 39Z" fill={idx<=stars?'#ffd35b':'#d1c8ba'} stroke="#fff4cc" strokeWidth="4" strokeLinejoin="round"/>
          <path d="M60 15L72 43 99 47 76 66 81 92 60 80 39 92 44 66 21 47 48 43Z" fill="none" stroke="#fff4ba" strokeWidth="2" opacity=".7"/>
          {idx<=stars&&<g className="lea-star-glints" fill="#fffbe7"><path d="M98 9L101 18 110 21 101 24 98 33 95 24 86 21 95 18Z"/><path d="M18 74L20 80 27 82 20 84 18 91 16 84 9 82 16 80Z"/></g>}
          <path d="M40 42Q46 28 52 28" fill="none" stroke="#fff9e7" strokeWidth="5" strokeLinecap="round"/>
        </svg>)}
      </div>

      {/* Exact Spanish star heading */}
      <h2
        className="lea-result-heading rounded-2xl px-4 py-3 text-2xl font-extrabold leading-tight sm:text-[27px]"
        style={{ backgroundColor: '#fffdf7', color: 'var(--lea-ink)' }}
      >
        {announcement.starHeadline}
      </h2>
      </div>

      {/* Reward and caption stay together, companion has its own center column. */}
      <div className="lea-result-prize-group">
      <div
        className="lea-result-reward animate-lea-pop flex h-[152px] w-[152px] items-center justify-center rounded-full p-5 shadow-xs"
        style={{ backgroundColor: '#fffdf7' }}
      >
        {unlockedReward?<WorldObjectArt kind={unlockedReward.objectKind} size={108} />:<span className="text-5xl" aria-hidden="true">★</span>}
      </div>

      {/* Reward name & world subtitle */}
      <div
        className="lea-result-summary max-w-xs rounded-xl px-4 py-2.5"
        style={{ backgroundColor: '#fffdf7', color: 'var(--lea-ink)' }}
      >
        <p className="text-base font-extrabold leading-snug">
          {learningRewards?(unlockedReward?<>{isNewReward?'¡Nuevo tesoro! ':'Ya tienes este tesoro: '}{rewardTitle}</>:'¡Actividad completada!'):'¡Juego completado!'}
        </p>
        <p className="mt-0.5 text-xs font-semibold text-[#595665]">{subtitle}</p>
        {learningRewards&&creditedStars!==undefined&&creditedStars!==stars&&<p className="mt-1 text-xs">Estrellas añadidas a tu saldo: +{creditedStars}</p>}
        {!learningRewards&&<p className="mt-1 text-xs">Las prendas y estrellas de la tienda se ganan aprendiendo. ¡Sigue practicando!</p>}
      </div>

      </div>
      {showCompanion&&<div className="lea-result-companion w-20 shrink-0"><ThematicCompanion worldId={worldId} companionId={companionId} accessory={accessoryId} outfitId={outfitId} wardrobe={rewardProfile?.rewardProgress?.wardrobe} personalized={rewardProfile?.rewardProgress?.customWardrobe} mood="celebrate" decorative reducedMotion={reducedMotion}/></div>}
      {newPrize?<button type="button" onClick={onOpenRewards} className="lea-next-gift" data-testid={newGift?'result-earned-wearable':'result-earned-prize'}>{newGift?<WearableIcon item={newGift}/>:newSticker?<WorldObjectArt kind={newSticker.art} size={40}/>:<span className="text-2xl" aria-hidden="true">{newTrophy?'🏆':'🎁'}</span>}<div className="flex-1 text-left"><strong>{newLabel} {newPrize.name}</strong><span className="block text-xs">{(newPrizeIds?.length??1)>1?'Y '+((newPrizeIds?.length??1)-1)+' más · ':''}Ya está en Mis tesoros.</span></div></button>:nextGift&&giftProgress&&<button type="button" onClick={onOpenRewards} className="lea-next-gift" data-testid="result-next-reward"><WearableIcon item={nextGift}/><div className="flex-1 text-left"><strong>Próximo regalo: {nextGift.name}</strong><span className="block text-xs">{giftProgress.label} · {Math.min(giftProgress.value,giftProgress.target)}/{giftProgress.target}</span><div className="lea-progress-track"><i style={{width:Math.min(100,giftProgress.value/giftProgress.target*100)+'%'}}/></div></div></button>}
      {/* Primary & secondary actions */}
      <div className="lea-result-actions mt-1 flex w-full max-w-[310px] flex-col gap-2.5">
        {onNextLevel && (
          <button
            type="button"
            data-testid="result-continue-btn"
            onClick={onNextLevel}
            className="lea-resume-btn justify-center text-center"
          >
            <b className="text-base font-extrabold">
              {tracePractice?<span className="flex items-center justify-center gap-2"><Pencil size={25}/><span>{nextLevelTitle||'Seguir trazando'}</span><ArrowRight size={20}/></span>:nextLevelTitle ? `${nextLevelTitle} →` : 'Continuar mi aventura →'}
            </b>
          </button>
        )}

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            data-testid="result-repeat-btn"
            onClick={onPlayAgain}
            className="lea-resume-btn justify-center !py-3 text-center"
          >
            <RotateCcw className="h-4 w-4 shrink-0" />
            <b className="text-sm font-extrabold">Repetir</b>
          </button>

          <button
            type="button"
            data-testid="result-home-btn"
            onClick={onHome}
            className="lea-resume-btn justify-center !py-3 text-center"
          >
            <House size={19}/><b className="text-sm font-extrabold">Inicio</b>
          </button>
        </div>
        {onReturnActivity&&<button type="button" data-testid="result-back-activity-btn" onClick={onReturnActivity} className="lea-resume-btn justify-center text-center"><ArrowLeft size={21}/><b>Más actividades</b></button>}
      </div>
    </div>
  );
};

interface ExitConfirmModalProps {
  wardrobe?: WardrobeSelection;
  personalized?: boolean;
  outfitId?: 'auto'|WorldId;
  accessoryId?: CompanionAccessoryId;
  worldId: WorldId;
  open: boolean;
  companionId: CompanionId;
  onStay: () => void;
  onConfirmExit: () => void;
}

/**
 * Gentle visual + spoken confirmation modal when leaving an active game with progress.
 */
export const ExitConfirmModal: React.FC<ExitConfirmModalProps> = ({
  open,
  worldId,
  companionId, outfitId, accessoryId, wardrobe, personalized,
  onStay,
  onConfirmExit,
}) => {
  if (!open) return null;
  return (
    <div
      data-testid="exit-confirm-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#332740]/40 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="¿Quieres salir de este juego?"
    >
      <div
        className="animate-lea-pop flex w-full max-w-sm flex-col items-center gap-3 rounded-3xl p-5 text-center shadow-lg"
        style={{ backgroundColor: '#fffdf7', color: 'var(--lea-ink)' }}
      >
        <div className="w-28"><ThematicCompanion worldId={worldId} companionId={companionId} outfitId={outfitId} accessory={accessoryId} wardrobe={wardrobe} personalized={personalized} mood="curious" decorative /></div>
        <h2 className="text-xl font-extrabold">¿Quieres salir del juego?</h2>
        <p className="text-sm font-semibold text-[#595665]">
          ¿Seguimos jugando o regresamos?
        </p>
        <div className="mt-1 flex w-full gap-2.5">
          <button
            type="button"
            data-testid="exit-stay-btn"
            onClick={onStay}
            className="min-h-12 flex-1 rounded-2xl text-base font-extrabold text-white transition-transform active:scale-95"
            style={{ backgroundColor: 'var(--lea-accent)' }}
          >
            <span aria-hidden="true">▶ </span>Seguir jugando
          </button>
          <button
            type="button"
            data-testid="exit-confirm-btn"
            onClick={onConfirmExit}
            className="min-h-12 flex-1 rounded-2xl bg-[#efeaf5] text-base font-extrabold text-[#463356] transition-transform active:scale-95"
          >
            <span aria-hidden="true">↩ </span>Salir
          </button>
        </div>
      </div>
    </div>
  );
};

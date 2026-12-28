import { useCallback, useEffect, useState } from 'react';
import { SUBJECTS } from '../data/benchmarks2024';
import { EDITAL_CHECKLIST } from '../data/editalChecklist';
import { SYLLABUS_TOPICS } from '../data/syllabus';
import {
  EditalChecklistItem,
  EditalItemProgress,
  EditalPracticeEntry,
  EvolutionMilestone,
  ExamRoundSnapshot,
  FgvAttempt,
  FgvOptionLetter,
  FgvQuestionItem,
  FgvRoundSnapshot,
  KnowledgeRating,
  QuestionAttempt,
  QuestionAttemptEntry,
  QuestionItem,
  StudyDayRecord,
  SubjectId,
  SubjectMeta,
  SyllabusTopic,
  TopicStatus,
  TrainerProfile,
  UserMark,
} from '../types';

const STORAGE_KEY = 'bacen_2027_econ_trainer_v1';

export const DEFAULT_EDITAL_ITEM_PROGRESS: EditalItemProgress = {
  completed: false,
  questionsDone: 0,
  correctCount: 0,
  history: [],
};

export const DEFAULT_PROFILE: TrainerProfile = {
  candidateName: 'Matheus Torrente',
  did2024Exam: true,
  score2024P1: undefined,
  score2024P2: undefined,
  score2024Disc: undefined,
  weeklyHours: 18,
  targetTrack: 'AC',
  subjectRatings: {
    portugues: 2,
    logica_estatistica: 2,
    direito_adm: 2,
    fundamentos_econ: 2,
    macroeconomia: 2,
    microeconomia: 2,
    financas: 2,
    estatistica_econometria: 2,
    cosif: 1,
    discursivas: 2,
  },
  topicStatuses: {},
  questionAttempts: {},
  currentExamRound: 1,
  examRoundsHistory: [],
  questionNotes: {},
  questionFlags: {},
  discursiveDrafts: {
    P3: '',
    P4: '',
  },
  editalProgress: {},
  evolutionHistory: [],
  studyDays: {},
  fgvAttempts: {},
  fgvNotes: {},
  fgvFlags: {},
  fgvCurrentRound: 1,
  fgvRoundsHistory: [],
  fgvDiscursiveDrafts: {},
  edital2026Checks: {},
  edital2026Titles: { academic: 0, experienceYears: 0 },
  lastUpdatedAt: undefined,
};

export function normalizeProfile(parsed: Partial<TrainerProfile>): TrainerProfile {
  const attempts = parsed.questionAttempts ?? {};
  const mergedNotes: Record<number, string> = { ...(parsed.questionNotes ?? {}) };
  const mergedFlags: Record<number, boolean> = { ...(parsed.questionFlags ?? {}) };

  for (const [rawId, att] of Object.entries(attempts)) {
    const qId = Number(rawId);
    if (!Number.isFinite(qId) || !att) continue;
    if (att.selfNote && !mergedNotes[qId]) {
      mergedNotes[qId] = att.selfNote;
    }
    if (att.flaggedForReview && mergedFlags[qId] === undefined) {
      mergedFlags[qId] = true;
    }
  }

  return {
    ...DEFAULT_PROFILE,
    ...parsed,
    candidateName:
      parsed.candidateName && parsed.candidateName.trim() && parsed.candidateName !== 'Candidato(a) BCB 2027'
        ? parsed.candidateName
        : DEFAULT_PROFILE.candidateName,
    subjectRatings: {
      ...DEFAULT_PROFILE.subjectRatings,
      ...(parsed.subjectRatings ?? {}),
    },
    topicStatuses: parsed.topicStatuses ?? {},
    questionAttempts: attempts,
    currentExamRound:
      typeof parsed.currentExamRound === 'number' && parsed.currentExamRound >= 1
        ? parsed.currentExamRound
        : 1,
    examRoundsHistory: Array.isArray(parsed.examRoundsHistory) ? parsed.examRoundsHistory : [],
    questionNotes: mergedNotes,
    questionFlags: mergedFlags,
    discursiveDrafts: {
      ...DEFAULT_PROFILE.discursiveDrafts,
      ...(parsed.discursiveDrafts ?? {}),
    },
    editalProgress: parsed.editalProgress ?? {},
    evolutionHistory: Array.isArray(parsed.evolutionHistory) ? parsed.evolutionHistory : [],
    studyDays: parsed.studyDays && typeof parsed.studyDays === 'object' ? parsed.studyDays : {},
    fgvAttempts: parsed.fgvAttempts && typeof parsed.fgvAttempts === 'object' ? parsed.fgvAttempts : {},
    fgvNotes: parsed.fgvNotes && typeof parsed.fgvNotes === 'object' ? parsed.fgvNotes : {},
    fgvFlags: parsed.fgvFlags && typeof parsed.fgvFlags === 'object' ? parsed.fgvFlags : {},
    fgvCurrentRound:
      typeof parsed.fgvCurrentRound === 'number' && parsed.fgvCurrentRound >= 1
        ? parsed.fgvCurrentRound
        : 1,
    fgvRoundsHistory: Array.isArray(parsed.fgvRoundsHistory) ? parsed.fgvRoundsHistory : [],
    fgvDiscursiveDrafts:
      parsed.fgvDiscursiveDrafts && typeof parsed.fgvDiscursiveDrafts === 'object'
        ? parsed.fgvDiscursiveDrafts
        : {},
    edital2026Checks:
      parsed.edital2026Checks && typeof parsed.edital2026Checks === 'object'
        ? parsed.edital2026Checks
        : {},
    edital2026Titles:
      parsed.edital2026Titles && typeof parsed.edital2026Titles === 'object'
        ? {
            academic: ([0, 1, 3, 5].includes(Number(parsed.edital2026Titles.academic))
              ? Number(parsed.edital2026Titles.academic)
              : 0) as 0 | 1 | 3 | 5,
            experienceYears: Math.min(
              5,
              Math.max(0, Math.floor(Number(parsed.edital2026Titles.experienceYears) || 0))
            ),
          }
        : { academic: 0, experienceYears: 0 },
  };
}

export const MIN_STUDY_SECONDS = 120; // 2 minutos ativos na página
export const MIN_STUDY_INTERACTIONS = 3; // mínimo de 3 interações reais

export function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysToDateKey(dateKey: string, deltaDays: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, (d || 1) + deltaDays, 12, 0, 0);
  return getLocalDateKey(dt);
}

export interface StudyDaysStats {
  qualifiedDaysCount: number;
  currentStreak: number;
  longestStreak: number;
  totalActiveSeconds: number;
  last30DaysQualified: number;
  todayRecord: StudyDayRecord;
}

export function computeStudyDaysStats(
  studyDays: Record<string, StudyDayRecord> | undefined,
  todayKey = getLocalDateKey()
): StudyDaysStats {
  const map = studyDays ?? {};
  const qualifiedSet = new Set<string>();
  let totalActiveSeconds = 0;

  for (const [key, rec] of Object.entries(map)) {
    if (!rec) continue;
    totalActiveSeconds += Math.max(0, rec.activeSeconds || 0);
    if (rec.qualified) {
      qualifiedSet.add(key);
    }
  }

  // Sequência atual (conta hoje se já validado, ou até ontem se hoje ainda está em andamento)
  let currentStreak = 0;
  let cursor = qualifiedSet.has(todayKey) ? todayKey : addDaysToDateKey(todayKey, -1);
  while (qualifiedSet.has(cursor)) {
    currentStreak += 1;
    cursor = addDaysToDateKey(cursor, -1);
  }

  // Maior sequência histórica
  const sortedDates = [...qualifiedSet].sort();
  let longestStreak = 0;
  let running = 0;
  let prevKey: string | null = null;
  for (const key of sortedDates) {
    if (prevKey && addDaysToDateKey(prevKey, 1) === key) {
      running += 1;
    } else {
      running = 1;
    }
    if (running > longestStreak) longestStreak = running;
    prevKey = key;
  }

  // Últimos 30 dias
  let last30DaysQualified = 0;
  for (let i = 0; i < 30; i += 1) {
    const dk = addDaysToDateKey(todayKey, -i);
    if (qualifiedSet.has(dk)) last30DaysQualified += 1;
  }

  const todayRecord: StudyDayRecord = map[todayKey] ?? {
    date: todayKey,
    activeSeconds: 0,
    interactions: 0,
    qualified: false,
  };

  return {
    qualifiedDaysCount: qualifiedSet.size,
    currentStreak,
    longestStreak,
    totalActiveSeconds,
    last30DaysQualified,
    todayRecord,
  };
}

function loadInitialProfile(): TrainerProfile {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<TrainerProfile>;
    return normalizeProfile(parsed);
  } catch {
    return DEFAULT_PROFILE;
  }
}

export interface CebraspeStats {
  totalItems: number;
  answeredCount: number;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  annulledCount: number;
  netScore: number; // +1,00 certo / -0,50 errado / 0 branco / +1,00 anulada (se contabilizada)
  netScoreExcludingAnnulled: number;
  accuracyPercent: number | null;
}

/**
 * Calcula o escore líquido no padrão oficial Cebraspe (+1,00 / -0,50 / 0,00).
 * Por regra do edital, itens anulados ('X') atribuem +1,00 a todos os candidatos no escore oficial da prova.
 */
export function computeCebraspeScore(
  questions: QuestionItem[],
  attempts: Record<number, QuestionAttempt>
): CebraspeStats {
  let answeredCount = 0;
  let correctCount = 0;
  let wrongCount = 0;
  let blankCount = 0;
  let annulledCount = 0;

  for (const q of questions) {
    if (q.officialAnswer === 'X') {
      annulledCount += 1;
      continue;
    }
    const att = attempts[q.id];
    if (!att) {
      continue;
    }
    answeredCount += 1;
    if (att.mark === 'B') {
      blankCount += 1;
    } else if (att.mark === q.officialAnswer) {
      correctCount += 1;
    } else {
      wrongCount += 1;
    }
  }

  const netWithoutAnnulled = correctCount * 1.0 - wrongCount * 0.5;
  const netScore = netWithoutAnnulled + annulledCount * 1.0;
  const judgedNonBlank = correctCount + wrongCount;
  const accuracyPercent = judgedNonBlank > 0 ? (correctCount / judgedNonBlank) * 100 : null;

  return {
    totalItems: questions.length,
    answeredCount,
    correctCount,
    wrongCount,
    blankCount,
    annulledCount,
    netScore,
    netScoreExcludingAnnulled: netWithoutAnnulled,
    accuracyPercent,
  };
}

export interface FgvStats {
  totalItems: number;
  answeredCount: number;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  accuracyPercent: number | null;
}

/**
 * Calcula escore FGV (Múltipla Escolha A–E, +1 por acerto, 0 por erro ou em branco).
 */
export function computeFgvScore(
  questions: FgvQuestionItem[],
  attempts: Record<number, FgvAttempt> = {}
): FgvStats {
  let answeredCount = 0;
  let correctCount = 0;
  let wrongCount = 0;

  for (const q of questions) {
    const att = attempts[q.id];
    if (!att) continue;
    answeredCount += 1;
    if (att.selected === q.correctOption) {
      correctCount += 1;
    } else {
      wrongCount += 1;
    }
  }

  const blankCount = Math.max(0, questions.length - answeredCount);
  const accuracyPercent =
    answeredCount > 0 ? Number(((correctCount / answeredCount) * 100).toFixed(1)) : null;

  return {
    totalItems: questions.length,
    answeredCount,
    correctCount,
    wrongCount,
    blankCount,
    accuracyPercent,
  };
}

export type EditalHealthTier =
  | 'sem_amostra'
  | 'critico'
  | 'atencao'
  | 'competitivo'
  | 'dominado';

export interface EditalItemEvaluation {
  item: EditalChecklistItem;
  completed: boolean;
  externalDone: number;
  externalCorrect: number;
  platform2024Done: number;
  platform2024Correct: number;
  totalQuestions: number;
  totalCorrect: number;
  accuracyPercent: number | null;
  tier: EditalHealthTier;
  tierLabel: string;
  trendDelta: number | null; // diferença em p.p. da última bateria registrada em relação à anterior
  history: EditalPracticeEntry[];
  lastUpdated?: string;
}

export interface EditalGroupSummary {
  groupTitle: string;
  subjectId: SubjectId;
  itemsCount: number;
  completedCount: number;
  totalQuestions: number;
  totalCorrect: number;
  accuracyPercent: number | null;
  tier: EditalHealthTier;
}

export interface EditalSubjectSummary {
  subject: SubjectMeta;
  itemsCount: number;
  completedCount: number;
  completionPercent: number;
  totalQuestions: number;
  totalCorrect: number;
  accuracyPercent: number | null;
  tier: EditalHealthTier;
  weakestItems: EditalItemEvaluation[];
  strongestItems: EditalItemEvaluation[];
}

export interface EditalEvolutionSummary {
  totalItems: number;
  completedItems: number;
  completionPercent: number;
  totalQuestions: number;
  totalCorrect: number;
  overallAccuracyPercent: number | null;
  itemEvaluations: EditalItemEvaluation[];
  bySubject: Record<SubjectId, EditalSubjectSummary>;
  criticalQueue: EditalItemEvaluation[];
  strongestHighlights: EditalItemEvaluation[];
}

export function classifyAccuracyTier(
  accuracy: number | null,
  totalQuestions: number
): { tier: EditalHealthTier; label: string } {
  if (accuracy === null || totalQuestions === 0) {
    return { tier: 'sem_amostra', label: 'Sem amostra' };
  }
  if (accuracy < 60) {
    return { tier: 'critico', label: 'Crítico (< 60%)' };
  }
  if (accuracy < 75) {
    return { tier: 'atencao', label: 'Atenção (60–74%)' };
  }
  if (accuracy < 85) {
    return { tier: 'competitivo', label: 'Competitivo (75–84%)' };
  }
  return {
    tier: 'dominado',
    label: totalQuestions >= 10 ? 'Dominado (≥ 85%)' : 'Ótimo início (≥ 85%)',
  };
}

/**
 * Consolida a evolução em TODOS os itens do edital (treino externo lançado pelo usuário
 * + desempenho opcional nas questões reais de 2024 vinculadas a cada item).
 */
export function computeEditalEvolutionSummary(
  profile: TrainerProfile,
  allQuestions: QuestionItem[],
  includePlatform2024 = true
): EditalEvolutionSummary {
  const questionMap = new Map<number, QuestionItem>();
  for (const q of allQuestions) questionMap.set(q.id, q);

  const itemEvaluations: EditalItemEvaluation[] = EDITAL_CHECKLIST.map((item) => {
    const raw = profile.editalProgress[item.id] ?? DEFAULT_EDITAL_ITEM_PROGRESS;
    const externalDone = Math.max(0, raw.questionsDone || 0);
    const externalCorrect = Math.min(externalDone, Math.max(0, raw.correctCount || 0));

    let platform2024Done = 0;
    let platform2024Correct = 0;
    if (includePlatform2024 && item.relatedQuestionIds.length > 0) {
      for (const qId of item.relatedQuestionIds) {
        const q = questionMap.get(qId);
        const att = profile.questionAttempts[qId];
        if (!q || q.officialAnswer === 'X' || !att || att.mark === 'B') continue;
        platform2024Done += 1;
        if (att.mark === q.officialAnswer) platform2024Correct += 1;
      }
    }

    const totalQuestions = externalDone + platform2024Done;
    const totalCorrect = externalCorrect + platform2024Correct;
    const accuracyPercent =
      totalQuestions > 0 ? Number(((totalCorrect / totalQuestions) * 100).toFixed(1)) : null;

    const { tier, label } = classifyAccuracyTier(accuracyPercent, totalQuestions);

    const history = raw.history ?? [];
    let trendDelta: number | null = null;
    if (history.length >= 2) {
      const latest = history[history.length - 1];
      const prev = history[history.length - 2];
      trendDelta = Number((latest.accuracyPercent - prev.accuracyPercent).toFixed(1));
    }

    return {
      item,
      completed: Boolean(raw.completed),
      externalDone,
      externalCorrect,
      platform2024Done,
      platform2024Correct,
      totalQuestions,
      totalCorrect,
      accuracyPercent,
      tier,
      tierLabel: label,
      trendDelta,
      history,
      lastUpdated: raw.lastUpdated,
    };
  });

  const bySubject = {} as Record<SubjectId, EditalSubjectSummary>;
  for (const subj of SUBJECTS) {
    const items = itemEvaluations.filter((e) => e.item.subjectId === subj.id);
    const completedCount = items.filter((e) => e.completed).length;
    const totalQuestions = items.reduce((acc, e) => acc + e.totalQuestions, 0);
    const totalCorrect = items.reduce((acc, e) => acc + e.totalCorrect, 0);
    const accuracyPercent =
      totalQuestions > 0 ? Number(((totalCorrect / totalQuestions) * 100).toFixed(1)) : null;
    const { tier } = classifyAccuracyTier(accuracyPercent, totalQuestions);

    const practiced = items.filter((e) => e.accuracyPercent !== null);
    const weakestItems = [...practiced]
      .sort((a, b) => (a.accuracyPercent ?? 100) - (b.accuracyPercent ?? 100))
      .slice(0, 3);
    const strongestItems = [...practiced]
      .sort((a, b) => (b.accuracyPercent ?? 0) - (a.accuracyPercent ?? 0))
      .slice(0, 3);

    bySubject[subj.id] = {
      subject: subj,
      itemsCount: items.length,
      completedCount,
      completionPercent: items.length > 0 ? Math.round((completedCount / items.length) * 100) : 0,
      totalQuestions,
      totalCorrect,
      accuracyPercent,
      tier,
      weakestItems,
      strongestItems,
    };
  }

  const completedItems = itemEvaluations.filter((e) => e.completed).length;
  const totalQuestions = itemEvaluations.reduce((acc, e) => acc + e.totalQuestions, 0);
  const totalCorrect = itemEvaluations.reduce((acc, e) => acc + e.totalCorrect, 0);
  const overallAccuracyPercent =
    totalQuestions > 0 ? Number(((totalCorrect / totalQuestions) * 100).toFixed(1)) : null;

  const criticalQueue = itemEvaluations
    .filter((e) => e.accuracyPercent !== null && e.accuracyPercent < 75)
    .sort((a, b) => (a.accuracyPercent ?? 100) - (b.accuracyPercent ?? 100));

  const strongestHighlights = itemEvaluations
    .filter((e) => e.accuracyPercent !== null && e.accuracyPercent >= 80)
    .sort((a, b) => (b.accuracyPercent ?? 0) - (a.accuracyPercent ?? 0));

  return {
    totalItems: itemEvaluations.length,
    completedItems,
    completionPercent:
      itemEvaluations.length > 0
        ? Math.round((completedItems / itemEvaluations.length) * 100)
        : 0,
    totalQuestions,
    totalCorrect,
    overallAccuracyPercent,
    itemEvaluations,
    bySubject,
    criticalQueue,
    strongestHighlights,
  };
}

export interface AdaptiveSubjectPlan {
  subject: SubjectMeta;
  rating: KnowledgeRating;
  gap: number;
  priorityScore: number;
  recommendedSharePercent: number;
  recommendedWeeklyHours: number;
  topicsDone: number;
  topicsTotal: number;
  editalDoneCount: number;
  editalTotalCount: number;
  editalAccuracyPercent: number | null;
  editalQuestionsCount: number;
  coachAdvice: string;
}

/**
 * Algoritmo do Treinador: cruza peso real na prova (P1/P2/P3-P4) × lacuna combinada
 * (autoavaliação 0–4 + desempenho real nos itens do edital) para calibrar as horas semanais.
 */
export function buildAdaptivePlan(
  profile: TrainerProfile,
  editalSummary?: EditalEvolutionSummary
): AdaptiveSubjectPlan[] {
  const effectiveWeight = (s: SubjectMeta): number => {
    if (s.id === 'discursivas') return 28;
    return s.prova === 'P2' ? s.itemsCount * 1.35 : s.itemsCount * 1.0;
  };

  const rows = SUBJECTS.map((subject) => {
    const rating = profile.subjectRatings[subject.id] ?? 2;
    let gap = Math.max(0.4, 4.3 - rating);

    const subjEdital = editalSummary?.bySubject[subject.id];
    const edAcc = subjEdital?.accuracyPercent ?? null;
    const edQs = subjEdital?.totalQuestions ?? 0;

    // Se houver amostra mínima de questões no edital (>= 5), ajusta a lacuna objetivamente
    if (edAcc !== null && edQs >= 5) {
      const empiricalGap = Math.max(0.35, ((95 - edAcc) / 22));
      gap = Number((gap * 0.5 + empiricalGap * 0.5).toFixed(2));
    }

    const weight = effectiveWeight(subject);
    const priorityScore = Number((weight * gap).toFixed(1));

    const subjectTopics = SYLLABUS_TOPICS.filter((t) => t.subjectId === subject.id);
    const topicsDone = subjectTopics.filter(
      (t) => profile.topicStatuses[t.id] === 'dominado'
    ).length;

    const weakLabels = (subjEdital?.weakestItems ?? [])
      .filter((w) => (w.accuracyPercent ?? 100) < 75)
      .slice(0, 2)
      .map((w) => `${w.item.code} (${w.accuracyPercent?.toFixed(0)}%)`);

    let coachAdvice = '';
    if (weakLabels.length > 0) {
      coachAdvice = `Gargalos detectados no seu rastreador: ${weakLabels.join(' e ')}. Ataque esses subitens antes de avançar para simulados gerais.`;
    } else if (rating <= 1) {
      coachAdvice = `Base crítica + alto peso (${subject.weightLabel}): comece pelos pré-requisitos e estude teoria + questões comentadas antes de cronometrar.`;
    } else if (rating === 2) {
      coachAdvice = `Nível intermediário: feche lacunas conceituais nos tópicos-chave e registre baterias de questões por subitem na aba Evolução do Edital.`;
    } else if (rating === 3) {
      coachAdvice = `Bom nível: foque em refinamento Cebraspe (recursos/nuances), treino de velocidade e redução de erros negativos (-0,50).`;
    } else {
      coachAdvice = `Manutenção estratégica: revisão espaçada por questões e simulados para transformar a matéria em pontuação líquida segura.`;
    }

    return {
      subject,
      rating,
      gap,
      priorityScore,
      topicsDone,
      topicsTotal: subjectTopics.length,
      editalDoneCount: subjEdital?.completedCount ?? 0,
      editalTotalCount: subjEdital?.itemsCount ?? 0,
      editalAccuracyPercent: edAcc,
      editalQuestionsCount: edQs,
      coachAdvice,
    };
  });

  const sumPriority = rows.reduce((acc, r) => acc + r.priorityScore, 0) || 1;

  return rows
    .map((r) => {
      const share = (r.priorityScore / sumPriority) * 100;
      const hours = (r.priorityScore / sumPriority) * Math.max(4, profile.weeklyHours);
      return {
        ...r,
        recommendedSharePercent: Math.round(share),
        recommendedWeeklyHours: Number(hours.toFixed(1)),
      };
    })
    .sort((a, b) => b.priorityScore - a.priorityScore);
}

export interface SubjectCalibrationPreview {
  subjectId: SubjectId;
  attemptedCount: number;
  judgedCount: number;
  right: number;
  wrong: number;
  blank: number;
  netScore: number;
  netPercent: number | null;
  rawAccuracyPercent: number | null;
  hasEnoughSample: boolean;
  suggestedRating: KnowledgeRating | null;
}

export interface AutoCalibrationChange {
  subjectId: SubjectId;
  subjectShortName: string;
  previousRating: KnowledgeRating;
  newRating: KnowledgeRating;
  netPercent: number;
  attemptedCount: number;
}

export interface AutoCalibrationResult {
  calibratedCount: number;
  skippedCount: number;
  changes: AutoCalibrationChange[];
}

export function mapNetPercentToRating(netPercent: number): KnowledgeRating {
  if (netPercent < 20) return 0;
  if (netPercent < 42) return 1;
  if (netPercent < 62) return 2;
  if (netPercent < 78) return 3;
  return 4;
}

export function computeSubjectCalibrationFromExam(
  profile: TrainerProfile,
  allQuestions: QuestionItem[]
): Record<SubjectId, SubjectCalibrationPreview> {
  const result = {} as Record<SubjectId, SubjectCalibrationPreview>;

  for (const subject of SUBJECTS) {
    if (subject.id === 'discursivas') {
      result[subject.id] = {
        subjectId: subject.id,
        attemptedCount: 0,
        judgedCount: 0,
        right: 0,
        wrong: 0,
        blank: 0,
        netScore: 0,
        netPercent: null,
        rawAccuracyPercent: null,
        hasEnoughSample: false,
        suggestedRating: null,
      };
      continue;
    }

    let attemptedCount = 0;
    let judgedCount = 0;
    let right = 0;
    let wrong = 0;
    let blank = 0;

    for (const q of allQuestions) {
      if (q.subjectId !== subject.id || q.officialAnswer === 'X') continue;
      const att = profile.questionAttempts[q.id];
      if (!att) continue;
      attemptedCount += 1;
      if (att.mark === 'B') {
        blank += 1;
      } else {
        judgedCount += 1;
        if (att.mark === q.officialAnswer) right += 1;
        else wrong += 1;
      }
    }

    const netScore = Number((right - wrong * 0.5).toFixed(2));
    const netPercent =
      attemptedCount > 0 ? Number(((netScore / attemptedCount) * 100).toFixed(1)) : null;
    const rawAccuracyPercent =
      judgedCount > 0 ? Number(((right / judgedCount) * 100).toFixed(1)) : null;
    const hasEnoughSample = attemptedCount >= 3;
    const suggestedRating =
      hasEnoughSample && netPercent !== null ? mapNetPercentToRating(netPercent) : null;

    result[subject.id] = {
      subjectId: subject.id,
      attemptedCount,
      judgedCount,
      right,
      wrong,
      blank,
      netScore,
      netPercent,
      rawAccuracyPercent,
      hasEnoughSample,
      suggestedRating,
    };
  }

  return result;
}

export interface TopicExamStats {
  attempted: number;
  right: number;
  wrong: number;
  blank: number;
}

export function getTopicExamStats(
  topic: SyllabusTopic,
  profile: TrainerProfile,
  questionMap: Map<number, QuestionItem>
): TopicExamStats {
  let attempted = 0;
  let right = 0;
  let wrong = 0;
  let blank = 0;

  for (const qId of topic.relatedQuestionIds) {
    const q = questionMap.get(qId);
    const att = profile.questionAttempts[qId];
    if (!q || q.officialAnswer === 'X' || !att) continue;
    attempted += 1;
    if (att.mark === 'B') blank += 1;
    else if (att.mark === q.officialAnswer) right += 1;
    else wrong += 1;
  }

  return { attempted, right, wrong, blank };
}

export function getTopicPriorityOrder(
  topics: SyllabusTopic[],
  profile: TrainerProfile,
  allQuestions?: QuestionItem[]
): SyllabusTopic[] {
  const statusWeight: Record<TopicStatus, number> = {
    revisar: 3.2,
    em_estudo: 2.5,
    nao_iniciado: 2.0,
    dominado: 0.4,
  };

  const questionMap = new Map<number, QuestionItem>();
  if (allQuestions) {
    for (const q of allQuestions) questionMap.set(q.id, q);
  }
  const calibrationMap = allQuestions
    ? computeSubjectCalibrationFromExam(profile, allQuestions)
    : null;

  const computeTopicScore = (topic: SyllabusTopic): number => {
    const manualRating = profile.subjectRatings[topic.subjectId] ?? 2;
    const calib = calibrationMap?.[topic.subjectId];
    const effectiveRating =
      calib && calib.hasEnoughSample && calib.suggestedRating !== null
        ? manualRating * 0.5 + calib.suggestedRating * 0.5
        : manualRating;

    const status = profile.topicStatuses[topic.id] ?? 'nao_iniciado';
    const incidenceFactor = 1 + topic.relatedQuestionIds.length * 0.25;

    let empiricalUrgency = 1;
    if (questionMap.size > 0 && topic.relatedQuestionIds.length > 0) {
      const stats = getTopicExamStats(topic, profile, questionMap);
      if (stats.attempted > 0) {
        const missPressure = (stats.wrong * 1.35 + stats.blank * 0.85) / stats.attempted;
        if (missPressure > 0) {
          empiricalUrgency = 1 + missPressure * 0.9;
        } else if (stats.right >= 2) {
          empiricalUrgency = 0.82;
        }
      }
    }

    return (
      (4.5 - effectiveRating) *
      statusWeight[status] *
      incidenceFactor *
      empiricalUrgency
    );
  };

  return [...topics].sort((a, b) => computeTopicScore(b) - computeTopicScore(a));
}

export function buildEvolutionMilestone(
  profile: TrainerProfile,
  allQuestions: QuestionItem[],
  label: string,
  source: EvolutionMilestone['source'],
  overrideExam?: { netScore: number; answeredCount: number },
  note?: string
): EvolutionMilestone {
  const edital = computeEditalEvolutionSummary(profile, allQuestions, true);
  const overall = computeCebraspeScore(allQuestions, profile.questionAttempts);

  const subjectAccuracies: Partial<Record<SubjectId, number>> = {};
  for (const subj of SUBJECTS) {
    const acc = edital.bySubject[subj.id]?.accuracyPercent;
    if (acc !== null && acc !== undefined) {
      subjectAccuracies[subj.id] = Number(acc.toFixed(1));
    }
  }

  return {
    id: `m-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
    label: label.trim() || `Marco de Evolução (${new Date().toLocaleDateString('pt-BR')})`,
    source,
    editalCompletedCount: edital.completedItems,
    editalTotalCount: edital.totalItems,
    editalQuestionsTotal: edital.totalQuestions,
    editalAccuracyPercent:
      edital.overallAccuracyPercent !== null
        ? Number(edital.overallAccuracyPercent.toFixed(1))
        : null,
    exam2024NetScore: Number((overrideExam?.netScore ?? overall.netScore).toFixed(2)),
    exam2024AnsweredCount: overrideExam?.answeredCount ?? overall.answeredCount,
    subjectAccuracies,
    note: note?.trim() || undefined,
  };
}

export type QuestionOutcome = 'correct' | 'wrong' | 'blank' | 'annulled';

export type RoundTransitionType =
  | 'evolved'
  | 'regressed'
  | 'persistent_wrong'
  | 'maintained'
  | 'neutral';

export function getQuestionRoundOutcome(
  q: QuestionItem,
  att?: QuestionAttempt
): QuestionOutcome | null {
  if (!att) return null;
  if (q.officialAnswer === 'X') return 'annulled';
  if (att.mark === 'B') return 'blank';
  return att.mark === q.officialAnswer ? 'correct' : 'wrong';
}

export function getLatestPreviousRoundAttempt(
  questionId: number,
  examRoundsHistory: ExamRoundSnapshot[] = []
): { round: number; attempt: QuestionAttempt } | null {
  for (let i = examRoundsHistory.length - 1; i >= 0; i -= 1) {
    const snap = examRoundsHistory[i];
    const found = snap.attempts?.[questionId];
    if (found) {
      return { round: snap.round, attempt: found };
    }
  }
  return null;
}

export function getQuestionRoundHistoryEntries(
  questionId: number,
  examRoundsHistory: ExamRoundSnapshot[] = [],
  currentRound: number,
  currentAttempt?: QuestionAttempt
): QuestionAttemptEntry[] {
  const entries: QuestionAttemptEntry[] = [];
  for (const snap of examRoundsHistory) {
    const found = snap.attempts?.[questionId];
    if (found) {
      entries.push({
        mark: found.mark,
        answeredAt: found.updatedAt,
        round: snap.round,
      });
    }
  }
  if (currentAttempt) {
    entries.push({
      mark: currentAttempt.mark,
      answeredAt: currentAttempt.updatedAt,
      round: currentRound,
    });
  }
  return entries;
}

export function classifyRoundTransition(
  q: QuestionItem,
  currentAtt?: QuestionAttempt,
  prevAtt?: QuestionAttempt
): RoundTransitionType {
  if (!currentAtt || !prevAtt || q.officialAnswer === 'X') return 'neutral';
  const prevOut = getQuestionRoundOutcome(q, prevAtt);
  const currOut = getQuestionRoundOutcome(q, currentAtt);
  if (!prevOut || !currOut) return 'neutral';
  if ((prevOut === 'wrong' || prevOut === 'blank') && currOut === 'correct') return 'evolved';
  if (prevOut === 'correct' && currOut === 'wrong') return 'regressed';
  if (prevOut === 'wrong' && currOut === 'wrong') return 'persistent_wrong';
  if (prevOut === 'correct' && currOut === 'correct') return 'maintained';
  return 'neutral';
}

export interface RoundComparisonSummary {
  comparableCount: number;
  evolved: number;
  maintained: number;
  regressed: number;
  persistentWrong: number;
  netDelta: number;
}

export function computeRoundComparisonSummary(
  allQuestions: QuestionItem[],
  currentAttempts: Record<number, QuestionAttempt>,
  prevSnapshot: ExamRoundSnapshot
): RoundComparisonSummary {
  let comparableCount = 0;
  let evolved = 0;
  let maintained = 0;
  let regressed = 0;
  let persistentWrong = 0;

  for (const q of allQuestions) {
    const curr = currentAttempts[q.id];
    const prev = prevSnapshot.attempts?.[q.id];
    if (!curr || !prev || q.officialAnswer === 'X') continue;
    comparableCount += 1;
    const t = classifyRoundTransition(q, curr, prev);
    if (t === 'evolved') evolved += 1;
    else if (t === 'maintained') maintained += 1;
    else if (t === 'regressed') regressed += 1;
    else if (t === 'persistent_wrong') persistentWrong += 1;
  }

  const currentStats = computeCebraspeScore(allQuestions, currentAttempts);
  return {
    comparableCount,
    evolved,
    maintained,
    regressed,
    persistentWrong,
    netDelta: Number((currentStats.netScore - prevSnapshot.netScore).toFixed(2)),
  };
}

export function useTrainerState() {
  const [profile, setProfile] = useState<TrainerProfile>(loadInitialProfile);
  const [localMutationSeq, setLocalMutationSeq] = useState(0);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // ignora erro de quota
    }
  }, [profile]);

  const commitMutation = useCallback((updater: (prev: TrainerProfile) => TrainerProfile) => {
    const now = new Date().toISOString();
    setProfile((prev) => ({
      ...updater(prev),
      lastUpdatedAt: now,
    }));
    setLocalMutationSeq((n) => n + 1);
  }, []);

  const updateProfileField = useCallback(
    <K extends keyof TrainerProfile>(field: K, value: TrainerProfile[K]) => {
      commitMutation((prev) => ({ ...prev, [field]: value }));
    },
    [commitMutation]
  );

  const setSubjectRating = useCallback(
    (subjectId: SubjectId, rating: KnowledgeRating) => {
      commitMutation((prev) => ({
        ...prev,
        subjectRatings: {
          ...prev.subjectRatings,
          [subjectId]: rating,
        },
      }));
    },
    [commitMutation]
  );

  const autoCalibrateRatingsFromExam = useCallback(
    (allQuestions: QuestionItem[]): AutoCalibrationResult => {
      const previews = computeSubjectCalibrationFromExam(profile, allQuestions);
      const changes: AutoCalibrationChange[] = [];
      let calibratedCount = 0;
      let skippedCount = 0;
      const nextRatings = { ...profile.subjectRatings };

      for (const subject of SUBJECTS) {
        if (subject.id === 'discursivas') continue;
        const preview = previews[subject.id];
        if (
          !preview ||
          !preview.hasEnoughSample ||
          preview.suggestedRating === null ||
          preview.netPercent === null
        ) {
          skippedCount += 1;
          continue;
        }
        calibratedCount += 1;
        const prevRating = profile.subjectRatings[subject.id] ?? 2;
        nextRatings[subject.id] = preview.suggestedRating;
        if (prevRating !== preview.suggestedRating) {
          changes.push({
            subjectId: subject.id,
            subjectShortName: subject.shortName,
            previousRating: prevRating,
            newRating: preview.suggestedRating,
            netPercent: preview.netPercent,
            attemptedCount: preview.attemptedCount,
          });
        }
      }

      if (calibratedCount > 0) {
        commitMutation((prev) => ({
          ...prev,
          subjectRatings: {
            ...prev.subjectRatings,
            ...nextRatings,
          },
        }));
      }

      return { calibratedCount, skippedCount, changes };
    },
    [commitMutation, profile]
  );

  const setTopicStatus = useCallback(
    (topicId: string, status: TopicStatus) => {
      commitMutation((prev) => ({
        ...prev,
        topicStatuses: {
          ...prev.topicStatuses,
          [topicId]: status,
        },
      }));
    },
    [commitMutation]
  );

  const recordQuestionAttempt = useCallback(
    (questionId: number, mark: UserMark, source: 'lab' | 'simulator' = 'lab') => {
      commitMutation((prev) => {
        const currentRound = prev.currentExamRound ?? 1;
        const existing = prev.questionAttempts[questionId];
        const now = new Date().toISOString();

        const baseHistory: QuestionAttemptEntry[] = existing?.history
          ? [...existing.history]
          : existing
          ? [{ mark: existing.mark, answeredAt: existing.updatedAt, round: currentRound }]
          : [];

        const lastEntry = baseHistory[baseHistory.length - 1];
        const withinQuickCorrectionWindow =
          lastEntry &&
          lastEntry.round === currentRound &&
          Date.now() - Date.parse(lastEntry.answeredAt) < 2 * 60 * 1000;

        let nextHistory: QuestionAttemptEntry[];
        if (lastEntry && lastEntry.round === currentRound && lastEntry.mark === mark) {
          nextHistory = [
            ...baseHistory.slice(0, -1),
            { ...lastEntry, answeredAt: now, source },
          ];
        } else if (withinQuickCorrectionWindow) {
          nextHistory = [
            ...baseHistory.slice(0, -1),
            { mark, answeredAt: now, round: currentRound, source },
          ];
        } else {
          nextHistory = [...baseHistory, { mark, answeredAt: now, round: currentRound, source }];
        }

        const preservedNote = prev.questionNotes?.[questionId] ?? existing?.selfNote;
        const preservedFlag =
          prev.questionFlags?.[questionId] ?? existing?.flaggedForReview ?? false;

        return {
          ...prev,
          questionAttempts: {
            ...prev.questionAttempts,
            [questionId]: {
              ...existing,
              mark,
              updatedAt: now,
              selfNote: preservedNote,
              flaggedForReview: preservedFlag || undefined,
              history: nextHistory,
            },
          },
        };
      });
    },
    [commitMutation]
  );

  const toggleQuestionFlag = useCallback(
    (questionId: number) => {
      commitMutation((prev) => {
        const existing = prev.questionAttempts[questionId];
        const currentFlag =
          prev.questionFlags?.[questionId] ?? existing?.flaggedForReview ?? false;
        const nextFlag = !currentFlag;

        const nextQuestionAttempts = existing
          ? {
              ...prev.questionAttempts,
              [questionId]: {
                ...existing,
                flaggedForReview: nextFlag || undefined,
              },
            }
          : prev.questionAttempts;

        return {
          ...prev,
          questionAttempts: nextQuestionAttempts,
          questionFlags: {
            ...(prev.questionFlags ?? {}),
            [questionId]: nextFlag,
          },
        };
      });
    },
    [commitMutation]
  );

  const setQuestionNote = useCallback(
    (questionId: number, note: string) => {
      commitMutation((prev) => {
        const existing = prev.questionAttempts[questionId];
        const nextQuestionAttempts = existing
          ? {
              ...prev.questionAttempts,
              [questionId]: {
                ...existing,
                selfNote: note,
              },
            }
          : prev.questionAttempts;

        return {
          ...prev,
          questionAttempts: nextQuestionAttempts,
          questionNotes: {
            ...(prev.questionNotes ?? {}),
            [questionId]: note,
          },
        };
      });
    },
    [commitMutation]
  );

  const startNewExamRound = useCallback(
    (
      allQuestions: QuestionItem[],
      options?: { keepFlags?: boolean; saveMilestone?: boolean }
    ) => {
      commitMutation((prev) => {
        const currentRound = prev.currentExamRound ?? 1;
        const existingRounds = prev.examRoundsHistory ?? [];
        const attemptKeys = Object.keys(prev.questionAttempts);

        let nextRoundsHistory = existingRounds;
        let nextEvolutionHistory = prev.evolutionHistory ?? [];

        if (attemptKeys.length > 0) {
          const stats = computeCebraspeScore(allQuestions, prev.questionAttempts);
          const nowIso = new Date().toISOString();

          const snapshot: ExamRoundSnapshot = {
            round: currentRound,
            label: `Rodada ${currentRound}`,
            archivedAt: nowIso,
            attempts: { ...prev.questionAttempts },
            netScore: Number(stats.netScore.toFixed(2)),
            answeredCount: stats.answeredCount,
            correctCount: stats.correctCount,
            wrongCount: stats.wrongCount,
            blankCount: stats.blankCount,
          };
          nextRoundsHistory = [...existingRounds, snapshot];

          if (options?.saveMilestone !== false) {
            const milestone = buildEvolutionMilestone(
              prev,
              allQuestions,
              `Fim da Rodada ${currentRound} (${stats.answeredCount} q.)`,
              'milestone',
              { netScore: stats.netScore, answeredCount: stats.answeredCount },
              `${stats.correctCount}C · ${stats.wrongCount}E · ${stats.blankCount}B · arquivada p/ revisão`
            );
            nextEvolutionHistory = [...nextEvolutionHistory, milestone].sort((a, b) =>
              a.createdAt.localeCompare(b.createdAt)
            );
          }
        }

        const nextFlags: Record<number, boolean> =
          options?.keepFlags === false ? {} : { ...(prev.questionFlags ?? {}) };

        if (options?.keepFlags !== false) {
          for (const [rawId, att] of Object.entries(prev.questionAttempts)) {
            const qId = Number(rawId);
            if (Number.isFinite(qId) && att?.flaggedForReview) {
              nextFlags[qId] = true;
            }
          }
        }

        const nextNotes: Record<number, string> = { ...(prev.questionNotes ?? {}) };
        for (const [rawId, att] of Object.entries(prev.questionAttempts)) {
          const qId = Number(rawId);
          if (Number.isFinite(qId) && att?.selfNote && !nextNotes[qId]) {
            nextNotes[qId] = att.selfNote;
          }
        }

        return {
          ...prev,
          currentExamRound: currentRound + 1,
          examRoundsHistory: nextRoundsHistory,
          evolutionHistory: nextEvolutionHistory,
          questionNotes: nextNotes,
          questionFlags: nextFlags,
          questionAttempts: {},
        };
      });
    },
    [commitMutation]
  );

  const setDiscursiveDraft = useCallback(
    (part: 'P3' | 'P4', text: string) => {
      commitMutation((prev) => ({
        ...prev,
        discursiveDrafts: {
          ...prev.discursiveDrafts,
          [part]: text,
        },
      }));
    },
    [commitMutation]
  );

  // === AÇÕES DO BANCO DE TREINO FGV (MÚLTIPLA ESCOLHA A–E & DISCURSIVAS) ===
  const recordFgvAttempt = useCallback(
    (questionId: number, selected: FgvOptionLetter, eliminated?: FgvOptionLetter[]) => {
      commitMutation((prev) => {
        const round = prev.fgvCurrentRound ?? 1;
        const existing = prev.fgvAttempts?.[questionId];
        return {
          ...prev,
          fgvAttempts: {
            ...(prev.fgvAttempts ?? {}),
            [questionId]: {
              selected,
              updatedAt: new Date().toISOString(),
              round,
              eliminated: eliminated ?? existing?.eliminated,
            },
          },
        };
      });
    },
    [commitMutation]
  );

  const toggleFgvFlag = useCallback(
    (questionId: number) => {
      commitMutation((prev) => {
        const current = Boolean(prev.fgvFlags?.[questionId]);
        return {
          ...prev,
          fgvFlags: {
            ...(prev.fgvFlags ?? {}),
            [questionId]: !current,
          },
        };
      });
    },
    [commitMutation]
  );

  const setFgvNote = useCallback(
    (questionId: number, note: string) => {
      commitMutation((prev) => ({
        ...prev,
        fgvNotes: {
          ...(prev.fgvNotes ?? {}),
          [questionId]: note,
        },
      }));
    },
    [commitMutation]
  );

  const startNewFgvRound = useCallback(
    (fgvQuestions: FgvQuestionItem[], options?: { keepFlags?: boolean }) => {
      commitMutation((prev) => {
        const currentRound = prev.fgvCurrentRound ?? 1;
        const existingAttempts = prev.fgvAttempts ?? {};
        const existingRounds = prev.fgvRoundsHistory ?? [];

        let nextHistory = existingRounds;
        if (Object.keys(existingAttempts).length > 0) {
          const stats = computeFgvScore(fgvQuestions, existingAttempts);
          const snap: FgvRoundSnapshot = {
            round: currentRound,
            archivedAt: new Date().toISOString(),
            answeredCount: stats.answeredCount,
            correctCount: stats.correctCount,
            accuracyPercent: stats.accuracyPercent ?? 0,
          };
          nextHistory = [...existingRounds, snap];
        }

        return {
          ...prev,
          fgvCurrentRound: currentRound + 1,
          fgvRoundsHistory: nextHistory,
          fgvAttempts: {},
          fgvFlags: options?.keepFlags === false ? {} : prev.fgvFlags ?? {},
        };
      });
    },
    [commitMutation]
  );

  const setFgvDiscursiveDraft = useCallback(
    (taskId: string, text: string) => {
      commitMutation((prev) => ({
        ...prev,
        fgvDiscursiveDrafts: {
          ...(prev.fgvDiscursiveDrafts ?? {}),
          [taskId]: text,
        },
      }));
    },
    [commitMutation]
  );

  const toggleEdital2026Check = useCallback(
    (entryId: string) => {
      commitMutation((prev) => {
        const curr = Boolean(prev.edital2026Checks?.[entryId]);
        return {
          ...prev,
          edital2026Checks: {
            ...(prev.edital2026Checks ?? {}),
            [entryId]: !curr,
          },
        };
      });
    },
    [commitMutation]
  );

  const setEdital2026TitlesEstimate = useCallback(
    (academic: 0 | 1 | 3 | 5, experienceYears: number) => {
      const safeYears = Math.min(5, Math.max(0, Math.floor(experienceYears || 0)));
      commitMutation((prev) => ({
        ...prev,
        edital2026Titles: { academic, experienceYears: safeYears },
      }));
    },
    [commitMutation]
  );

  // === AÇÕES DO RASTREADOR DE EVOLUÇÃO DO EDITAL ===
  const toggleEditalItemCompleted = useCallback(
    (itemId: string) => {
      commitMutation((prev) => {
        const existing = prev.editalProgress[itemId] ?? DEFAULT_EDITAL_ITEM_PROGRESS;
        return {
          ...prev,
          editalProgress: {
            ...prev.editalProgress,
            [itemId]: {
              ...existing,
              completed: !existing.completed,
              lastUpdated: new Date().toISOString(),
            },
          },
        };
      });
    },
    [commitMutation]
  );

  const setEditalItemStats = useCallback(
    (itemId: string, questionsDone: number, correctCount: number) => {
      const safeDone = Math.max(0, Math.round(questionsDone));
      const safeCorrect = Math.min(safeDone, Math.max(0, Math.round(correctCount)));
      commitMutation((prev) => {
        const existing = prev.editalProgress[itemId] ?? DEFAULT_EDITAL_ITEM_PROGRESS;
        return {
          ...prev,
          editalProgress: {
            ...prev.editalProgress,
            [itemId]: {
              ...existing,
              questionsDone: safeDone,
              correctCount: safeCorrect,
              lastUpdated: new Date().toISOString(),
            },
          },
        };
      });
    },
    [commitMutation]
  );

  const addEditalPracticeBatch = useCallback(
    (itemId: string, batchQuestions: number, batchCorrect: number, note?: string) => {
      const safeBatchQ = Math.max(1, Math.round(batchQuestions));
      const safeBatchC = Math.min(safeBatchQ, Math.max(0, Math.round(batchCorrect)));
      const acc = Number(((safeBatchC / safeBatchQ) * 100).toFixed(1));
      commitMutation((prev) => {
        const existing = prev.editalProgress[itemId] ?? DEFAULT_EDITAL_ITEM_PROGRESS;
        const entry: EditalPracticeEntry = {
          date: new Date().toISOString(),
          questionsDone: safeBatchQ,
          correctCount: safeBatchC,
          accuracyPercent: acc,
          note: note?.trim() || undefined,
        };
        return {
          ...prev,
          editalProgress: {
            ...prev.editalProgress,
            [itemId]: {
              ...existing,
              questionsDone: (existing.questionsDone || 0) + safeBatchQ,
              correctCount: (existing.correctCount || 0) + safeBatchC,
              lastUpdated: entry.date,
              history: [...(existing.history ?? []), entry],
            },
          },
        };
      });
    },
    [commitMutation]
  );

  const clearEditalItemProgress = useCallback(
    (itemId: string) => {
      commitMutation((prev) => {
        const copy = { ...prev.editalProgress };
        delete copy[itemId];
        return { ...prev, editalProgress: copy };
      });
    },
    [commitMutation]
  );

  // === MARCOS DA EVOLUÇÃO TEMPORAL ===
  const addEvolutionMilestone = useCallback(
    (
      allQuestions: QuestionItem[],
      label: string,
      source: EvolutionMilestone['source'] = 'manual',
      overrideExam?: { netScore: number; answeredCount: number },
      note?: string
    ) => {
      commitMutation((prev) => {
        const milestone = buildEvolutionMilestone(
          prev,
          allQuestions,
          label,
          source,
          overrideExam,
          note
        );
        return {
          ...prev,
          evolutionHistory: [...(prev.evolutionHistory ?? []), milestone],
        };
      });
    },
    [commitMutation]
  );

  const deleteEvolutionMilestone = useCallback(
    (milestoneId: string) => {
      commitMutation((prev) => ({
        ...prev,
        evolutionHistory: (prev.evolutionHistory ?? []).filter((m) => m.id !== milestoneId),
      }));
    },
    [commitMutation]
  );

  const applyCloudProfile = useCallback((parsed: Partial<TrainerProfile>) => {
    setProfile(normalizeProfile(parsed));
  }, []);

  const exportProfileJson = useCallback(() => {
    const slug = (profile.candidateName || 'matheus-torrente')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const blob = new Blob([JSON.stringify(profile, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bacen-2027-${slug || 'treino'}-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [profile]);

  const importProfileJson = useCallback(
    (jsonText: string): boolean => {
      try {
        const parsed = JSON.parse(jsonText) as Partial<TrainerProfile> & {
          profile?: Partial<TrainerProfile>;
        };
        const candidate =
          parsed && parsed.profile && typeof parsed.profile === 'object' ? parsed.profile : parsed;
        if (!candidate || typeof candidate !== 'object' || !candidate.subjectRatings) {
          return false;
        }
        setProfile({
          ...normalizeProfile(candidate),
          lastUpdatedAt: new Date().toISOString(),
        });
        setLocalMutationSeq((n) => n + 1);
        return true;
      } catch {
        return false;
      }
    },
    []
  );

  const recordStudyHeartbeat = useCallback(
    (
      dateKey: string,
      activeSeconds: number,
      interactions: number,
      bumpCloudSync: boolean
    ): boolean => {
      let becameQualifiedNow = false;

      const computeNextStudyDays = (prev: TrainerProfile): Record<string, StudyDayRecord> => {
        const existing = prev.studyDays?.[dateKey];
        const nextSeconds = Math.max(existing?.activeSeconds ?? 0, Math.round(activeSeconds));
        const nextInteractions = Math.max(existing?.interactions ?? 0, Math.round(interactions));
        const wasQualified = Boolean(existing?.qualified);
        const nowQualified =
          wasQualified ||
          (nextSeconds >= MIN_STUDY_SECONDS && nextInteractions >= MIN_STUDY_INTERACTIONS);

        if (!wasQualified && nowQualified) {
          becameQualifiedNow = true;
        }

        const nextRecord: StudyDayRecord = {
          date: dateKey,
          activeSeconds: nextSeconds,
          interactions: nextInteractions,
          qualified: nowQualified,
          qualifiedAt: existing?.qualifiedAt ?? (nowQualified ? new Date().toISOString() : undefined),
        };

        return {
          ...(prev.studyDays ?? {}),
          [dateKey]: nextRecord,
        };
      };

      if (bumpCloudSync) {
        commitMutation((prev) => ({
          ...prev,
          studyDays: computeNextStudyDays(prev),
        }));
      } else {
        setProfile((prev) => ({
          ...prev,
          studyDays: computeNextStudyDays(prev),
        }));
      }

      return becameQualifiedNow;
    },
    [commitMutation]
  );

  const resetProgress = useCallback(() => {
    setProfile(DEFAULT_PROFILE);
    setLocalMutationSeq((n) => n + 1);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignora
    }
  }, []);

  return {
    profile,
    localMutationSeq,
    updateProfileField,
    setSubjectRating,
    autoCalibrateRatingsFromExam,
    setTopicStatus,
    recordQuestionAttempt,
    toggleQuestionFlag,
    setQuestionNote,
    startNewExamRound,
    setDiscursiveDraft,
    recordFgvAttempt,
    toggleFgvFlag,
    setFgvNote,
    startNewFgvRound,
    setFgvDiscursiveDraft,
    toggleEdital2026Check,
    setEdital2026TitlesEstimate,
    toggleEditalItemCompleted,
    setEditalItemStats,
    addEditalPracticeBatch,
    clearEditalItemProgress,
    addEvolutionMilestone,
    deleteEvolutionMilestone,
    recordStudyHeartbeat,
    applyCloudProfile,
    exportProfileJson,
    importProfileJson,
    resetProgress,
  };
}

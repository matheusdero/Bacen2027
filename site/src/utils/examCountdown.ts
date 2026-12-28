import { useEffect, useState } from 'react';

const MS_PER_DAY = 24 * 60 * 60 * 1000;

export const BCB_2027_EXAM_ISO = '2027-04-11T08:00:00-03:00';
const BCB_2027_EXAM_UTC_MIDNIGHT = Date.UTC(2027, 3, 11);

export interface ExamCountdownSnapshot {
  phase: 'upcoming' | 'today' | 'passed';
  /** Dias corridos pelo calendário de Brasília até 11/04/2027. */
  calendarDaysLeft: number;
  /** Decomposição em tempo real até 11/04/2027 às 08h00 (horário de Brasília). */
  liveDays: number;
  liveHours: number;
  liveMinutes: number;
  liveSeconds: number;
  /** Fins de semana completos (par Sáb + Dom) restantes antes do domingo da prova. */
  fullStudyWeekendsLeft: number;
  /** Indica se hoje já é um domingo de estudo restante antes da prova. */
  partialCurrentSunday: boolean;
  /** Quantidade total de sábados entre hoje e a véspera (10/04/2027). */
  saturdaysLeft: number;
  /** Quantidade total de domingos de estudo antes do domingo da prova (03/01–04/04). */
  sundaysBeforeExamLeft: number;
  /** Dias úteis (Seg–Sex) entre hoje e a sexta pré-prova (09/04/2027). */
  weekdaysLeft: number;
}

function getBrasiliaDateUtcMidnightMs(nowMs: number): number {
  try {
    const fmt = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Sao_Paulo',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    const [y, m, d] = fmt.format(new Date(nowMs)).split('-').map(Number);
    if (y && m && d) {
      return Date.UTC(y, m - 1, d);
    }
  } catch {
    // Fallback para UTC-3 caso Intl/timeZone não esteja disponível
  }
  const shifted = new Date(nowMs - 3 * 3600 * 1000);
  return Date.UTC(shifted.getUTCFullYear(), shifted.getUTCMonth(), shifted.getUTCDate());
}

/**
 * Calcula dias corridos, fins de semana completos, dias úteis e regressiva ao vivo
 * até a data oficial da prova do BCB (11/04/2027 às 08h00 BRT).
 */
export function computeExamCountdown(nowMs: number = Date.now()): ExamCountdownSnapshot {
  const targetMs = Date.parse(BCB_2027_EXAM_ISO);
  const diffMs = targetMs - nowMs;
  const todayUtc = getBrasiliaDateUtcMidnightMs(nowMs);
  const calendarDaysLeft = Math.max(
    0,
    Math.round((BCB_2027_EXAM_UTC_MIDNIGHT - todayUtc) / MS_PER_DAY)
  );

  let fullStudyWeekendsLeft = 0;
  let partialCurrentSunday = false;
  let saturdaysLeft = 0;
  let sundaysBeforeExamLeft = 0;
  let weekdaysLeft = 0;

  for (let curUtc = todayUtc; curUtc < BCB_2027_EXAM_UTC_MIDNIGHT; curUtc += MS_PER_DAY) {
    const dow = new Date(curUtc).getUTCDay();
    if (dow === 6) {
      saturdaysLeft += 1;
      if (curUtc + MS_PER_DAY < BCB_2027_EXAM_UTC_MIDNIGHT) {
        fullStudyWeekendsLeft += 1;
      }
    } else if (dow === 0) {
      sundaysBeforeExamLeft += 1;
      if (curUtc === todayUtc) {
        partialCurrentSunday = true;
      }
    } else {
      weekdaysLeft += 1;
    }
  }

  if (diffMs <= 0) {
    return {
      phase: 'passed',
      calendarDaysLeft: 0,
      liveDays: 0,
      liveHours: 0,
      liveMinutes: 0,
      liveSeconds: 0,
      fullStudyWeekendsLeft: 0,
      partialCurrentSunday: false,
      saturdaysLeft: 0,
      sundaysBeforeExamLeft: 0,
      weekdaysLeft: 0,
    };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const liveDays = Math.floor(totalSeconds / 86400);
  const liveHours = Math.floor((totalSeconds % 86400) / 3600);
  const liveMinutes = Math.floor((totalSeconds % 3600) / 60);
  const liveSeconds = totalSeconds % 60;

  return {
    phase: calendarDaysLeft === 0 ? 'today' : 'upcoming',
    calendarDaysLeft,
    liveDays,
    liveHours,
    liveMinutes,
    liveSeconds,
    fullStudyWeekendsLeft,
    partialCurrentSunday,
    saturdaysLeft,
    sundaysBeforeExamLeft,
    weekdaysLeft,
  };
}

/**
 * Hook reativo atualizado a cada segundo para manter o contador regressivo dinâmico.
 */
export function useExamCountdown(): ExamCountdownSnapshot {
  const [snapshot, setSnapshot] = useState<ExamCountdownSnapshot>(() =>
    computeExamCountdown(Date.now())
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setSnapshot(computeExamCountdown(Date.now()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return snapshot;
}

export function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

import React from 'react';
import { Calendar, Clock } from 'lucide-react';
import { ExamCountdownSnapshot, pad2, useExamCountdown } from '../utils/examCountdown';

interface ExamCountdownProps {
  variant: 'kpi' | 'tile' | 'pill';
}

function formatDaysHeadline(snap: ExamCountdownSnapshot): string {
  if (snap.phase === 'passed') return 'Prova em andamento / realizada';
  if (snap.phase === 'today') return 'É hoje! (11/04/2027)';
  return snap.calendarDaysLeft === 1
    ? 'Falta 1 dia (véspera!)'
    : `Faltam ${snap.calendarDaysLeft} dias`;
}

function formatWeekendsHeadline(snap: ExamCountdownSnapshot): string {
  if (snap.phase !== 'upcoming') return 'Dia da prova';
  if (snap.fullStudyWeekendsLeft === 0) {
    return snap.partialCurrentSunday
      ? 'Último domingo de estudo + sáb. véspera'
      : snap.saturdaysLeft > 0
      ? '0 fds completos (+ sáb. véspera)'
      : 'Reta final da prova';
  }
  const base =
    snap.fullStudyWeekendsLeft === 1
      ? '1 fim de semana completo'
      : `${snap.fullStudyWeekendsLeft} fins de semana completos`;
  return snap.partialCurrentSunday ? `${base} + hoje (dom.)` : base;
}

export const ExamCountdown: React.FC<ExamCountdownProps> = ({ variant }) => {
  const snap = useExamCountdown();
  const liveClock = `${snap.liveDays}d ${pad2(snap.liveHours)}h ${pad2(snap.liveMinutes)}m ${pad2(
    snap.liveSeconds
  )}s`;

  if (variant === 'pill') {
    return (
      <div className="exam-cd-inline-wrap">
        <div className="exam-cd-chips">
          <span className="exam-cd-chip is-days">
            <Calendar size={12} /> {formatDaysHeadline(snap)}
          </span>
          <span className="exam-cd-chip is-weekends">
            {formatWeekendsHeadline(snap)}
          </span>
        </div>
        {snap.phase !== 'passed' && (
          <div className="exam-cd-clock">
            <Clock size={12} />
            <span>
              Regressiva ao vivo: <strong>{liveClock}</strong> até 08h00 (DF)
            </span>
          </div>
        )}
      </div>
    );
  }

  if (variant === 'tile') {
    return (
      <div className="exam-cd-tile-body">
        <div className="auth-stat-value">11 de abril de 2027</div>
        <div className="exam-cd-chips">
          <span className="exam-cd-chip is-days">{formatDaysHeadline(snap)}</span>
          <span className="exam-cd-chip is-weekends">
            {snap.fullStudyWeekendsLeft} fds completos
          </span>
        </div>
        <div className="auth-stat-meta exam-cd-tile-meta">
          {snap.phase !== 'passed' ? (
            <>
              <span className="exam-cd-live-tabular">{liveClock}</span> · {snap.weekdaysLeft} dias úteis
              {snap.saturdaysLeft > snap.sundaysBeforeExamLeft ? ' (+ sáb. 10/04 véspera)' : ''}
            </>
          ) : (
            'Manhã 8h–13h (90 q.) · Tarde 16h–20h (2 disc.)'
          )}
        </div>
      </div>
    );
  }

  // variant === 'kpi'
  return (
    <>
      <div className="kpi-value exam-cd-kpi-value">
        <span>11/04/2027</span>
        <span className="exam-cd-kpi-days">{formatDaysHeadline(snap)}</span>
      </div>
      <div className="exam-cd-chips">
        <span className="exam-cd-chip is-weekends">{formatWeekendsHeadline(snap)}</span>
        {snap.phase === 'upcoming' && (
          <span className="exam-cd-chip is-weekdays">{snap.weekdaysLeft} dias úteis</span>
        )}
      </div>
      <div className="kpi-meta exam-cd-kpi-meta">
        {snap.phase !== 'passed' ? (
          <>
            <span className="exam-cd-clock-inline">
              <Clock size={12} /> <strong className="exam-cd-live-tabular">{liveClock}</strong> até 08h00
            </span>
            {snap.saturdaysLeft > snap.sundaysBeforeExamLeft &&
              ' · Inclui sábado 10/04 de véspera'}
          </>
        ) : (
          'Manhã 8h–13h (Obj) · Tarde 16h–20h (Disc) em todas as capitais + DF'
        )}
      </div>
    </>
  );
};

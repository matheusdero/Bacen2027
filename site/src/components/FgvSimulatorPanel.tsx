import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Pause,
  Play,
  RotateCcw,
  Scissors,
  ShieldCheck,
  Target,
  Timer,
} from 'lucide-react';
import { SUBJECTS } from '../data/benchmarks2024';
import { FGV_QUESTIONS } from '../data/questionsFgv';
import { computeFgvScore } from '../hooks/useTrainerState';
import { FgvAttempt, FgvOptionLetter } from '../types';
import { MathText } from './MathText';

interface FgvSimulatorPanelProps {
  fgvAttempts: Record<number, FgvAttempt>;
  fgvCurrentRound: number;
  fgvFlags: Record<number, boolean>;
  onRecordAttempt: (
    questionId: number,
    selected: FgvOptionLetter,
    eliminated?: FgvOptionLetter[]
  ) => void;
  onStartNewRound: (options?: { keepFlags?: boolean }) => void;
  onOpenQuestion: (questionId: number) => void;
}

type FgvSimMode = 'full' | 'p1' | 'p2' | 'errors';

const FGV_SIM_MODES: Record<FgvSimMode, { label: string; minutes: number; desc: string }> = {
  full: {
    label: 'Simulado Completo FGV (27 questões A–E)',
    minutes: 81, // 3,0 min por questão (meta realista FGV)
    desc: 'P1 (12 q.) + P2 (15 q.) no ritmo-alvo de 3,0 min/questão.',
  },
  p1: {
    label: 'Bloco P1 FGV — Básicas (12 questões)',
    minutes: 36,
    desc: 'Português semântico, Lógica/Bayes, Dir. Admin (LC 179/LGPD) e Fundamentos.',
  },
  p2: {
    label: 'Bloco P2 FGV — Específicas (15 questões)',
    minutes: 45,
    desc: 'Macroeconomia, Microeconomia, Finanças, Econometria e COSIF (Res. 4.966).',
  },
  errors: {
    label: 'Caderno de Erros & Marcadas FGV',
    minutes: 30,
    desc: 'Refaça apenas as questões FGV que você errou ou marcou para revisar.',
  },
};

function formatClock(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

export const FgvSimulatorPanel: React.FC<FgvSimulatorPanelProps> = ({
  fgvAttempts,
  fgvCurrentRound,
  fgvFlags,
  onRecordAttempt,
  onStartNewRound,
  onOpenQuestion,
}) => {
  const [mode, setMode] = useState<FgvSimMode>('full');
  const [running, setRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(FGV_SIM_MODES.full.minutes * 60);
  const [examFinished, setExamFinished] = useState(false);
  const [syncToPanel, setSyncToPanel] = useState(true);
  const [sessionMarks, setSessionMarks] = useState<Record<number, FgvAttempt>>({});
  const [eliminatedMap, setEliminatedMap] = useState<Record<number, FgvOptionLetter[]>>({});
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const totalSeconds = FGV_SIM_MODES[mode].minutes * 60;

  useEffect(() => {
    setSecondsLeft(FGV_SIM_MODES[mode].minutes * 60);
    setRunning(false);
    setExamFinished(false);
    setSessionMarks({});
  }, [mode]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setExamFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const activeQuestions = useMemo(() => {
    if (mode === 'p1') return FGV_QUESTIONS.filter((q) => q.prova === 'P1');
    if (mode === 'p2') return FGV_QUESTIONS.filter((q) => q.prova === 'P2');
    if (mode === 'errors') {
      return FGV_QUESTIONS.filter((q) => {
        const att = fgvAttempts[q.id];
        const wrong = Boolean(att && att.selected !== q.correctOption);
        const flagged = Boolean(fgvFlags[q.id]);
        return wrong || flagged;
      });
    }
    return FGV_QUESTIONS;
  }, [mode, fgvAttempts, fgvFlags]);

  const stats = useMemo(
    () => computeFgvScore(activeQuestions, sessionMarks),
    [activeQuestions, sessionMarks]
  );

  const elapsedMinutes = Math.max(0, (totalSeconds - secondsLeft) / 60);
  const avgMinPerQuestion =
    stats.answeredCount > 0 ? elapsedMinutes / stats.answeredCount : null;

  const subjectBreakdown = useMemo(() => {
    return SUBJECTS.filter((s) => s.id !== 'discursivas')
      .map((subject) => {
        const qs = activeQuestions.filter((q) => q.subjectId === subject.id);
        return {
          subject,
          stats: computeFgvScore(qs, sessionMarks),
        };
      })
      .filter((row) => row.stats.totalItems > 0);
  }, [activeQuestions, sessionMarks]);

  const handleSelect = (qId: number, letter: FgvOptionLetter) => {
    const elim = (eliminatedMap[qId] ?? []).filter((l) => l !== letter);
    setSessionMarks((prev) => ({
      ...prev,
      [qId]: {
        selected: letter,
        updatedAt: new Date().toISOString(),
        round: fgvCurrentRound,
        eliminated: elim,
      },
    }));
    if (syncToPanel) {
      onRecordAttempt(qId, letter, elim);
    }
  };

  const toggleStrike = (qId: number, letter: FgvOptionLetter) => {
    setEliminatedMap((prev) => {
      const curr = prev[qId] ?? [];
      return {
        ...prev,
        [qId]: curr.includes(letter) ? curr.filter((l) => l !== letter) : [...curr, letter],
      };
    });
  };

  return (
    <div className="view-stack">
      <section className="card">
        <div className="card-header">
          <div>
            <span className="eyebrow">
              Simulado Cronometrado Padrão FGV · Sem Desconto por Erro · Meta ≤ 3,0 min/questão
            </span>
            <h2>Simulador Estilo FGV — Ritmo, Eliminação A–E e Zero em Branco</h2>
          </div>

          <div className="timer-box">
            <Clock size={18} />
            <strong className={secondsLeft < 300 ? 'text-warn' : ''}>
              {formatClock(secondsLeft)}
            </strong>
            <button
              type="button"
              className="btn btn-sm btn-outline"
              onClick={() => setRunning((r) => !r)}
              disabled={examFinished}
            >
              {running ? (
                <>
                  <Pause size={14} /> Pausar
                </>
              ) : (
                <>
                  <Play size={14} /> Iniciar
                </>
              )}
            </button>
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={() => {
                setRunning(false);
                setExamFinished(true);
              }}
              disabled={examFinished || activeQuestions.length === 0}
            >
              <Target size={14} /> Encerrar e Corrigir
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline"
              onClick={() => {
                setSessionMarks({});
                setEliminatedMap({});
                setExamFinished(false);
                setRunning(false);
                setSecondsLeft(FGV_SIM_MODES[mode].minutes * 60);
              }}
              title="Reiniciar apenas este simulado"
            >
              <RotateCcw size={14} /> Reiniciar
            </button>
          </div>
        </div>

        <div className="sim-modes">
          {(Object.keys(FGV_SIM_MODES) as FgvSimMode[]).map((m) => (
            <button
              key={m}
              type="button"
              className={`sim-mode-btn ${mode === m ? 'active' : ''}`}
              onClick={() => setMode(m)}
            >
              <strong>
                {FGV_SIM_MODES[m].label} · {FGV_SIM_MODES[m].minutes} min
              </strong>
              <span>{FGV_SIM_MODES[m].desc}</span>
            </button>
          ))}
        </div>

        <div className="sim-options-bar">
          <div className="sim-options-toggles">
            <label className="toggle-pill">
              <input
                type="checkbox"
                checked={syncToPanel}
                onChange={(e) => setSyncToPanel(e.target.checked)}
              />
              <span>Registrar marcações no Banco FGV (Rodada {fgvCurrentRound})</span>
            </label>
          </div>

          <div className="sim-round-actions">
            {avgMinPerQuestion !== null && (
              <span className="sim-pace-pill">
                <Timer size={13} /> Ritmo: {avgMinPerQuestion.toFixed(1)} min/q.
              </span>
            )}
            <button
              type="button"
              className="btn btn-sm btn-outline"
              onClick={() => setConfirmResetOpen((v) => !v)}
            >
              <RotateCcw size={13} /> Nova Rodada FGV
            </button>
          </div>
        </div>

        {stats.blankCount > 0 && !examFinished && (
          <div className="fgv-zero-blank-alert">
            <ShieldCheck size={15} />
            <span>
              <strong>Regra FGV:</strong> você ainda tem <strong>{stats.blankCount}</strong>{' '}
              questão(ões) sem marcar. Como a FGV não aplica penalidade negativa, sempre preencha
              todas antes de finalizar!
            </span>
          </div>
        )}

        {confirmResetOpen && (
          <div className="round-confirm-box">
            <div className="round-confirm-copy">
              <strong>Arquivar Rodada FGV {fgvCurrentRound} e iniciar Rodada {fgvCurrentRound + 1}?</strong>
              <p className="muted-note">
                O placar acumulado no Banco FGV será arquivado sem apagar suas anotações.
              </p>
            </div>
            <div className="round-confirm-actions">
              <button
                type="button"
                className="btn btn-sm btn-primary"
                onClick={() => {
                  onStartNewRound({ keepFlags: true });
                  setSessionMarks({});
                  setEliminatedMap({});
                  setExamFinished(false);
                  setConfirmResetOpen(false);
                }}
              >
                Confirmar Rodada {fgvCurrentRound + 1}
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={() => setConfirmResetOpen(false)}
              >
                Cancelar
              </button>
            </div>
          </div>
        )}
      </section>

      {examFinished && (
        <section className="card sim-results-card">
          <div className="card-header">
            <h2>Resultado do Simulado Padrão FGV</h2>
            <span className="badge badge-emerald">
              {stats.correctCount}/{activeQuestions.length} acertos ({stats.accuracyPercent?.toFixed(1) ?? '0.0'}%)
            </span>
          </div>

          <div className="kpi-grid">
            <div className="kpi-card highlight">
              <div className="kpi-label">Pontuação Bruta (FGV +1 / 0)</div>
              <div className="kpi-value">
                {stats.correctCount} / {activeQuestions.length}
              </div>
              <div className="kpi-meta">
                {stats.wrongCount} erradas · {stats.blankCount} sem resposta
              </div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">Aproveitamento</div>
              <div className="kpi-value">
                {activeQuestions.length > 0
                  ? `${((stats.correctCount / activeQuestions.length) * 100).toFixed(1)}%`
                  : '—'}
              </div>
              <div className="kpi-meta">Meta de competitividade FGV alto nível: ≥ 75%</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">Gestão de Tempo</div>
              <div className="kpi-value">
                {avgMinPerQuestion !== null ? `${avgMinPerQuestion.toFixed(1)} min/q` : 'Livre'}
              </div>
              <div className="kpi-meta">Tempo decorrido: {elapsedMinutes.toFixed(1)} min</div>
            </div>
          </div>

          <div className="plan-table-wrap">
            <table className="plan-table">
              <thead>
                <tr>
                  <th>Disciplina</th>
                  <th>Questões</th>
                  <th>Acertos</th>
                  <th>Erros</th>
                  <th>Brancos</th>
                  <th>% Aproveitamento</th>
                </tr>
              </thead>
              <tbody>
                {subjectBreakdown.map(({ subject, stats: st }) => (
                  <tr key={subject.id}>
                    <td>
                      <span className="subj-dot" style={{ backgroundColor: subject.accentColor }} />{' '}
                      {subject.name}
                    </td>
                    <td>{st.totalItems}</td>
                    <td className="text-good">{st.correctCount}</td>
                    <td className="text-warn">{st.wrongCount}</td>
                    <td>{st.blankCount}</td>
                    <td>
                      <strong>
                        {st.totalItems > 0
                          ? `${((st.correctCount / st.totalItems) * 100).toFixed(0)}%`
                          : '—'}
                      </strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {activeQuestions.length === 0 ? (
        <section className="card empty-state">
          <AlertCircle size={28} />
          <p>Nenhuma questão FGV errada ou marcada para revisão no momento!</p>
        </section>
      ) : (
        <section className="sim-questions-list">
          {activeQuestions.map((q) => {
            const att = sessionMarks[q.id];
            const subj = SUBJECTS.find((s) => s.id === q.subjectId);
            const eliminatedHere = eliminatedMap[q.id] ?? [];
            return (
              <article key={q.id} className="card sim-item-card">
                <div className="sim-item-top">
                  <span className="item-number-badge is-fgv">
                    FGV #{q.id} ({q.prova}) · {subj?.shortName}
                  </span>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    onClick={() => onOpenQuestion(q.id)}
                  >
                    Abrir Análise A–E →
                  </button>
                </div>

                {q.contextText && (
                  <p className="sim-fgv-context">
                    <MathText text={q.contextText} />
                  </p>
                )}

                <p className="sim-statement">
                  <MathText text={q.command} />
                </p>

                <div className="fgv-options-list">
                  {q.options.map((opt) => {
                    const isSelected = att?.selected === opt.letter;
                    const isElim = eliminatedHere.includes(opt.letter);
                    const isRight = examFinished && opt.letter === q.correctOption;
                    const isWrongPick = examFinished && isSelected && !isRight;
                    return (
                      <div
                        key={opt.letter}
                        className={[
                          'fgv-option-row compact',
                          isSelected ? 'selected' : '',
                          isElim ? 'eliminated' : '',
                          isRight ? 'is-correct' : '',
                          isWrongPick ? 'is-wrong' : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                      >
                        <button
                          type="button"
                          className="fgv-option-btn"
                          onClick={() => handleSelect(q.id, opt.letter)}
                        >
                          <span className="fgv-letter-pill">{opt.letter}</span>
                          <span className="fgv-option-text">
                            <MathText text={opt.text} />
                          </span>
                        </button>
                        <button
                          type="button"
                          className={`fgv-strike-btn ${isElim ? 'active' : ''}`}
                          onClick={() => toggleStrike(q.id, opt.letter)}
                          title="Riscar alternativa"
                        >
                          <Scissors size={13} />
                        </button>
                      </div>
                    );
                  })}
                </div>

                {examFinished && (
                  <div className="sim-correction-inline">
                    <span className={`gabarito-pill ${att?.selected === q.correctOption ? 'gab-C' : 'gab-E'}`}>
                      <CheckCircle2 size={13} /> Gabarito FGV: {q.correctOption}
                    </span>
                    <span className="muted-note">
                      <MathText text={q.quickVerdict} />
                    </span>
                  </div>
                )}
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
};

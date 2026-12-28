import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  GraduationCap,
  Layers,
  Lightbulb,
  RotateCcw,
  Scissors,
  Search,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { SUBJECTS } from '../data/benchmarks2024';
import { FGV_QUESTIONS } from '../data/questionsFgv';
import { SYLLABUS_TOPICS } from '../data/syllabus';
import { computeFgvScore } from '../hooks/useTrainerState';
import {
  FgvAttempt,
  FgvOptionLetter,
  FgvQuestionItem,
  FgvRoundSnapshot,
  PrereqLevel,
  SubjectId,
} from '../types';
import { FormulaBlock, MathText } from './MathText';

interface FgvQuestionLabPanelProps {
  activeQuestionId: number;
  fgvAttempts: Record<number, FgvAttempt>;
  fgvCurrentRound: number;
  fgvRoundsHistory: FgvRoundSnapshot[];
  fgvNotes: Record<number, string>;
  fgvFlags: Record<number, boolean>;
  onSelectQuestion: (questionId: number) => void;
  onRecordAttempt: (
    questionId: number,
    selected: FgvOptionLetter,
    eliminated?: FgvOptionLetter[]
  ) => void;
  onToggleFlag: (questionId: number) => void;
  onSaveNote: (questionId: number, note: string) => void;
  onStartNewRound: (options?: { keepFlags?: boolean }) => void;
  onOpenTopicLesson: (subjectId: SubjectId, topicId: string) => void;
}

type FgvStatusFilter = 'all' | 'unanswered' | 'wrong' | 'correct' | 'flagged';

export const FgvQuestionLabPanel: React.FC<FgvQuestionLabPanelProps> = ({
  activeQuestionId,
  fgvAttempts,
  fgvCurrentRound,
  fgvRoundsHistory,
  fgvNotes,
  fgvFlags,
  onSelectQuestion,
  onRecordAttempt,
  onToggleFlag,
  onSaveNote,
  onStartNewRound,
  onOpenTopicLesson,
}) => {
  const [provaFilter, setProvaFilter] = useState<'all' | 'P1' | 'P2'>('all');
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [levelFilter, setLevelFilter] = useState<PrereqLevel | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<FgvStatusFilter>('all');
  const [search, setSearch] = useState('');
  const [autoReveal, setAutoReveal] = useState(true);
  const [revealedIds, setRevealedIds] = useState<Record<number, boolean>>({});
  const [eliminatedMap, setEliminatedMap] = useState<Record<number, FgvOptionLetter[]>>({});
  const [confirmNewRoundOpen, setConfirmNewRoundOpen] = useState(false);
  const [keepFlagsOnNewRound, setKeepFlagsOnNewRound] = useState(true);
  const [roundBanner, setRoundBanner] = useState<string | null>(null);

  const stats = useMemo(
    () => computeFgvScore(FGV_QUESTIONS, fgvAttempts),
    [fgvAttempts]
  );

  const filteredQuestions = useMemo(() => {
    const qLower = search.trim().toLowerCase();
    return FGV_QUESTIONS.filter((item) => {
      if (provaFilter !== 'all' && item.prova !== provaFilter) return false;
      if (subjectFilter !== 'all' && item.subjectId !== subjectFilter) return false;
      if (levelFilter !== 'all' && item.requiredLevel !== levelFilter) return false;

      const att = fgvAttempts[item.id];
      const flagged = Boolean(fgvFlags[item.id]);

      if (statusFilter === 'unanswered' && att) return false;
      if (statusFilter === 'correct' && (!att || att.selected !== item.correctOption)) return false;
      if (statusFilter === 'wrong' && (!att || att.selected === item.correctOption)) return false;
      if (statusFilter === 'flagged' && !flagged) return false;

      if (qLower) {
        const hay = [
          String(item.id),
          item.contextText ?? '',
          item.command,
          item.editalRef,
          item.quickVerdict,
          ...item.tags,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });
  }, [provaFilter, subjectFilter, levelFilter, statusFilter, search, fgvAttempts, fgvFlags]);

  const currentQuestion = useMemo(() => {
    return (
      filteredQuestions.find((q) => q.id === activeQuestionId) ??
      FGV_QUESTIONS.find((q) => q.id === activeQuestionId) ??
      filteredQuestions[0] ??
      FGV_QUESTIONS[0]
    );
  }, [filteredQuestions, activeQuestionId]);

  const currentIndex = useMemo(
    () => filteredQuestions.findIndex((q) => q.id === currentQuestion?.id),
    [filteredQuestions, currentQuestion]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight' && currentIndex >= 0 && currentIndex < filteredQuestions.length - 1) {
        onSelectQuestion(filteredQuestions[currentIndex + 1].id);
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        onSelectQuestion(filteredQuestions[currentIndex - 1].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentIndex, filteredQuestions, onSelectQuestion]);

  if (!currentQuestion) {
    return <div className="card">Nenhuma questão FGV encontrada.</div>;
  }

  const attempt = fgvAttempts[currentQuestion.id];
  const currentFlagged = Boolean(fgvFlags[currentQuestion.id]);
  const currentNote = fgvNotes[currentQuestion.id] ?? '';
  const eliminatedHere = eliminatedMap[currentQuestion.id] ?? attempt?.eliminated ?? [];
  const isRevealed =
    Boolean(revealedIds[currentQuestion.id]) || (autoReveal && Boolean(attempt));

  const subject = SUBJECTS.find((s) => s.id === currentQuestion.subjectId);
  const linkedTopic = SYLLABUS_TOPICS.find((t) => t.id === currentQuestion.topicId);

  const toggleEliminate = (letter: FgvOptionLetter, e: React.MouseEvent) => {
    e.stopPropagation();
    setEliminatedMap((prev) => {
      const base = prev[currentQuestion.id] ?? attempt?.eliminated ?? [];
      const next = base.includes(letter)
        ? base.filter((l) => l !== letter)
        : [...base, letter];
      return { ...prev, [currentQuestion.id]: next };
    });
  };

  const handleSelectOption = (letter: FgvOptionLetter) => {
    const nextElim = eliminatedHere.filter((l) => l !== letter);
    if (nextElim.length !== eliminatedHere.length) {
      setEliminatedMap((prev) => ({ ...prev, [currentQuestion.id]: nextElim }));
    }
    onRecordAttempt(currentQuestion.id, letter, nextElim);
    if (autoReveal) {
      setRevealedIds((prev) => ({ ...prev, [currentQuestion.id]: true }));
    }
  };

  const getPillClass = (q: FgvQuestionItem): string => {
    const a = fgvAttempts[q.id];
    const classes = ['q-nav-pill'];
    if (q.id === currentQuestion.id) classes.push('current');
    if (a) {
      if (a.selected === q.correctOption) classes.push('pill-correct');
      else classes.push('pill-wrong');
    }
    if (fgvFlags[q.id]) classes.push('pill-flagged');
    return classes.join(' ');
  };

  return (
    <div className="view-stack">
      <section className="card">
        <div className="card-header">
          <div>
            <span className="eyebrow">
              Treino Padrão FGV 2027 · Múltipla Escolha A–E · Rodada {fgvCurrentRound}
              {fgvRoundsHistory.length > 0 ? ` (${fgvRoundsHistory.length} arquivada(s))` : ''}
            </span>
            <h2>
              Banco Inédito FGV ({FGV_QUESTIONS.length} questões · {stats.answeredCount} feitas
              {stats.accuracyPercent !== null ? ` · ${stats.accuracyPercent.toFixed(1)}% acerto` : ''})
            </h2>
          </div>

          <div className="lab-header-controls">
            <label className="toggle-pill">
              <input
                type="checkbox"
                checked={autoReveal}
                onChange={(e) => setAutoReveal(e.target.checked)}
              />
              <span>Revelar análise A–E ao marcar</span>
            </label>
            <button
              type="button"
              className="btn btn-sm btn-outline"
              onClick={() => setConfirmNewRoundOpen((v) => !v)}
            >
              <RotateCcw size={14} /> Nova Rodada FGV
            </button>
          </div>
        </div>

        {roundBanner && (
          <div className="round-notice-banner">
            <TrendingUp size={15} />
            <span>{roundBanner}</span>
            <button
              type="button"
              className="btn btn-sm btn-outline"
              onClick={() => setRoundBanner(null)}
            >
              Ok
            </button>
          </div>
        )}

        {confirmNewRoundOpen && (
          <div className="round-confirm-box">
            <div className="round-confirm-copy">
              <strong>Iniciar Rodada FGV {fgvCurrentRound + 1} em Branco?</strong>
              <p className="muted-note">
                Sua taxa atual ({stats.correctCount}/{stats.answeredCount} acertos) será arquivada e
                suas anotações FGV permanecem salvas.
              </p>
              <label className="toggle-pill">
                <input
                  type="checkbox"
                  checked={keepFlagsOnNewRound}
                  onChange={(e) => setKeepFlagsOnNewRound(e.target.checked)}
                />
                <span>Manter marcadores &quot;Revisar depois&quot;</span>
              </label>
            </div>
            <div className="round-confirm-actions">
              <button
                type="button"
                className="btn btn-sm btn-primary"
                onClick={() => {
                  onStartNewRound({ keepFlags: keepFlagsOnNewRound });
                  setRevealedIds({});
                  setEliminatedMap({});
                  setStatusFilter('all');
                  setConfirmNewRoundOpen(false);
                  setRoundBanner(
                    `Rodada FGV ${fgvCurrentRound + 1} iniciada! Use o botão de tesoura ao lado de A–E para treinar eliminação.`
                  );
                }}
              >
                Confirmar Rodada {fgvCurrentRound + 1}
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={() => setConfirmNewRoundOpen(false)}
              >
                Cancelar
              </button>
            </div>
          </div>
        )}

        <div className="filter-bar">
          <div className="search-input-wrap">
            <Search size={15} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar tema FGV (ex.: Taylor, Res. 4.966, Bayes, Cobb-Douglas, Hausman)..."
            />
          </div>

          <select
            value={provaFilter}
            onChange={(e) => setProvaFilter(e.target.value as 'all' | 'P1' | 'P2')}
            aria-label="Filtrar bloco P1 ou P2"
          >
            <option value="all">P1 + P2 ({FGV_QUESTIONS.length} questões)</option>
            <option value="P1">Somente P1 Básicas</option>
            <option value="P2">Somente P2 Específicas</option>
          </select>

          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value as SubjectId | 'all')}
            aria-label="Filtrar disciplina FGV"
          >
            <option value="all">Todas as disciplinas</option>
            {SUBJECTS.filter((s) => s.id !== 'discursivas').map((s) => (
              <option key={s.id} value={s.id}>
                {s.shortName} ({s.prova})
              </option>
            ))}
          </select>

          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value as PrereqLevel | 'all')}
            aria-label="Filtrar nível"
          >
            <option value="all">Todos os níveis</option>
            <option value="Basico">Nível Básico</option>
            <option value="Intermediario">Nível Intermediário</option>
            <option value="Avancado">Nível Avançado</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as FgvStatusFilter)}
            aria-label="Filtrar status"
          >
            <option value="all">Todas ({FGV_QUESTIONS.length})</option>
            <option value="unanswered">Não respondidas</option>
            <option value="wrong">Minhas erradas</option>
            <option value="correct">Minhas certas</option>
            <option value="flagged">Marcadas p/ revisar</option>
          </select>
        </div>

        <div className="q-nav-header">
          <span>
            Mostrando {filteredQuestions.length} questão(ões) FGV · Selecionada:{' '}
            <strong>FGV #{currentQuestion.id}</strong>
          </span>
          <span className="legend-row">
            <span className="legend-dot dot-correct" /> Acerto
            <span className="legend-dot dot-wrong" /> Erro
          </span>
        </div>

        <div className="q-nav-grid">
          {filteredQuestions.map((q) => (
            <button
              key={q.id}
              type="button"
              className={getPillClass(q)}
              onClick={() => onSelectQuestion(q.id)}
              title={`FGV #${q.id} · ${q.editalRef}`}
            >
              {q.id}
            </button>
          ))}
        </div>
      </section>

      <div className="lab-grid">
        {/* Coluna Esquerda: Enunciado A–E */}
        <section className="card question-stage">
          <div className="q-stage-top">
            <div className="q-badges">
              <span className="item-number-badge is-fgv">
                FGV #{currentQuestion.id} · {currentQuestion.prova}
              </span>
              <span
                className="badge"
                style={{
                  backgroundColor: `${subject?.accentColor ?? '#2563eb'}18`,
                  color: subject?.accentColor ?? '#2563eb',
                }}
              >
                {subject?.name}
              </span>
              <span className={`level-badge level-${currentQuestion.requiredLevel}`}>
                <GraduationCap size={13} /> {currentQuestion.requiredLevel}
              </span>
            </div>

            <div className="q-nav-arrows">
              <button
                type="button"
                className={`btn btn-icon ${currentFlagged ? 'btn-flag-active' : ''}`}
                onClick={() => onToggleFlag(currentQuestion.id)}
              >
                <Bookmark size={16} />
                <span>{currentFlagged ? 'Marcada' : 'Revisar depois'}</span>
              </button>
              <button
                type="button"
                className="btn btn-outline-sm"
                disabled={currentIndex <= 0}
                onClick={() =>
                  currentIndex > 0 && onSelectQuestion(filteredQuestions[currentIndex - 1].id)
                }
              >
                <ChevronLeft size={16} /> Anterior
              </button>
              <button
                type="button"
                className="btn btn-outline-sm"
                disabled={currentIndex < 0 || currentIndex >= filteredQuestions.length - 1}
                onClick={() =>
                  currentIndex >= 0 &&
                  currentIndex < filteredQuestions.length - 1 &&
                  onSelectQuestion(filteredQuestions[currentIndex + 1].id)
                }
              >
                Próxima <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div className="edital-ref-line">{currentQuestion.editalRef}</div>

          {currentQuestion.contextText && (
            <div className="fgv-context-box">
              <MathText text={currentQuestion.contextText} />
            </div>
          )}

          <div className="q-statement-box">
            <div className="q-statement-label">Enunciado Padrão FGV (A–E):</div>
            <p className="q-statement-text">
              <MathText text={currentQuestion.command} />
            </p>
          </div>

          <div className="fgv-options-tip">
            <Scissors size={14} /> Dica de prova FGV: clique na tesoura à direita para riscar
            alternativas descartadas antes de escolher.
          </div>

          <div className="fgv-options-list" role="radiogroup" aria-label="Alternativas FGV">
            {currentQuestion.options.map((opt) => {
              const isSelected = attempt?.selected === opt.letter;
              const isEliminated = eliminatedHere.includes(opt.letter);
              const isCorrectOption = isRevealed && opt.letter === currentQuestion.correctOption;
              const isWrongPicked = isRevealed && isSelected && !isCorrectOption;
              return (
                <div
                  key={opt.letter}
                  className={[
                    'fgv-option-row',
                    isSelected ? 'selected' : '',
                    isEliminated ? 'eliminated' : '',
                    isCorrectOption ? 'is-correct' : '',
                    isWrongPicked ? 'is-wrong' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <button
                    type="button"
                    className="fgv-option-btn"
                    onClick={() => handleSelectOption(opt.letter)}
                    role="radio"
                    aria-checked={isSelected}
                  >
                    <span className="fgv-letter-pill">{opt.letter}</span>
                    <span className="fgv-option-text">
                      <MathText text={opt.text} />
                    </span>
                  </button>
                  <button
                    type="button"
                    className={`fgv-strike-btn ${isEliminated ? 'active' : ''}`}
                    onClick={(e) => toggleEliminate(opt.letter, e)}
                    title={isEliminated ? 'Restaurar alternativa' : 'Riscar alternativa (eliminação)'}
                    aria-label={`Riscar alternativa ${opt.letter}`}
                  >
                    <Scissors size={14} />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="judge-bar">
            <button
              type="button"
              className="btn btn-secondary reveal-btn"
              onClick={() =>
                setRevealedIds((prev) => ({
                  ...prev,
                  [currentQuestion.id]: !isRevealed,
                }))
              }
            >
              {isRevealed ? <EyeOff size={16} /> : <Eye size={16} />}
              <span>
                {isRevealed ? 'Ocultar Gabarito e Análise A–E' : 'Ver Gabarito + Análise das 5 Alternativas'}
              </span>
            </button>
          </div>

          {attempt && (
            <div
              className={`outcome-banner ${
                attempt.selected === currentQuestion.correctOption ? 'outcome-correct' : 'outcome-wrong'
              }`}
            >
              {attempt.selected === currentQuestion.correctOption
                ? `Acertou! Alternativa ${currentQuestion.correctOption} (+1,00 pt na FGV sem punição por chute).`
                : `Você marcou ${attempt.selected}; o gabarito é ${currentQuestion.correctOption}. Veja abaixo a armadilha FGV de cada alternativa.`}
            </div>
          )}

          <div className="prereq-strip">
            <div className="prereq-strip-head">
              <div>
                <Layers size={15} />{' '}
                <strong>Pré-requisitos:</strong>{' '}
                <span className={`level-badge level-${currentQuestion.requiredLevel}`}>
                  {currentQuestion.requiredLevel}
                </span>
              </div>
              {linkedTopic && (
                <button
                  type="button"
                  className="btn btn-sm btn-outline"
                  onClick={() => onOpenTopicLesson(currentQuestion.subjectId, linkedTopic.id)}
                >
                  <BookOpen size={14} /> Abrir Aula + Radar FGV ({linkedTopic.code})
                </button>
              )}
            </div>
            <ul className="prereq-inline-list">
              {currentQuestion.prerequisites.map((p, idx) => (
                <li key={idx}>
                  <MathText text={p} />
                </li>
              ))}
            </ul>
          </div>

          <div className="notes-box">
            <label className="notes-label" htmlFor={`fgv-note-${currentQuestion.id}`}>
              Suas anotações FGV nesta questão (salvas automaticamente):
            </label>
            <textarea
              id={`fgv-note-${currentQuestion.id}`}
              rows={2}
              value={currentNote}
              onChange={(e) => onSaveNote(currentQuestion.id, e.target.value)}
              placeholder="Anote o macete de eliminação ou conceito-chave FGV..."
            />
          </div>
        </section>

        {/* Coluna Direita: Gabarito + Análise de Todas as 5 Alternativas */}
        <section className="card explanation-stage">
          {!isRevealed ? (
            <div className="hidden-answer-placeholder">
              <ShieldCheck size={34} />
              <h3>Resolução Oculta (Treino Ativo FGV)</h3>
              <p>
                Tente eliminar 2–3 distratores usando a tesoura e escolha entre A–E antes de
                revelar o comentário alternativa por alternativa.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() =>
                  setRevealedIds((prev) => ({ ...prev, [currentQuestion.id]: true }))
                }
              >
                <Eye size={16} /> Revelar Análise A–E
              </button>
            </div>
          ) : (
            <div className="solution-content">
              <div className="solution-header">
                <div className="gabarito-badge-lg gab-fgv">
                  Gabarito FGV: Alternativa {currentQuestion.correctOption}
                </div>
              </div>

              <div className="quick-verdict">
                <strong>Veredito Rápido:</strong> <MathText text={currentQuestion.quickVerdict} />
              </div>

              {currentQuestion.formulaLatex && (
                <FormulaBlock
                  label="Equação / Demonstração-Chave"
                  latex={currentQuestion.formulaLatex}
                />
              )}

              <div className="solution-section">
                <h4>
                  <Lightbulb size={16} /> Passo a Passo da Resolução
                </h4>
                <ol className="steps-list">
                  {currentQuestion.solutionSteps.map((s, idx) => (
                    <li key={idx}>
                      <MathText text={s} />
                    </li>
                  ))}
                </ol>
              </div>

              <div className="solution-section">
                <h4>Por que cada alternativa está certa ou errada (Análise A–E)</h4>
                <div className="fgv-alt-breakdown">
                  {currentQuestion.options.map((opt) => (
                    <div
                      key={opt.letter}
                      className={`fgv-alt-card ${
                        opt.letter === currentQuestion.correctOption ? 'is-right' : ''
                      }`}
                    >
                      <strong>
                        {opt.letter}
                        {opt.letter === currentQuestion.correctOption ? ' (Correta ✓)' : ' (Distrator)'}
                      </strong>
                      <p>
                        <MathText text={opt.trapNote} />
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="trap-box">
                <h4>
                  <AlertTriangle size={15} /> Armadilha Típica da FGV Neste Tipo de Questão
                </h4>
                <p>
                  <MathText text={currentQuestion.fgvTrapAlert} />
                </p>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

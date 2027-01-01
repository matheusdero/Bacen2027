import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Briefcase,
  Calculator,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  GraduationCap,
  Maximize2,
  Minimize2,
  PenTool,
  Printer,
  ScrollText,
  XCircle,
} from 'lucide-react';
import { FGV_DISCURSIVE_TASKS } from '../data/discursivasFgv';
import { FgvDiscursiveTask, Perfil2DiscursiveSubject } from '../types';
import { MathText } from './MathText';
import { PrintableDocType } from './PrintSheetsModal';

interface FgvDiscursivePanelProps {
  drafts: Record<string, string>;
  initialTaskId?: string | null;
  onSaveDraft: (taskId: string, text: string) => void;
  onOpenPrint: (doc: PrintableDocType, task?: FgvDiscursiveTask | null) => void;
}

type SubjectFilter = 'all' | Perfil2DiscursiveSubject;

const SUBJECT_CATEGORIES: Perfil2DiscursiveSubject[] = [
  'Macroeconomia',
  'Microeconomia',
  'Finanças',
  'Estatística e Econometria',
];

const SUBJECT_FILTERS: { id: SubjectFilter; label: string }[] = [
  { id: 'all', label: `Todas (${FGV_DISCURSIVE_TASKS.length})` },
  ...SUBJECT_CATEGORIES.map((cat) => ({
    id: cat,
    label: `${cat} (${FGV_DISCURSIVE_TASKS.filter((t) => t.subjectCategory === cat).length})`,
  })),
];

export const FgvDiscursivePanel: React.FC<FgvDiscursivePanelProps> = ({
  drafts,
  initialTaskId,
  onSaveDraft,
  onOpenPrint,
}) => {
  const [subjectFilter, setSubjectFilter] = useState<SubjectFilter>('all');
  const [selectedId, setSelectedId] = useState<FgvDiscursiveTask['id']>(
    initialTaskId ?? FGV_DISCURSIVE_TASKS[0].id
  );
  const [showExpectedAnswer, setShowExpectedAnswer] = useState(false);
  const [readerModeOpen, setReaderModeOpen] = useState(false);
  const [readerFontSize, setReaderFontSize] = useState(19);
  const [readerShowKeywords, setReaderShowKeywords] = useState(false);

  useEffect(() => {
    if (initialTaskId && FGV_DISCURSIVE_TASKS.some((t) => t.id === initialTaskId)) {
      setSubjectFilter('all');
      setSelectedId(initialTaskId);
      setShowExpectedAnswer(false);
      setReaderModeOpen(false);
    }
  }, [initialTaskId]);

  useEffect(() => {
    if (!readerModeOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') setReaderModeOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [readerModeOpen]);
  const [scoresByTask, setScoresByTask] = useState<Record<string, Record<string, number>>>({});
  const [grammarErrorsByTask, setGrammarErrorsByTask] = useState<Record<string, number>>({});

  const filteredTasks = useMemo(() => {
    if (subjectFilter === 'all') return FGV_DISCURSIVE_TASKS;
    return FGV_DISCURSIVE_TASKS.filter((t) => t.subjectCategory === subjectFilter);
  }, [subjectFilter]);

  const activeTask = useMemo(
    () =>
      filteredTasks.find((t) => t.id === selectedId) ??
      filteredTasks[0] ??
      FGV_DISCURSIVE_TASKS[0],
    [filteredTasks, selectedId]
  );

  const handleFilterChange = (nextFilter: SubjectFilter) => {
    setSubjectFilter(nextFilter);
    const matches =
      nextFilter === 'all'
        ? FGV_DISCURSIVE_TASKS
        : FGV_DISCURSIVE_TASKS.filter((t) => t.subjectCategory === nextFilter);
    if (matches.length > 0 && !matches.some((m) => m.id === selectedId)) {
      setSelectedId(matches[0].id);
      setShowExpectedAnswer(false);
      setReaderModeOpen(false);
    }
  };

  const handleSelectTask = (taskId: string) => {
    setSelectedId(taskId);
    setShowExpectedAnswer(false);
    setReaderModeOpen(false);
  };

  const draft = drafts[activeTask.id] ?? '';
  const hasDraftText = draft.trim().length > 0;
  const wordCount = useMemo(
    () => (draft.trim() ? draft.trim().split(/\s+/).length : 0),
    [draft]
  );
  // Estimativa realista de linhas manuscritas (~10 palavras/linha)
  const estimatedLines = Math.max(
    hasDraftText ? 1 : 0,
    Math.round(Math.max(wordCount / 10, draft.split('\n').filter(Boolean).length))
  );
  const lineOverflow = estimatedLines > activeTask.maxLines;

  const taskScores = scoresByTask[activeTask.id] ?? {};
  const contentScore = activeTask.subQuestions.reduce((acc, sub) => {
    const val = taskScores[sub.code] ?? Number((sub.points * 0.8).toFixed(2));
    return acc + Math.min(sub.points, Math.max(0, val));
  }, 0);
  const grammarErrors = Math.max(0, grammarErrorsByTask[activeTask.id] ?? 2);
  const grammarDiscount = grammarErrors * activeTask.grammarPenaltyPerError;
  const finalFgvScore = Math.max(0, contentScore - grammarDiscount);
  const passedItem119 = finalFgvScore >= activeTask.minPassScore;

  return (
    <div className="view-stack">
      <section className="card">
        <div className="card-header">
          <div>
            <span className="eyebrow">
              Edital nº 1/2026 (FGV · Perfil 2) · Itens 11.1, 11.7 e 11.9
            </span>
            <h2>Simulado Discursivo FGV — Anexo I (Perfil 2) + Atribuições do Cargo</h2>
            <span className="subtitle-right">
              Treino limpo sem spoiler: responda na folha de rascunho e clique no botão discreto
              abaixo para comparar com a resposta esperada pela FGV.
            </span>
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => onOpenPrint('fgv_sheet', activeTask)}
          >
            <Printer size={15} /> Imprimir Folha FGV em Branco (30L)
          </button>
        </div>

        <div
          className="fgv-disc-filter-row"
          role="group"
          aria-label="Filtrar discursivas por disciplina"
        >
          {SUBJECT_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`status-btn ${subjectFilter === f.id ? 'active' : ''}`}
              onClick={() => handleFilterChange(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="fgv-disc-selector-grid">
          {filteredTasks.map((task) => {
            const hasDraft = Boolean(drafts[task.id]?.trim());
            const isSelected = activeTask.id === task.id;
            return (
              <button
                key={task.id}
                type="button"
                className={`part-tab fgv-disc-tab ${isSelected ? 'active' : ''}`}
                onClick={() => handleSelectTask(task.id)}
              >
                <div className="fgv-disc-tab-top">
                  <strong>{task.code}</strong>
                  <span className="fgv-disc-tab-meta">
                    {task.maxScore} pts · {task.maxLines}L
                    {hasDraft ? ' · Salvo' : ''}
                  </span>
                </div>
                <span className="fgv-disc-tab-title">{task.title}</span>
              </button>
            );
          })}
        </div>

        <div className="disc-benchmarks-strip">
          <span>
            Regra Item 11.1: <strong>20,00 pts · até 30 linhas</strong> (só Módulo II Perfil 2)
          </span>
          <span>
            Eliminação Item 11.9: <strong>Mínimo 10,00 pts em CADA questão</strong>
          </span>
          <span>
            Item 11.7.2: <strong>Desconto por tangenciamento, divagação ou colagem</strong>
          </span>
        </div>
      </section>

      <div className="disc-grid">
        {/* Esquerda: Enunciado limpo (SEM spoilers de espelho antes de revelar) */}
        <section className="card disc-left">
          <div className="disc-part-header">
            <div className="fgv-disc-badge-row">
              <span className="badge badge-info">{activeTask.subjectCategory}</span>
              <span className="badge">{activeTask.maxScore.toFixed(0)} pontos</span>
              <span className="badge badge-warn">Máx. {activeTask.maxLines} linhas</span>
            </div>
            <h2>{activeTask.title}</h2>
            <p className="disc-sub">{activeTask.subjectFocus}</p>
          </div>

          <div className="fgv-edital-link-box">
            <div className="fgv-edital-link-item">
              <strong>
                <Briefcase size={14} /> Atribuição do Cargo (Item 3.3 / Art. 3º Lei 9.650/98 · Item 11.7):
              </strong>
              <p>{activeTask.cargoAttribution}</p>
            </div>
            <div className="fgv-edital-link-item">
              <strong>
                <ScrollText size={14} /> Conteúdo Programático Vinculado (Anexo I — Perfil 2):
              </strong>
              <ul>
                {activeTask.editalTopics.map((topic, i) => (
                  <li key={i}>{topic}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="disc-block">
            <h3>
              <FileText size={16} /> Enunciado &amp; Caso Técnico (Estilo FGV)
            </h3>
            <p className="prompt-instruction">
              <MathText text={activeTask.scenarioText} />
            </p>
          </div>

          <div className="disc-block">
            <h3>Alíneas Obrigatórias da Questão (20,00 pts)</h3>
            <div className="aspects-list">
              {activeTask.subQuestions.map((sub) => (
                <div key={sub.code} className="aspect-card">
                  <div className="aspect-top">
                    <strong>Alínea ({sub.code})</strong>
                    <span className="badge badge-info">Até {sub.points.toFixed(2)} pts</span>
                  </div>
                  <p>
                    <MathText text={sub.prompt} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Direita: Folha Rascunho + Botão discreto para revelar resposta esperada pela FGV */}
        <section className="card disc-right">
          <div className="draft-card">
            <div className="draft-header">
              <h3>
                <PenTool size={16} /> Folha Rascunho — {activeTask.code}
              </h3>
              <div className="draft-header-actions">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => onOpenPrint('fgv_sheet', activeTask)}
                >
                  <Printer size={13} /> Papel FGV (30L)
                </button>
                <span className={`draft-stats ${lineOverflow ? 'is-overflow' : ''}`}>
                  {wordCount} palavras · ~{estimatedLines}/{activeTask.maxLines} linhas
                </span>
              </div>
            </div>
            {lineOverflow && (
              <div className="fgv-line-overflow-warn">
                <AlertTriangle size={14} /> Atenção: seu rascunho já ultrapassa o limite máximo de{' '}
                <strong>{activeTask.maxLines} linhas</strong> (Item 11.1). Enxugue mantendo os
                termos-chave!
              </div>
            )}
            <p className="draft-tip">
              <GraduationCap size={14} /> Responda primeiro em 3 parágrafos objetivos — (a), (b) e
              (c) — sem olhar o gabarito. Ao terminar, clique no botão discreto abaixo para
              comparar com o esperado pela FGV.
            </p>
            <textarea
              className="draft-textarea"
              rows={18}
              value={draft}
              onChange={(e) => onSaveDraft(activeTask.id, e.target.value)}
              placeholder={`(a) Em resposta ao item (a)...\n\n(b) Quanto ao item (b)...\n\n(c) Por fim, no item (c)...`}
            />
            {hasDraftText && !lineOverflow && (
              <div className="fgv-length-ok">
                <CheckCircle2 size={14} /> Extensão dentro do limite de {activeTask.maxLines} linhas
                (rascunho salvo automaticamente).
              </div>
            )}

            <div className="fgv-secret-reveal-wrap">
              <div className="fgv-secret-actions-row">
                <button
                  type="button"
                  className="fgv-secret-reader-btn"
                  onClick={() => setReaderModeOpen(true)}
                >
                  <Maximize2 size={15} />
                  <span>Ver resposta esperada (Modo Leitura · Tela cheia)</span>
                </button>
                <button
                  type="button"
                  className={`fgv-secret-reveal-btn ${showExpectedAnswer ? 'is-open' : ''}`}
                  aria-expanded={showExpectedAnswer}
                  onClick={() => setShowExpectedAnswer((prev) => !prev)}
                >
                  {showExpectedAnswer ? <EyeOff size={15} /> : <Eye size={15} />}
                  <span>
                    {showExpectedAnswer
                      ? 'Ocultar comparativo nesta tela'
                      : 'Comparar lado a lado + Nota'}
                  </span>
                </button>
              </div>
              {!showExpectedAnswer && (
                <span className="fgv-secret-hint">
                  Espelho de termos-chave, resposta-modelo e checklist ocultos até você clicar.
                </span>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Área Pós-Resposta (Oculta por padrão para não dar spoiler!) */}
      {showExpectedAnswer && (
        <section
          className="card fgv-post-answer-panel"
          aria-label="Comparação com a resposta esperada pela FGV"
        >
          <div className="card-header">
            <div>
              <span className="eyebrow">
                Correção Pós-Resposta · Padrão FGV (Itens 11.7.1 &amp; 11.9)
              </span>
              <h2>
                <BookOpen size={18} /> Comparação: Sua Resposta × Resposta Esperada pela FGV (
                {activeTask.code})
              </h2>
            </div>
            <button
              type="button"
              className="btn btn-sm btn-outline"
              onClick={() => setShowExpectedAnswer(false)}
            >
              <EyeOff size={14} /> Esconder Gabarito
            </button>
          </div>

          <div className="fgv-compare-answer-grid">
            <div className="fgv-compare-pane fgv-my-answer-box">
              <div className="fgv-compare-pane-head">
                <strong>Sua Resposta (Rascunho)</strong>
                <span className="badge">
                  {wordCount} palavras · ~{estimatedLines}/{activeTask.maxLines} linhas
                </span>
              </div>
              {hasDraftText ? (
                <div className="fgv-my-answer-text">{draft}</div>
              ) : (
                <p className="muted-note">
                  Você ainda não escreveu um rascunho acima. Leia a resposta esperada ao lado para
                  revisar ou escreva sua tentativa antes na folha de rascunho.
                </p>
              )}
            </div>

            <div className="fgv-compare-pane fgv-expected-answer-box">
              <div className="fgv-compare-pane-head">
                <strong>Resposta Esperada pela FGV (≤ 30 linhas)</strong>
                <div className="fgv-expected-head-actions">
                  <button
                    type="button"
                    className="btn btn-sm btn-primary"
                    onClick={() => setReaderModeOpen(true)}
                  >
                    <Maximize2 size={13} /> Modo Leitura (Tela Cheia)
                  </button>
                  <span className="badge badge-info">Gabarito + Espelho</span>
                </div>
              </div>
              <div className="official-pattern-box">
                {activeTask.modelAnswer.map((p, i) => (
                  <p key={i}>
                    <MathText text={p} />
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="fgv-mirror-check-grid">
            <div className="disc-block">
              <h3>Termos &amp; Conceitos Esperados no Espelho FGV (por Alínea)</h3>
              <div className="aspects-list">
                {activeTask.subQuestions.map((sub) => (
                  <div key={sub.code} className="aspect-card">
                    <div className="aspect-top">
                      <strong>Alínea ({sub.code})</strong>
                      <span className="badge badge-info">Vale até {sub.points.toFixed(2)} pts</span>
                    </div>
                    <div className="concepts-mini">
                      <strong>O que você deveria ter abordado:</strong> {sub.keywords.join(' · ')}
                    </div>
                  </div>
                ))}
              </div>

              <div className="trap-box fgv-post-trap">
                <h3>
                  <AlertTriangle size={15} /> Checklist Anti-Tangenciamento (Item 11.7.1 &amp;
                  11.7.2)
                </h3>
                <ul>
                  {activeTask.checklistAntiTangenciamento.map((item, idx) => (
                    <li key={idx}>
                      <MathText text={item} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="calc-card">
              <h3>
                <Calculator size={17} /> Autoavaliação de Nota FGV ({activeTask.code})
              </h3>
              <div className="formula-inline-note">
                Modelo <strong>Item 11.1 + 11.9</strong>:{' '}
                <strong>
                  Nota = Soma das Alíneas − ({activeTask.grammarPenaltyPerError.toFixed(2)} × Desvios)
                </strong>
                . Mínimo eliminatório: <strong>10,00 pts</strong>.
              </div>

              <div className="calc-sliders">
                {activeTask.subQuestions.map((sub) => {
                  const cur = taskScores[sub.code] ?? Number((sub.points * 0.8).toFixed(2));
                  return (
                    <label key={sub.code} className="slider-row">
                      <span>
                        Alínea ({sub.code}) (máx {sub.points.toFixed(2)})
                      </span>
                      <input
                        type="number"
                        step="0.5"
                        min={0}
                        max={sub.points}
                        value={cur}
                        onChange={(e) =>
                          setScoresByTask((prev) => ({
                            ...prev,
                            [activeTask.id]: {
                              ...(prev[activeTask.id] ?? {}),
                              [sub.code]: Number(e.target.value),
                            },
                          }))
                        }
                      />
                    </label>
                  );
                })}

                <label className="slider-row">
                  <span>Desvios gramaticais / coesão</span>
                  <input
                    type="number"
                    min={0}
                    max={30}
                    value={grammarErrors}
                    onChange={(e) =>
                      setGrammarErrorsByTask((prev) => ({
                        ...prev,
                        [activeTask.id]: Number(e.target.value),
                      }))
                    }
                  />
                </label>
              </div>

              <div className="calc-result-row">
                <div>
                  <span>Conteúdo:</span> <strong>{contentScore.toFixed(2)}</strong>
                </div>
                <div>
                  <span>Desconto FGV:</span>{' '}
                  <strong className="text-warn">−{grammarDiscount.toFixed(2)}</strong>
                </div>
                <div className="final-disc-score">
                  <span>Nota Estimada:</span>{' '}
                  <strong>
                    {finalFgvScore.toFixed(2)} / {activeTask.maxScore.toFixed(2)}
                  </strong>
                </div>
              </div>

              <div className={`fgv-item119-status ${passedItem119 ? 'is-pass' : 'is-fail'}`}>
                {passedItem119 ? (
                  <>
                    <CheckCircle2 size={15} /> Habilitado nesta questão (≥ 10,00 pts · Item 11.9)
                  </>
                ) : (
                  <>
                    <XCircle size={15} /> ELIMINADO nesta questão (&lt; 10,00 pts · Item 11.9)
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Janela Dedicada em Tela Cheia: Modo Leitura da Resposta Esperada pela FGV */}
      {readerModeOpen && (
        <div
          className="fgv-reader-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="fgv-reader-title"
          onClick={(ev) => {
            if (ev.target === ev.currentTarget) setReaderModeOpen(false);
          }}
        >
          <header className="fgv-reader-topbar">
            <div className="fgv-reader-title-group">
              <div className="fgv-reader-badges">
                <span className="badge badge-info">
                  <BookOpen size={12} /> Modo Leitura · Padrão FGV (≤ 30 linhas)
                </span>
                <span className="badge">{activeTask.code}</span>
                <span className="badge">{activeTask.subjectCategory}</span>
              </div>
              <h2 id="fgv-reader-title">{activeTask.title}</h2>
            </div>

            <div className="fgv-reader-controls">
              <div className="fgv-reader-font-group" role="group" aria-label="Tamanho do texto">
                <button
                  type="button"
                  className="fgv-reader-tool-btn"
                  onClick={() => setReaderFontSize((s) => Math.max(15, s - 2))}
                  disabled={readerFontSize <= 15}
                  aria-label="Diminuir tamanho da fonte"
                  title="Diminuir letra"
                >
                  A−
                </button>
                <span className="fgv-reader-font-val">{readerFontSize}px</span>
                <button
                  type="button"
                  className="fgv-reader-tool-btn"
                  onClick={() => setReaderFontSize((s) => Math.min(25, s + 2))}
                  disabled={readerFontSize >= 25}
                  aria-label="Aumentar tamanho da fonte"
                  title="Aumentar letra"
                >
                  A+
                </button>
              </div>

              <button
                type="button"
                className={`fgv-reader-tool-btn ${readerShowKeywords ? 'is-active' : ''}`}
                aria-pressed={readerShowKeywords}
                onClick={() => setReaderShowKeywords((v) => !v)}
              >
                {readerShowKeywords ? 'Ocultar espelho (termos)' : '+ Mostrar espelho (termos)'}
              </button>

              <button
                type="button"
                className="btn btn-sm btn-outline fgv-reader-exit-btn"
                onClick={() => setReaderModeOpen(false)}
                aria-label="Fechar modo leitura (Esc)"
                title="Fechar (Esc)"
              >
                <Minimize2 size={14} /> <span>Fechar (Esc)</span>
              </button>
            </div>
          </header>

          <div className="fgv-reader-body">
            <div className="fgv-reader-container">
              <div className="fgv-reader-intro">
                <strong>Resposta Esperada pela FGV ({activeTask.maxScore.toFixed(0)},00 pontos · máx. {activeTask.maxLines} linhas)</strong>
                <span>
                  Leia por alínea e confira os pontos essenciais direto com sua folha ou rascunho.
                  Pressione <strong>Esc</strong> para sair.
                </span>
              </div>

              <div className="fgv-reader-cards">
                {activeTask.modelAnswer.map((paragraph, idx) => {
                  const sub = activeTask.subQuestions[idx];
                  return (
                    <article key={idx} className="fgv-reader-card">
                      {sub && (
                        <div className="fgv-reader-card-head">
                          <strong>Alínea ({sub.code})</strong>
                          <span className="badge badge-info">Vale até {sub.points.toFixed(2)} pts</span>
                        </div>
                      )}
                      <p
                        className="fgv-reader-text"
                        style={{ fontSize: `${readerFontSize}px` }}
                      >
                        <MathText text={paragraph} />
                      </p>
                      {readerShowKeywords && sub && (
                        <div className="fgv-reader-keywords">
                          <strong>Espelho esperado FGV ({sub.code}):</strong>{' '}
                          {sub.keywords.join(' · ')}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>

              <div className="fgv-reader-footer-bar">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    setReaderModeOpen(false);
                    setShowExpectedAnswer(true);
                  }}
                >
                  <Calculator size={15} /> Ir para Autoavaliação de Nota &amp; Comparação
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setReaderModeOpen(false)}
                >
                  Concluir Leitura
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

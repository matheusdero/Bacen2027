import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Briefcase,
  Calculator,
  CheckCircle2,
  FileText,
  GraduationCap,
  PenTool,
  ScrollText,
  XCircle,
} from 'lucide-react';
import { FGV_DISCURSIVE_TASKS } from '../data/discursivasFgv';
import { FgvDiscursiveTask, Perfil2DiscursiveSubject } from '../types';
import { MathText } from './MathText';

interface FgvDiscursivePanelProps {
  drafts: Record<string, string>;
  onSaveDraft: (taskId: string, text: string) => void;
}

type SubjectFilter = 'all' | Perfil2DiscursiveSubject;

const SUBJECT_FILTERS: { id: SubjectFilter; label: string }[] = [
  { id: 'all', label: 'Todas (9)' },
  { id: 'Macroeconomia', label: 'Macroeconomia (3)' },
  { id: 'Microeconomia', label: 'Microeconomia (1)' },
  { id: 'Finanças', label: 'Finanças (3)' },
  { id: 'Estatística e Econometria', label: 'Estatística e Econometria (2)' },
];

export const FgvDiscursivePanel: React.FC<FgvDiscursivePanelProps> = ({
  drafts,
  onSaveDraft,
}) => {
  const [subjectFilter, setSubjectFilter] = useState<SubjectFilter>('all');
  const [selectedId, setSelectedId] = useState<FgvDiscursiveTask['id']>(
    FGV_DISCURSIVE_TASKS[0].id
  );
  const [showModel, setShowModel] = useState(false);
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
      setShowModel(false);
    }
  };

  const draft = drafts[activeTask.id] ?? '';
  const wordCount = useMemo(
    () => (draft.trim() ? draft.trim().split(/\s+/).length : 0),
    [draft]
  );
  // Estimativa realista de linhas manuscritas (~10 palavras/linha)
  const estimatedLines = Math.max(
    draft.trim() ? 1 : 0,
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
              Apenas Conhecimentos Específicos (Política Econômica) · 2 questões na prova oficial
              (20,00 pts cada · até 30 linhas · mínimo 10,00 em cada)
            </span>
          </div>
        </div>

        <div className="fgv-disc-filter-row" role="group" aria-label="Filtrar discursivas por disciplina">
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
                onClick={() => {
                  setSelectedId(task.id);
                  setShowModel(false);
                }}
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
            <h3>Alíneas Obrigatórias &amp; Espelho de Pontuação (20,00 pts)</h3>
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
                  <div className="concepts-mini">
                    <strong>Termos esperados na correção FGV:</strong> {sub.keywords.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="trap-box">
            <h3>
              <AlertTriangle size={15} /> Checklist Anti-Tangenciamento (Item 11.7.1 &amp; 11.7.2)
            </h3>
            <ul>
              {activeTask.checklistAntiTangenciamento.map((item, idx) => (
                <li key={idx}>
                  <MathText text={item} />
                </li>
              ))}
            </ul>
          </div>

          <div className="disc-block">
            <div className="pattern-head">
              <h3>
                <BookOpen size={16} /> Resposta-Modelo Direta (≤ 30 linhas · Gabarito FGV)
              </h3>
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={() => setShowModel((v) => !v)}
              >
                {showModel ? 'Ocultar Resposta-Modelo' : 'Revelar Resposta-Modelo'}
              </button>
            </div>
            {showModel && (
              <div className="official-pattern-box">
                {activeTask.modelAnswer.map((p, i) => (
                  <p key={i}>
                    <MathText text={p} />
                  </p>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="card disc-right">
          <div className="calc-card">
            <h3>
              <Calculator size={17} /> Simulador de Correção FGV ({activeTask.code})
            </h3>
            <div className="formula-inline-note">
              Avaliação pelo padrão <strong>Item 11.1 + 11.7.1 + 11.9</strong>:{' '}
              <strong>Nota = Soma das Alíneas − ({activeTask.grammarPenaltyPerError.toFixed(2)} × Desvios)</strong>.
              Elimina se nota &lt; <strong>10,00</strong>.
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

            <div
              className={`fgv-item119-status ${passedItem119 ? 'is-pass' : 'is-fail'}`}
            >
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

          <div className="draft-card">
            <div className="draft-header">
              <h3>
                <PenTool size={16} /> Folha Rascunho — {activeTask.code}
              </h3>
              <span className={`draft-stats ${lineOverflow ? 'is-overflow' : ''}`}>
                {wordCount} palavras · ~{estimatedLines}/{activeTask.maxLines} linhas
              </span>
            </div>
            {lineOverflow && (
              <div className="fgv-line-overflow-warn">
                <AlertTriangle size={14} /> Atenção: seu rascunho já ultrapassa o limite máximo de{' '}
                <strong>{activeTask.maxLines} linhas</strong> (Item 11.1). Enxugue mantendo os
                termos-chave!
              </div>
            )}
            <p className="draft-tip">
              <GraduationCap size={14} /> Estruture em 3 parágrafos objetivos — (a), (b) e (c) —
              conectando teoria econômica às atribuições do Auditor Perfil 2 sem reproduzir trechos
              do enunciado (Item 11.7.2).
            </p>
            <textarea
              className="draft-textarea"
              rows={17}
              value={draft}
              onChange={(e) => onSaveDraft(activeTask.id, e.target.value)}
              placeholder={`(a) Em resposta ao item (a)...\n\n(b) Quanto ao item (b)...\n\n(c) Por fim, no item (c)...`}
            />
            {draft.trim().length > 0 && !lineOverflow && (
              <div className="fgv-length-ok">
                <CheckCircle2 size={14} /> Extensão dentro do limite de {activeTask.maxLines} linhas
                (rascunho salvo automaticamente).
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

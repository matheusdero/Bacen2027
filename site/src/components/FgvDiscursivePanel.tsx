import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Calculator,
  CheckCircle2,
  FileText,
  GraduationCap,
  PenTool,
} from 'lucide-react';
import { FGV_DISCURSIVE_TASKS } from '../data/discursivasFgv';
import { FgvDiscursiveTask } from '../types';
import { MathText } from './MathText';

interface FgvDiscursivePanelProps {
  drafts: Record<string, string>;
  onSaveDraft: (taskId: string, text: string) => void;
}

export const FgvDiscursivePanel: React.FC<FgvDiscursivePanelProps> = ({
  drafts,
  onSaveDraft,
}) => {
  const [selectedId, setSelectedId] = useState<FgvDiscursiveTask['id']>('fgv-q1');
  const [showModel, setShowModel] = useState(false);
  const [scoresByTask, setScoresByTask] = useState<Record<string, Record<string, number>>>({});
  const [grammarErrorsByTask, setGrammarErrorsByTask] = useState<Record<string, number>>({
    'fgv-q1': 2,
    'fgv-q2': 3,
    'fgv-q3': 2,
  });

  const activeTask = useMemo(
    () => FGV_DISCURSIVE_TASKS.find((t) => t.id === selectedId) ?? FGV_DISCURSIVE_TASKS[0],
    [selectedId]
  );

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
    const val = taskScores[sub.code] ?? Number((sub.points * 0.85).toFixed(2));
    return acc + Math.min(sub.points, Math.max(0, val));
  }, 0);
  const grammarErrors = Math.max(0, grammarErrorsByTask[activeTask.id] ?? 0);
  const grammarDiscount = grammarErrors * activeTask.grammarPenaltyPerError;
  const finalFgvScore = Math.max(0, contentScore - grammarDiscount);

  return (
    <div className="view-stack">
      <section className="card">
        <div className="card-header">
          <div>
            <span className="eyebrow">
              Oficina Discursiva Padrão FGV 2027 · Estudo de Caso por Alíneas (20–30 linhas)
            </span>
            <h2>Simulado Discursivo FGV — Precisão Conceitual &amp; Zero Enrolação</h2>
          </div>

          <div className="part-tabs">
            {FGV_DISCURSIVE_TASKS.map((task) => (
              <button
                key={task.id}
                type="button"
                className={`part-tab ${selectedId === task.id ? 'active' : ''}`}
                onClick={() => setSelectedId(task.id)}
              >
                <strong>{task.code}</strong>
                <span>
                  {task.maxScore} pts · {task.maxLines} linhas
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="disc-benchmarks-strip">
          <span>
            Diferencial FGV: <strong>Espelho dividido em alíneas (a, b, c)</strong>
          </span>
          <span>
            Penalidade gramatical típica: <strong>Desconto direto por erro (−0,25/erro)</strong>
          </span>
          <span>
            Excedente de linhas: <strong>Ignorado após a linha {activeTask.maxLines}</strong>
          </span>
        </div>
      </section>

      <div className="disc-grid">
        <section className="card disc-left">
          <div className="disc-part-header">
            <h2>{activeTask.title}</h2>
            <p className="disc-sub">{activeTask.subjectFocus}</p>
          </div>

          <div className="disc-block">
            <h3>
              <FileText size={16} /> Situação-Problema (Caso Técnico)
            </h3>
            <p className="prompt-instruction">
              <MathText text={activeTask.scenarioText} />
            </p>
          </div>

          <div className="disc-block">
            <h3>Espelho por Alíneas &amp; Palavras-Chave Obrigatórias</h3>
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
                    <strong>Termos esperados pelo corretor FGV:</strong> {sub.keywords.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="trap-box">
            <h3>
              <AlertTriangle size={15} /> Checklist Anti-Tangenciamento FGV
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
                <BookOpen size={16} /> Resposta-Modelo FGV (Alínea por Alínea)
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
              Modelo FGV típico: <strong>Nota = Soma das Alíneas − ({activeTask.grammarPenaltyPerError.toFixed(2)} × Desvios Formais)</strong>. Sem diluição proporcional por total de linhas!
            </div>

            <div className="calc-sliders">
              {activeTask.subQuestions.map((sub) => {
                const cur = taskScores[sub.code] ?? Number((sub.points * 0.85).toFixed(2));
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
                <span>Desvios gramaticais / vocabulário</span>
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
          </div>

          <div className="draft-card">
            <div className="draft-header">
              <h3>
                <PenTool size={16} /> Seu Rascunho Cronometrado — {activeTask.code}
              </h3>
              <span className={`draft-stats ${lineOverflow ? 'is-overflow' : ''}`}>
                {wordCount} palavras · ~{estimatedLines}/{activeTask.maxLines} linhas
              </span>
            </div>
            {lineOverflow && (
              <div className="fgv-line-overflow-warn">
                <AlertTriangle size={14} /> Atenção: seu rascunho já ultrapassa o teto de{' '}
                <strong>{activeTask.maxLines} linhas</strong>. Corte adjetivos e vá direto ao
                conceito!
              </div>
            )}
            <p className="draft-tip">
              <GraduationCap size={14} /> Ataque (a), (b) e (c) em parágrafos distintos com os
              termos técnicos em destaque logo na 1ª frase de cada item.
            </p>
            <textarea
              className="draft-textarea"
              rows={16}
              value={draft}
              onChange={(e) => onSaveDraft(activeTask.id, e.target.value)}
              placeholder={`(a) Em resposta ao primeiro item...\n\n(b) Quanto aos canais/critérios...\n\n(c) Institucionalmente / prudencialmente...`}
            />
            {draft.trim().length > 0 && !lineOverflow && (
              <div className="fgv-length-ok">
                <CheckCircle2 size={14} /> Extensão dentro do limite de {activeTask.maxLines} linhas
                (salvo automaticamente).
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

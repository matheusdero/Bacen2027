import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckSquare,
  FileSpreadsheet,
  FileText,
  Printer,
  ScrollText,
  Square,
  X,
} from 'lucide-react';
import { FGV_DISCURSIVE_TASKS } from '../data/discursivasFgv';
import {
  EDITAL_2026_META,
  PERFIL_2_SUBJECT_WEIGHTS,
  PERFIL_2_SYLLABUS,
} from '../data/edital2026';
import { FgvDiscursiveTask } from '../types';
import { MathText } from './MathText';

export type PrintableDocType = 'syllabus' | 'fgv_sheet';
type SyllabusScope = 'both' | 'basic' | 'specific';
type SyllabusDetail = 'official_only' | 'with_notes';
type FgvSheetLayout = 'single' | 'double_exam' | 'draft_and_final';

interface PrintSheetsModalProps {
  isOpen: boolean;
  initialDoc: PrintableDocType;
  activeFgvTask?: FgvDiscursiveTask | null;
  editalChecks: Record<string, boolean>;
  onClose: () => void;
}

const BASIC_SUBJECT_ORDER = ['portugues', 'ingles', 'rlm', 'legislacao_etica'] as const;
const SPECIFIC_SUBJECT_ORDER = [
  'macroeconomia',
  'microeconomia',
  'financas',
  'estatistica_econometria',
] as const;

const LINE_NUMBERS = Array.from({ length: 30 }, (_, idx) => idx + 1);
const DRAFT_GUIDE_LINES = Array.from({ length: 24 }, (_, idx) => idx + 1);

function groupEntriesBySubject(order: readonly string[]) {
  return order
    .map((key) => {
      const meta = PERFIL_2_SUBJECT_WEIGHTS.find((w) => w.key === key);
      const items = PERFIL_2_SYLLABUS.filter((e) => e.subjectKey === key);
      if (!meta || items.length === 0) return null;
      return { meta, items };
    })
    .filter(
      (
        g
      ): g is {
        meta: (typeof PERFIL_2_SUBJECT_WEIGHTS)[number];
        items: typeof PERFIL_2_SYLLABUS;
      } => g !== null
    );
}

/**
 * Interactive A4 preview and print modal generating crisp paper layouts for:
 * (1) Edital Perfil 2 syllabus separated into Básico (Módulo I) and Específico (Módulo II), and
 * (2) Blank FGV 30-line Definitiva discursive answer sheets ready for pen practice.
 */
export const PrintSheetsModal: React.FC<PrintSheetsModalProps> = ({
  isOpen,
  initialDoc,
  activeFgvTask,
  editalChecks,
  onClose,
}) => {
  const [activeDoc, setActiveDoc] = useState<PrintableDocType>(initialDoc);

  // Opções Documento 1 (Conteúdo Programático)
  const [syllabusScope, setSyllabusScope] = useState<SyllabusScope>('both');
  const [syllabusDetail, setSyllabusDetail] = useState<SyllabusDetail>('official_only');
  const [separateModulePage, setSeparateModulePage] = useState(true);
  const [blankCheckboxes, setBlankCheckboxes] = useState(true);

  // Opções Documento 2 (Folha Discursiva FGV em Branco)
  const [fgvLayout, setFgvLayout] = useState<FgvSheetLayout>('single');
  const [selectedTaskId, setSelectedTaskId] = useState<string>('blank');
  const [includePromptPage, setIncludePromptPage] = useState(false);
  const [includeScoreFooter, setIncludeScoreFooter] = useState(true);

  useEffect(() => {
    if (!isOpen) return;
    setActiveDoc(initialDoc);
    setSelectedTaskId('blank');
    setIncludePromptPage(false);
  }, [isOpen, initialDoc]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const basicGroups = useMemo(() => groupEntriesBySubject(BASIC_SUBJECT_ORDER), []);
  const specificGroups = useMemo(() => groupEntriesBySubject(SPECIFIC_SUBJECT_ORDER), []);

  const linkedTask = useMemo(() => {
    if (selectedTaskId === 'blank') return null;
    if (selectedTaskId === 'active' && activeFgvTask) return activeFgvTask;
    return FGV_DISCURSIVE_TASKS.find((t) => t.id === selectedTaskId) ?? null;
  }, [selectedTaskId, activeFgvTask]);

  if (!isOpen) return null;

  const handlePrintNow = () => {
    const previousTitle = document.title;
    document.title =
      activeDoc === 'syllabus'
        ? 'BCB-2027-Conteudo-Programatico-Perfil2-Basico-e-Especifico'
        : fgvLayout === 'double_exam'
          ? 'BCB-2027-Caderno-Discursiva-FGV-Q1-Q2-30-Linhas'
          : 'BCB-2027-Folha-Definitiva-FGV-30-Linhas-Em-Branco';

    const restoreTitle = () => {
      document.title = previousTitle;
    };

    window.addEventListener('afterprint', restoreTitle, { once: true });
    window.print();
    window.setTimeout(restoreTitle, 1500);
  };

  const renderSyllabusModule = (
    moduleTag: 'I' | 'II',
    title: string,
    subtitle: string,
    groups: ReturnType<typeof groupEntriesBySubject>,
    forcePageBreakBefore: boolean
  ) => (
    <div
      className={`print-a4-page print-syllabus-page ${
        forcePageBreakBefore ? 'print-page-break-before' : ''
      }`}
    >
      <header className="print-doc-header">
        <div>
          <div className="print-doc-eyebrow">
            BANCO CENTRAL DO BRASIL · {EDITAL_2026_META.editalNumber} · {EDITAL_2026_META.banca}
          </div>
          <h3 className="print-doc-title">
            Conteúdo Programático Oficial — Auditor (Perfil 2 · Política Econômica)
          </h3>
        </div>
        <div className="print-doc-badge">MÓDULO {moduleTag}</div>
      </header>

      <div className="print-module-banner" data-module={moduleTag}>
        <div>
          <strong>{title}</strong>
          <span>{subtitle}</span>
        </div>
        <div className="print-module-pts">
          {moduleTag === 'I' ? '30 pts (Mín. 15)' : '60 pts (Mín. 30) + 40 pts Disc.'}
        </div>
      </div>

      <div className="print-subjects-stack">
        {groups.map(({ meta, items }) => (
          <section key={meta.key} className="print-subject-block">
            <div className="print-subject-head">
              <h4>{meta.name}</h4>
              <span className="print-subject-weight">
                {meta.points2026} questões · {meta.sharePercent.toFixed(1)}% da Objetiva
                {meta.changeLabel === 'Novo em 2026/27' || meta.changeLabel === 'Dobrou de peso'
                  ? ` · ${meta.changeLabel}`
                  : ''}
              </span>
            </div>

            <div className="print-entries-list">
              {items.map((entry) => {
                const isChecked = !blankCheckboxes && Boolean(editalChecks[entry.id]);
                return (
                  <div key={entry.id} className="print-entry-row">
                    <span className="print-checkbox-glyph" aria-hidden="true">
                      {isChecked ? <CheckSquare size={13} /> : <Square size={13} />}
                    </span>
                    <div className="print-entry-content">
                      <div className="print-entry-headline">
                        <span className="print-entry-code">{entry.itemCode}</span>
                        <strong>{entry.title}</strong>
                        {syllabusDetail === 'with_notes' && entry.status2024 !== 'base_2024' && (
                          <span className="print-status-tag">
                            {entry.status2024 === 'novo_2026' ? 'Novo 26/27' : 'Ampliado'}
                          </span>
                        )}
                      </div>
                      <p className="print-official-verbatim">
                        <MathText text={entry.officialText} />
                      </p>
                      {syllabusDetail === 'with_notes' && (
                        <p className="print-note-line">
                          <strong>Foco FGV:</strong> <MathText text={entry.note} />
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <footer className="print-doc-footer">
        <span>
          Anexo I Oficial · Edital nº 1/2026 ({EDITAL_2026_META.douReference}) · Perfil 2: Política
          Econômica (Brasília/DF)
        </span>
        <span>
          {moduleTag === 'I'
            ? 'Conhecimentos Básicos (Gerais)'
            : 'Conhecimentos Específicos (Objetiva + Discursiva)'}
        </span>
      </footer>
    </div>
  );

  const renderFgvAnswerSheet = (
    sheetNumber: 1 | 2,
    totalSheets: number,
    customLabel?: string
  ) => {
    return (
      <div className="print-a4-page print-fgv-page">
        <header className="print-fgv-header">
          <div className="print-fgv-brand">
            <div className="print-doc-eyebrow">
              BANCO CENTRAL DO BRASIL · {EDITAL_2026_META.editalNumber} · BANCA FGV
            </div>
            <h3>
              FOLHA DE TEXTOS DEFINITIVOS (SIMULADA){' '}
              {totalSheets > 1 ? `— ${customLabel ?? `QUESTÃO ${sheetNumber}`}` : ''}
            </h3>
          </div>
          <div className="print-fgv-stamp">
            <strong>ATÉ 30 LINHAS</strong>
            <span>20,00 pts (Mín. 10,00)</span>
          </div>
        </header>

        <div className="print-fgv-meta-grid">
          <div className="print-fgv-meta-cell is-wide">
            <span className="print-meta-lbl">Questão / Tema:</span>
            {linkedTask ? (
              <span className="print-meta-val">
                {linkedTask.code} — {linkedTask.title}
              </span>
            ) : (
              <span className="print-blank-fill-line" aria-hidden="true" />
            )}
          </div>
          <div className="print-fgv-meta-cell">
            <span className="print-meta-lbl">Cargo:</span>
            <span className="print-meta-val">Auditor — Perfil 2 (Economia)</span>
          </div>
          <div className="print-fgv-meta-cell">
            <span className="print-meta-lbl">Data / Tempo:</span>
            <span className="print-meta-val">____/____/2027 · ______ min</span>
          </div>
        </div>

        <div className="print-fgv-rule-strip">
          <span>
            <strong>Item 11.1–11.2:</strong> Manuscrita com caneta azul/preta transparente (máx.
            30 linhas · Módulo II).
          </span>
          <span>
            <strong>Item 11.4:</strong> Na prova oficial, <strong>NÃO assine nem rubrique</strong>{' '}
            esta folha.
          </span>
        </div>

        <div
          className="print-fgv-lines-box"
          role="region"
          aria-label="Grade numerada de 01 a 30 linhas no padrão FGV"
        >
          {LINE_NUMBERS.map((num) => (
            <div key={num} className="print-fgv-line-row">
              <span className="print-fgv-line-num">{String(num).padStart(2, '0')}</span>
              <span className="print-fgv-line-track" />
            </div>
          ))}
        </div>

        {includeScoreFooter ? (
          <footer className="print-fgv-score-footer">
            <span>
              <strong>Autoavaliação FGV (Pós-Escrita):</strong>
            </span>
            <span>Alínea (a): _____/7,0</span>
            <span>Alínea (b): _____/7,0</span>
            <span>Alínea (c): _____/6,0</span>
            <span>Desvios gram.: _____</span>
            <span className="print-fgv-total-box">NOTA FINAL: ______ / 20,00 (Mín. 10,00)</span>
          </footer>
        ) : (
          <footer className="print-doc-footer">
            <span>Não escreva fora do espaço delimitado nem abaixo da linha 30 (Item 11.5).</span>
            <span>Padrão FGV · Edital nº 1/2026</span>
          </footer>
        )}
      </div>
    );
  };

  const renderDraftSheet = () => (
    <div className="print-a4-page print-fgv-page">
      <header className="print-fgv-header">
        <div className="print-fgv-brand">
          <div className="print-doc-eyebrow">
            BANCO CENTRAL DO BRASIL · {EDITAL_2026_META.editalNumber} · BANCA FGV
          </div>
          <h3>CADERNO DE PROVA — FOLHA DE RASCUNHO E ESTRUTURA (OPCIONAL)</h3>
        </div>
        <div className="print-fgv-stamp">
          <strong>ITEM 11.5</strong>
          <span>Não corrigida</span>
        </div>
      </header>

      <div className="print-fgv-rule-strip">
        <span>
          <strong>Dica de tempo FGV (16h–20h):</strong> Use ~15–20 min para estruturar os tópicos de
          (a), (b) e (c) antes de transcrever a definitivo.
        </span>
      </div>

      <div className="print-draft-outline-grid">
        <div className="print-draft-box">
          <strong>Esqueleto Alínea (a) — Termos-chave e Fórmulas</strong>
        </div>
        <div className="print-draft-box">
          <strong>Esqueleto Alínea (b) — Mecanismo / Modelo</strong>
        </div>
        <div className="print-draft-box">
          <strong>Esqueleto Alínea (c) — Atribuição BCB / Políticas</strong>
        </div>
      </div>

      <div className="print-fgv-lines-box is-draft">
        {DRAFT_GUIDE_LINES.map((num) => (
          <div key={num} className="print-fgv-line-row">
            <span className="print-fgv-line-num">R{String(num).padStart(2, '0')}</span>
            <span className="print-fgv-line-track" />
          </div>
        ))}
      </div>

      <footer className="print-doc-footer">
        <span>
          Item 11.5: Apenas o texto transcrito na Folha de Textos Definitivos (pág. seguinte) será
          avaliado.
        </span>
        <span>Rascunho Livre · Perfil 2</span>
      </footer>
    </div>
  );

  const renderPromptSheet = (task: FgvDiscursiveTask) => (
    <div className="print-a4-page print-prompt-page">
      <header className="print-doc-header">
        <div>
          <div className="print-doc-eyebrow">
            CADERNO DE QUESTÃO TREINO · {task.subjectCategory.toUpperCase()} · ITEM 11.7 (SEM
            GABARITO)
          </div>
          <h3 className="print-doc-title">
            {task.code}: {task.title}
          </h3>
        </div>
        <div className="print-doc-badge">20,00 PTS · 30L</div>
      </header>

      <div className="print-prompt-meta">
        <div>
          <strong>Atribuição do Cargo (Item 3.3 / Lei 9.650/98):</strong> {task.cargoAttribution}
        </div>
        <div>
          <strong>Anexo I (Perfil 2):</strong> {task.editalTopics.join(' · ')}
        </div>
      </div>

      <section className="print-prompt-body">
        <h4>Enunciado &amp; Caso Técnico</h4>
        <p>
          <MathText text={task.scenarioText} />
        </p>

        <h4>Responda objetivamente às alíneas (máximo de 30 linhas no total):</h4>
        <div className="print-prompt-subqs">
          {task.subQuestions.map((sub) => (
            <div key={sub.code} className="print-prompt-subq">
              <strong>
                Alínea ({sub.code}) — até {sub.points.toFixed(2)} pts:
              </strong>{' '}
              <MathText text={sub.prompt} />
            </div>
          ))}
        </div>
      </section>

      <footer className="print-doc-footer">
        <span>Folha de Textos Definitivos (30 linhas) na página seguinte · Sem gabarito</span>
        <span>Treino Offline no Papel · Bacen 2027</span>
      </footer>
    </div>
  );

  return (
    <div
      className="modal-backdrop print-modal-root"
      role="dialog"
      aria-modal="true"
      aria-labelledby="print-modal-title"
      onClick={(ev) => {
        if (ev.target === ev.currentTarget) onClose();
      }}
    >
      <div className="modal-card print-modal-card">
        <div className="modal-header print-modal-header">
          <div className="modal-title-wrap">
            <div className="modal-icon-badge">
              <Printer size={19} />
            </div>
            <div>
              <h2 id="print-modal-title">Central de Impressão A4 — Papel &amp; PDF</h2>
              <p className="muted-note">
                Layout sempre em papel branco de alto contraste (mesmo no Modo Noturno) para imprimir
                ou salvar em PDF.
              </p>
            </div>
          </div>

          <div className="print-header-actions">
            <button type="button" className="btn btn-primary" onClick={handlePrintNow}>
              <Printer size={16} /> Imprimir / Salvar PDF
            </button>
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Fechar central de impressão"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="modal-body print-modal-body">
          {/* Barra de seleção e opções (oculta automaticamente na impressão) */}
          <div className="print-controls-bar">
            <div className="print-doc-tabs" role="tablist" aria-label="Escolha o papel para imprimir">
              <button
                type="button"
                role="tab"
                aria-selected={activeDoc === 'syllabus'}
                className={`part-tab ${activeDoc === 'syllabus' ? 'active' : ''}`}
                onClick={() => setActiveDoc('syllabus')}
              >
                <ScrollText size={15} />
                <span>
                  <strong>1. Conteúdo Programático</strong>
                  <small>Separado em Básico e Específico (Perfil 2)</small>
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeDoc === 'fgv_sheet'}
                className={`part-tab ${activeDoc === 'fgv_sheet' ? 'active' : ''}`}
                onClick={() => setActiveDoc('fgv_sheet')}
              >
                <FileSpreadsheet size={15} />
                <span>
                  <strong>2. Folha Discursiva FGV em Branco</strong>
                  <small>Padrão 30 linhas numeradas (01–30)</small>
                </span>
              </button>
            </div>

            {activeDoc === 'syllabus' ? (
              <div className="print-options-row">
                <div className="print-opt-group">
                  <span className="print-opt-label">Módulos no papel:</span>
                  <div className="print-pills-group">
                    {[
                      { id: 'both' as SyllabusScope, label: 'Básico + Específico' },
                      { id: 'basic' as SyllabusScope, label: 'Só Básico (30 pts)' },
                      { id: 'specific' as SyllabusScope, label: 'Só Específico (60 pts)' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        className={`status-btn ${syllabusScope === opt.id ? 'active' : ''}`}
                        onClick={() => setSyllabusScope(opt.id)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="print-opt-group">
                  <span className="print-opt-label">Nível de detalhe:</span>
                  <div className="print-pills-group">
                    <button
                      type="button"
                      className={`status-btn ${syllabusDetail === 'official_only' ? 'active' : ''}`}
                      onClick={() => setSyllabusDetail('official_only')}
                    >
                      Só Edital Oficial (Limpo)
                    </button>
                    <button
                      type="button"
                      className={`status-btn ${syllabusDetail === 'with_notes' ? 'active' : ''}`}
                      onClick={() => setSyllabusDetail('with_notes')}
                    >
                      + Dicas FGV &amp; Novidades
                    </button>
                  </div>
                </div>

                <div className="print-checkbox-row">
                  {syllabusScope === 'both' && (
                    <label className="print-check-label">
                      <input
                        type="checkbox"
                        checked={separateModulePage}
                        onChange={(e) => setSeparateModulePage(e.target.checked)}
                      />
                      <span>Iniciar Específico em nova página (folhas separadas)</span>
                    </label>
                  )}
                  <label className="print-check-label">
                    <input
                      type="checkbox"
                      checked={blankCheckboxes}
                      onChange={(e) => setBlankCheckboxes(e.target.checked)}
                    />
                    <span>Caixinhas em branco para marcar à caneta</span>
                  </label>
                </div>
              </div>
            ) : (
              <div className="print-options-row">
                <div className="print-opt-group">
                  <span className="print-opt-label">Formato da folha:</span>
                  <div className="print-pills-group">
                    <button
                      type="button"
                      className={`status-btn ${fgvLayout === 'single' ? 'active' : ''}`}
                      onClick={() => setFgvLayout('single')}
                    >
                      1 Folha (30 linhas em branco)
                    </button>
                    <button
                      type="button"
                      className={`status-btn ${fgvLayout === 'double_exam' ? 'active' : ''}`}
                      onClick={() => setFgvLayout('double_exam')}
                    >
                      Prova Completa (Q1 + Q2 · 2 págs.)
                    </button>
                    <button
                      type="button"
                      className={`status-btn ${fgvLayout === 'draft_and_final' ? 'active' : ''}`}
                      onClick={() => setFgvLayout('draft_and_final')}
                    >
                      Rascunho + Definitiva (2 págs.)
                    </button>
                  </div>
                </div>

                <div className="print-opt-group">
                  <label className="print-opt-label" htmlFor="print-fgv-task-select">
                    Cabeçalho / Enunciado:
                  </label>
                  <select
                    id="print-fgv-task-select"
                    className="print-select"
                    value={selectedTaskId}
                    onChange={(e) => {
                      setSelectedTaskId(e.target.value);
                      if (e.target.value === 'blank') setIncludePromptPage(false);
                    }}
                  >
                    <option value="blank">Totalmente em branco (padrão oficial FGV)</option>
                    {activeFgvTask && (
                      <option value="active">
                        Questão aberta agora: {activeFgvTask.code}
                      </option>
                    )}
                    {FGV_DISCURSIVE_TASKS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.code} — {t.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="print-checkbox-row">
                  <label className="print-check-label">
                    <input
                      type="checkbox"
                      checked={includeScoreFooter}
                      onChange={(e) => setIncludeScoreFooter(e.target.checked)}
                    />
                    <span>Régua de autoavaliação FGV no rodapé ((a)/(b)/(c)/Nota)</span>
                  </label>
                  {linkedTask && (
                    <label className="print-check-label">
                      <input
                        type="checkbox"
                        checked={includePromptPage}
                        onChange={(e) => setIncludePromptPage(e.target.checked)}
                      />
                      <span>Anexar página com o enunciado de {linkedTask.code} (sem gabarito)</span>
                    </label>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Palco A4 com folha(s) pronta(s) para pré-visualização e window.print() */}
          <div className="print-preview-stage">
            {activeDoc === 'syllabus' ? (
              <>
                {(syllabusScope === 'both' || syllabusScope === 'basic') &&
                  renderSyllabusModule(
                    'I',
                    'PARTE I — CONHECIMENTOS BÁSICOS (MÓDULO I — GERAIS)',
                    'Português (10), Língua Inglesa (8), Raciocínio Lógico Matemático (6) e Legislação e Ética (6)',
                    basicGroups,
                    false
                  )}

                {(syllabusScope === 'both' || syllabusScope === 'specific') &&
                  renderSyllabusModule(
                    'II',
                    'PARTE II — CONHECIMENTOS ESPECÍFICOS (MÓDULO II — POLÍTICA ECONÔMICA)',
                    'Macroeconomia (20), Microeconomia (10), Finanças (10) e Estatística e Econometria (20) · Base única da Discursiva',
                    specificGroups,
                    syllabusScope === 'both' && separateModulePage
                  )}
              </>
            ) : (
              <>
                {linkedTask && includePromptPage && renderPromptSheet(linkedTask)}

                {fgvLayout === 'single' && renderFgvAnswerSheet(1, 1)}

                {fgvLayout === 'double_exam' && (
                  <>
                    {renderFgvAnswerSheet(1, 2, 'QUESTÃO 1 (20,00 pts · até 30 linhas)')}
                    {renderFgvAnswerSheet(2, 2, 'QUESTÃO 2 (20,00 pts · até 30 linhas)')}
                  </>
                )}

                {fgvLayout === 'draft_and_final' && (
                  <>
                    {renderDraftSheet()}
                    {renderFgvAnswerSheet(1, 1)}
                  </>
                )}
              </>
            )}
          </div>

          <div className="print-modal-footer-hint">
            <FileText size={14} />
            <span>
              Dica: na janela de impressão do navegador, escolha{' '}
              <strong>&ldquo;Salvar como PDF&rdquo;</strong> para gerar o arquivo ou selecione sua
              impressora (A4 · margens padrão · cabeçalhos/rodapés do navegador opcionais).
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

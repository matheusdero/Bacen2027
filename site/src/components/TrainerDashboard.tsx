import React, { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  CalendarCheck2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Cloud,
  Compass,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Flame,
  Landmark,
  ListChecks,
  Printer,
  RotateCcw,
  ScrollText,
  ShieldCheck,
  SlidersHorizontal,
  Target,
  TrendingUp,
  Upload,
  Wand2,
  X,
} from 'lucide-react';
import {
  BACEN_2027_AUTHORIZATION,
  EXAM_BENCHMARKS_2024,
  KNOWLEDGE_LEVEL_LABELS,
  SUBJECTS,
} from '../data/benchmarks2024';
import { EDITAL_2026_META } from '../data/edital2026';
import { FGV_EXAM_COMPARISON, FGV_SUBJECT_SHIFTS } from '../data/fgvIntelligence';
import { FGV_QUESTIONS } from '../data/questionsFgv';
import { SYLLABUS_TOPICS } from '../data/syllabus';
import {
  AutoCalibrationResult,
  buildAdaptivePlan,
  classifyAccuracyTier,
  computeCebraspeScore,
  computeEditalEvolutionSummary,
  computeFgvScore,
  computeSubjectCalibrationFromExam,
  getTopicExamStats,
  getTopicPriorityOrder,
} from '../hooks/useTrainerState';
import {
  BancaId,
  EvolutionMilestone,
  KnowledgeRating,
  QuestionItem,
  StudyDayRecord,
  SubjectId,
  SyncStateStatus,
  TrainerProfile,
} from '../types';
import { EvolutionTimelineCard } from './EvolutionTimelineCard';
import { ExamCountdown } from './ExamCountdown';
import { MathText } from './MathText';
import { PrintableDocType } from './PrintSheetsModal';
import { StudyConsistencyCard } from './StudyConsistencyCard';

type DashboardGroupId = 'alvo' | 'evolucao' | 'plano' | 'perfil';
type GroupTone = 'blue' | 'emerald' | 'amber' | 'violet';

interface DashboardGroupMeta {
  id: DashboardGroupId;
  number: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  tone: GroupTone;
}

const DASHBOARD_GROUPS: DashboardGroupMeta[] = [
  {
    id: 'alvo',
    number: '01',
    shortLabel: 'Autorização 2027 & Régua',
    title: 'Autorização Bacen 2027, Alvo Real & Régua 2024',
    subtitle:
      'Portaria MGI nº 5.508/2026 (170 vagas · Banca FGV definida em 18/11/2026) + régua 2024 e radar FGV',
    tone: 'blue',
  },
  {
    id: 'evolucao',
    number: '02',
    shortLabel: 'Frequência & Evolução',
    title: 'Frequência de Estudo & Curva Temporal',
    subtitle: 'Dias de estudo efetivo validados, sequência atual, calendário de 12 semanas e linha do tempo',
    tone: 'emerald',
  },
  {
    id: 'plano',
    number: '03',
    shortLabel: 'Plano & Ataque Imediato',
    title: 'Plano Semanal Adaptativo & Fila de Ataque',
    subtitle: 'Calibração 0–4 por disciplina, distribuição de horas e Top 6 tópicos de maior impacto',
    tone: 'amber',
  },
  {
    id: 'perfil',
    number: '04',
    shortLabel: 'Perfil, 2024 & Backups',
    title: 'Seu Perfil, Base 2024 & Segurança dos Dados',
    subtitle: 'Configuração da jornada semanal, notas de referência BCB 2024, nuvem GitHub Gist e backups JSON',
    tone: 'violet',
  },
];

interface DashboardGroupProps {
  meta: DashboardGroupMeta;
  icon: React.ReactNode;
  collapsed: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

/** Semantic color-coded container separating TrainerDashboard blocks for scannability. */
const DashboardGroup: React.FC<DashboardGroupProps> = ({
  meta,
  icon,
  collapsed,
  onToggle,
  children,
}) => (
  <section
    id={`dash-group-${meta.id}`}
    className={`dash-group dash-group--${meta.tone} ${collapsed ? 'dash-group--collapsed' : ''}`}
    aria-label={`Grupo ${meta.number}: ${meta.title}`}
  >
    <div className="dash-group-header">
      <div className="dash-group-title-wrap">
        <span className="dash-group-pill">
          {icon}
          <span>Grupo {meta.number}</span>
        </span>
        <div>
          <h2 className="dash-group-title">{meta.title}</h2>
          <p className="dash-group-subtitle">{meta.subtitle}</p>
        </div>
      </div>

      <button
        type="button"
        className="dash-group-toggle"
        onClick={onToggle}
        aria-expanded={!collapsed}
        title={collapsed ? `Expandir ${meta.title}` : `Recolher ${meta.title}`}
      >
        <span>{collapsed ? 'Expandir' : 'Recolher'}</span>
        {collapsed ? <ChevronDown size={15} /> : <ChevronUp size={15} />}
      </button>
    </div>

    {!collapsed && <div className="dash-group-body">{children}</div>}
  </section>
);

interface TrainerDashboardProps {
  profile: TrainerProfile;
  todayStudyProgress: StudyDayRecord;
  allQuestions: QuestionItem[];
  syncStatus: SyncStateStatus;
  githubLogin?: string;
  onOpenSyncModal: () => void;
  onUpdateField: <K extends keyof TrainerProfile>(field: K, value: TrainerProfile[K]) => void;
  onSetRating: (subjectId: SubjectId, rating: KnowledgeRating) => void;
  onAutoCalibrate: () => AutoCalibrationResult;
  onAddMilestone: (
    allQuestions: QuestionItem[],
    label: string,
    source?: EvolutionMilestone['source'],
    overrideExam?: { netScore: number; answeredCount: number },
    note?: string
  ) => void;
  onDeleteMilestone: (milestoneId: string) => void;
  onExportJson: () => void;
  onImportJson: (text: string) => boolean;
  onReset: () => void;
  onNavigateToSyllabus: (subjectId?: SubjectId, topicId?: string) => void;
  onNavigateToEditalTracker: () => void;
  onNavigateToEditalOficial: () => void;
  onNavigateToQuestion: (questionId: number, banca?: BancaId) => void;
  onNavigateToDiscursivas: (banca?: BancaId) => void;
  onNavigateToSimulator: (banca?: BancaId) => void;
  onOpenPrint: (doc: PrintableDocType) => void;
}

export const TrainerDashboard: React.FC<TrainerDashboardProps> = ({
  profile,
  todayStudyProgress,
  allQuestions,
  syncStatus,
  githubLogin,
  onOpenSyncModal,
  onUpdateField,
  onSetRating,
  onAutoCalibrate,
  onAddMilestone,
  onDeleteMilestone,
  onExportJson,
  onImportJson,
  onReset,
  onNavigateToSyllabus,
  onNavigateToEditalTracker,
  onNavigateToEditalOficial,
  onNavigateToQuestion,
  onNavigateToDiscursivas,
  onNavigateToSimulator,
  onOpenPrint,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importFeedback, setImportFeedback] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [calibrationNotice, setCalibrationNotice] = useState<AutoCalibrationResult | null>(null);
  const [fgvEliminatedExample, setFgvEliminatedExample] = useState<0 | 1 | 2 | 3>(2);
  const [collapsedGroups, setCollapsedGroups] = useState<Record<DashboardGroupId, boolean>>({
    alvo: false,
    evolucao: false,
    plano: false,
    perfil: false,
  });

  const toggleGroup = (id: DashboardGroupId) => {
    setCollapsedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const jumpToGroup = (id: DashboardGroupId) => {
    setCollapsedGroups((prev) => (prev[id] ? { ...prev, [id]: false } : prev));
    window.requestAnimationFrame(() => {
      const el = document.getElementById(`dash-group-${id}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const questionMap = useMemo(
    () => new Map<number, QuestionItem>(allQuestions.map((q) => [q.id, q])),
    [allQuestions]
  );

  const calibrationMap = useMemo(
    () => computeSubjectCalibrationFromExam(profile, allQuestions),
    [profile, allQuestions]
  );

  const calibratableSubjectsCount = useMemo(
    () => Object.values(calibrationMap).filter((c) => c.hasEnoughSample).length,
    [calibrationMap]
  );

  const editalSummary = useMemo(
    () => computeEditalEvolutionSummary(profile, allQuestions, true),
    [profile, allQuestions]
  );
  const adaptivePlan = useMemo(
    () => buildAdaptivePlan(profile, editalSummary),
    [profile, editalSummary]
  );
  const topPriorityTopics = useMemo(
    () => getTopicPriorityOrder(SYLLABUS_TOPICS, profile, allQuestions).slice(0, 6),
    [profile, allQuestions]
  );

  const p1Questions = useMemo(() => allQuestions.filter((q) => q.prova === 'P1'), [allQuestions]);
  const p2Questions = useMemo(() => allQuestions.filter((q) => q.prova === 'P2'), [allQuestions]);

  const overallStats = useMemo(
    () => computeCebraspeScore(allQuestions, profile.questionAttempts),
    [allQuestions, profile.questionAttempts]
  );
  const p1Stats = useMemo(
    () => computeCebraspeScore(p1Questions, profile.questionAttempts),
    [p1Questions, profile.questionAttempts]
  );
  const p2Stats = useMemo(
    () => computeCebraspeScore(p2Questions, profile.questionAttempts),
    [p2Questions, profile.questionAttempts]
  );
  const fgvStats = useMemo(
    () => computeFgvScore(FGV_QUESTIONS, profile.fgvAttempts),
    [profile.fgvAttempts]
  );

  const dominatedTopics = useMemo(
    () => SYLLABUS_TOPICS.filter((t) => profile.topicStatuses[t.id] === 'dominado').length,
    [profile.topicStatuses]
  );

  const trackBench = useMemo(() => {
    if (profile.targetTrack === 'PcD') {
      return {
        label: 'PcD (3 vagas imediatas / 8 CR)',
        cutoffObj: EXAM_BENCHMARKS_2024.realResultsEd10.PcD.cutoffNFPO,
        medianObj: EXAM_BENCHMARKS_2024.realResultsEd10.PcD.medianNFPO,
        immediateCutoffTotal: EXAM_BENCHMARKS_2024.realResultsEd10.PcD.pos3TotalProvisional,
        crCutoffTotal: EXAM_BENCHMARKS_2024.realResultsEd10.PcD.pos8TotalProvisional,
      };
    }
    if (profile.targetTrack === 'PP') {
      return {
        label: 'Pessoas Pretas / PP (10 imediatas / 30 CR)',
        cutoffObj: EXAM_BENCHMARKS_2024.realResultsEd10.PP.cutoffNFPO,
        medianObj: EXAM_BENCHMARKS_2024.realResultsEd10.PP.medianNFPO,
        immediateCutoffTotal: EXAM_BENCHMARKS_2024.realResultsEd10.PP.pos10TotalProvisional,
        crCutoffTotal: EXAM_BENCHMARKS_2024.realResultsEd10.PP.pos30TotalProvisional,
      };
    }
    return {
      label: 'Ampla Concorrência / AC (37 imediatas / 112 CR)',
      cutoffObj: EXAM_BENCHMARKS_2024.realResultsEd10.AC.cutoffNFPO,
      medianObj: EXAM_BENCHMARKS_2024.realResultsEd10.AC.medianNFPO,
      immediateCutoffTotal: EXAM_BENCHMARKS_2024.realResultsEd10.AC.pos37TotalProvisional,
      crCutoffTotal: EXAM_BENCHMARKS_2024.realResultsEd10.AC.pos112TotalProvisional,
    };
  }, [profile.targetTrack]);

  const user2024TotalObj =
    (profile.score2024P1 ?? 0) + (profile.score2024P2 ?? 0);
  const has2024Scores =
    profile.score2024P1 !== undefined || profile.score2024P2 !== undefined;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportJson(String(reader.result ?? ''));
      setImportFeedback(
        ok
          ? 'Backup restaurado com sucesso!'
          : 'Arquivo JSON inválido para restauração.'
      );
      window.setTimeout(() => setImportFeedback(null), 4000);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="view-stack">
      {/* Banner do Treinador */}
      <section className="coach-hero card">
        <div className="coach-hero-top">
          <div>
            <span className="eyebrow">
              Edital nº 1/2026 Publicado (28/12) · Banca FGV · Auditor — Perfil 2: Política Econômica
            </span>
            <h1>Plano de Preparação Bacen 2027 — Perfil 2 (Economia) + Base 2024</h1>
            <p className="hero-subtitle">
              Edital oficial publicado no DOU de 28/12/2026: provas prováveis em{' '}
              <strong>11/04/2027</strong>, inscrições de <strong>04/01 a 04/02/2027</strong> e{' '}
              <strong>6 vagas imediatas na Ampla Concorrência em Política Econômica (Brasília)</strong>.
              Base Cebraspe 2024 preservada integralmente para treino conceitual e histórico.
            </p>
            <button
              type="button"
              className="hero-auth-strip"
              onClick={onNavigateToEditalOficial}
              title="Abrir aba exclusiva do Edital nº 1/2026 com conteúdo programático do Perfil 2"
            >
              <ScrollText size={14} />
              <span>
                <strong>Edital nº 1/2026 (FGV):</strong> Prova <strong>11/04/2027</strong> · Perfil
                2 (AC): <strong>6 vagas imediatas</strong> · Corte 30 discursivas →
              </span>
            </button>
          </div>
          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={onNavigateToEditalOficial}
            >
              <ScrollText size={16} />
              Edital 2026/27 (Perfil 2)
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigateToQuestion(1, 'fgv')}
            >
              <Compass size={16} />
              Treino FGV ({fgvStats.answeredCount}/{FGV_QUESTIONS.length})
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={onNavigateToEditalTracker}
            >
              <ListChecks size={16} />
              Evolução ({editalSummary.completedItems}/{editalSummary.totalItems})
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => onNavigateToSimulator('cebraspe')}
            >
              <Target size={16} />
              Simulados
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => onOpenPrint('syllabus')}
              title="Imprimir Conteúdo Programático (Básico + Específico) ou Folha Discursiva FGV em branco"
            >
              <Printer size={16} />
              Imprimir Papéis A4
            </button>
          </div>
        </div>

        {/* KPIs em 4 cartões */}
        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-label">Evolução no Edital</div>
            <div className="kpi-value">
              {editalSummary.completedItems} / {editalSummary.totalItems} ({editalSummary.completionPercent}%)
            </div>
            <div className="kpi-meta">
              {editalSummary.totalQuestions > 0 && editalSummary.overallAccuracyPercent !== null
                ? `${editalSummary.totalQuestions} q. · ${editalSummary.overallAccuracyPercent.toFixed(1)}% acerto · ${dominatedTopics}/${SYLLABUS_TOPICS.length} aulas`
                : `Aulas concluídas: ${dominatedTopics}/${SYLLABUS_TOPICS.length}`}
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">
              Questões 2024 Julgadas{' '}
              {(profile.currentExamRound ?? 1) > 1 || (profile.examRoundsHistory?.length ?? 0) > 0
                ? `· Rodada ${profile.currentExamRound ?? 1}`
                : ''}
            </div>
            <div className="kpi-value">
              {overallStats.answeredCount} / {allQuestions.length - overallStats.annulledCount}
            </div>
            <div className="kpi-meta">
              {overallStats.accuracyPercent !== null
                ? `Acerto: ${overallStats.accuracyPercent.toFixed(1)}% (${overallStats.correctCount}C · ${overallStats.wrongCount}E · ${overallStats.blankCount}B)`
                : (profile.examRoundsHistory?.length ?? 0) > 0
                ? `Nova rodada em branco · R${profile.examRoundsHistory![profile.examRoundsHistory!.length - 1].round}: ${profile.examRoundsHistory![profile.examRoundsHistory!.length - 1].netScore.toFixed(2)} pts`
                : 'Nenhuma questão marcada ainda'}
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Nota Líquida Atual (P1+P2)</div>
            <div className="kpi-value">
              {overallStats.netScore.toFixed(2)} pts
            </div>
            <div className="kpi-meta">
              P1: {p1Stats.netScore.toFixed(1)} · P2: {p2Stats.netScore.toFixed(1)} (incl. +5,00 de anuladas)
            </div>
          </div>
          <div className="kpi-card highlight">
            <div className="kpi-label">Alvo Real {profile.targetTrack} (Ed. nº 10)</div>
            <div className="kpi-value">{trackBench.cutoffObj.toFixed(2)} obj.</div>
            <div className="kpi-meta">
              Mediana classificados: {trackBench.medianObj.toFixed(2)} · Imediatas total:{' '}
              {trackBench.immediateCutoffTotal.toFixed(2)}
            </div>
          </div>
        </div>

        {/* Navegação rápida por grupos temáticos */}
        <nav className="dash-group-nav" aria-label="Ir para grupo do painel">
          {DASHBOARD_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              className={`dash-group-nav-pill dash-group-nav-pill--${g.tone}`}
              onClick={() => jumpToGroup(g.id)}
            >
              <span className="dash-group-nav-dot" aria-hidden="true" />
              <strong>{g.number}</strong>
              <span>{g.shortLabel}</span>
            </button>
          ))}
        </nav>
      </section>

      {/* GRUPO 01 — Autorização 2027, Alvo Real & Régua Oficial 2024 */}
      <DashboardGroup
        meta={DASHBOARD_GROUPS[0]}
        icon={<Award size={14} />}
        collapsed={collapsedGroups.alvo}
        onToggle={() => toggleGroup('alvo')}
      >
        <section className="card auth-2027-card">
          <div className="card-header">
            <h2>
              <Landmark size={18} /> Autorização Oficial Bacen 2027 · Portaria MGI nº 5.508/2026
            </h2>
            <span className="badge badge-emerald">
              DOU {BACEN_2027_AUTHORIZATION.publishedAt} · {BACEN_2027_AUTHORIZATION.totalVacancies} vagas imediatas
            </span>
          </div>

          <div className="auth-timeline-grid">
            <div className="auth-stat-tile highlight">
              <div className="auth-stat-label">Auditor do BCB (ex-Analista · NS)</div>
              <div className="auth-stat-value">
                {BACEN_2027_AUTHORIZATION.auditorVacancies.total} vagas imediatas
              </div>
              <div className="auth-stat-meta">
                {BACEN_2027_AUTHORIZATION.auditorVacancies.AC} AC ·{' '}
                {BACEN_2027_AUTHORIZATION.auditorVacancies.negras} Negras ·{' '}
                {BACEN_2027_AUTHORIZATION.auditorVacancies.pcd} PcD ·{' '}
                {BACEN_2027_AUTHORIZATION.auditorVacancies.indigenas} Indíg. ·{' '}
                {BACEN_2027_AUTHORIZATION.auditorVacancies.quilombolas} Quilomb.
              </div>
            </div>

            <div className="auth-stat-tile">
              <div className="auth-stat-label">Total Autorizado no BCB</div>
              <div className="auth-stat-value">{BACEN_2027_AUTHORIZATION.totalVacancies} vagas</div>
              <div className="auth-stat-meta">
                100 Auditor (NS) · 50 Técnico (NI) · 20 Procurador (NS)
              </div>
            </div>

            <div className="auth-stat-tile">
              <div className="auth-stat-label">Edital nº 1/2026 · Publicado</div>
              <div className="auth-stat-value">
                <Clock size={15} /> DOU 28/12/2026
              </div>
              <div className="auth-stat-meta">
                Inscrições: 04/01 a 04/02/2027 · Taxa R$ 100 · Foto 3x4
              </div>
            </div>

            <div className="auth-stat-tile">
              <div className="auth-stat-label">Provas Objetiva &amp; Discursiva</div>
              <ExamCountdown variant="tile" />
            </div>

            <div className="auth-stat-tile highlight-fgv">
              <div className="auth-stat-label">Vagas Imediatas · Perfil 2 (AC · BSB)</div>
              <div className="auth-stat-value">6 vagas imediatas</div>
              <div className="auth-stat-meta">
                Ampla Concorrência · Corte de 30 discursivas corrigidas
              </div>
            </div>
          </div>

          <div className="auth-table-wrap">
            <table className="auth-quota-table" aria-label="Quadro oficial de vagas da Portaria MGI nº 5.508/2026">
              <thead>
                <tr>
                  <th>Cargo Autorizado</th>
                  <th>Nível</th>
                  <th>Ampla (AC)</th>
                  <th>Negras</th>
                  <th>PcD</th>
                  <th>Indígenas</th>
                  <th>Quilombolas</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {BACEN_2027_AUTHORIZATION.roles.map((row) => (
                  <tr key={row.id} className={row.highlight ? 'is-target-role' : undefined}>
                    <td>
                      <strong>{row.cargo}</strong>
                      {row.formerName && <span className="auth-role-tag">{row.formerName}</span>}
                    </td>
                    <td>{row.escolaridade}</td>
                    <td>{row.AC}</td>
                    <td>{row.negras}</td>
                    <td>{row.pcd}</td>
                    <td>{row.indigenas}</td>
                    <td>{row.quilombolas}</td>
                    <td>
                      <strong>{row.total}</strong>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td>
                    <strong>TOTAL GERAL (Portaria MGI nº 5.508/2026)</strong>
                  </td>
                  <td>—</td>
                  <td>{BACEN_2027_AUTHORIZATION.totalsByQuota.AC}</td>
                  <td>{BACEN_2027_AUTHORIZATION.totalsByQuota.negras}</td>
                  <td>{BACEN_2027_AUTHORIZATION.totalsByQuota.pcd}</td>
                  <td>{BACEN_2027_AUTHORIZATION.totalsByQuota.indigenas}</td>
                  <td>{BACEN_2027_AUTHORIZATION.totalsByQuota.quilombolas}</td>
                  <td>
                    <strong>{BACEN_2027_AUTHORIZATION.totalsByQuota.total}</strong>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="auth-notes-list">
            <p className="muted-note">
              <strong>Ref. oficial:</strong> {BACEN_2027_AUTHORIZATION.douReference} (Processo nº{' '}
              {BACEN_2027_AUTHORIZATION.processNumber}). {BACEN_2027_AUTHORIZATION.strategicNotes[0]}{' '}
              {BACEN_2027_AUTHORIZATION.strategicNotes[1]}
            </p>
            <div className="auth-ext-links">
              <a
                href={EDITAL_2026_META.editalPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-outline"
              >
                <FileText size={14} /> Baixar / Ler Edital nº 1/2026 (PDF) <ExternalLink size={12} />
              </a>
              <a
                href={EDITAL_2026_META.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-outline"
              >
                Portal FGV (BCB 2026) <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </section>

        <section className="card">
          <div className="card-header">
            <h2>
              <Award size={18} /> Régua Oficial do Bacen 2024 (Cargo 1 — Ed. nº 10)
            </h2>
            <span className="badge">{EXAM_BENCHMARKS_2024.applicantsTotal.toLocaleString('pt-BR')} inscritos</span>
          </div>

          <div className="bench-insight-grid">
            <div className="bench-summary-list">
              <div className="bench-row">
                <span>Corte mínimos do Edital</span>
                <strong>
                  P1 ≥ 10,00 · P2 ≥ 21,00 · Obj ≥ 36,00 · Disc ≥ 40,00
                </strong>
              </div>
              <div className="bench-row">
                <span>Corte real 161ª posição AC (ir p/ discursiva)</span>
                <strong>{EXAM_BENCHMARKS_2024.realResultsEd10.AC.cutoffNFPO.toFixed(2)} / 120 pts</strong>
              </div>
              <div className="bench-row">
                <span>Mediana dos 164 AC com discursiva corrigida</span>
                <strong>
                  {EXAM_BENCHMARKS_2024.realResultsEd10.AC.medianNFPO.toFixed(2)} pts (P1{' '}
                  {EXAM_BENCHMARKS_2024.realResultsEd10.AC.medianP1.toFixed(2)} + P2{' '}
                  {EXAM_BENCHMARKS_2024.realResultsEd10.AC.medianP2.toFixed(2)})
                </strong>
              </div>
              <div className="bench-row">
                <span>Mediana Discursivas AC (P3 30pts + P4 50pts)</span>
                <strong>
                  P3: {EXAM_BENCHMARKS_2024.realResultsEd10.AC.medianP3.toFixed(2)} · P4:{' '}
                  {EXAM_BENCHMARKS_2024.realResultsEd10.AC.medianP4.toFixed(2)}
                </strong>
              </div>
              <div className="bench-row">
                <span>Corte Vagas Imediatas (#37 AC / #10 PP / #3 PcD)</span>
                <strong>
                  164,05 AC · 154,80 PP · 160,69 PcD (de 200 pts)
                </strong>
              </div>
              <div className="bench-row">
                <span>Corte Cadastro Reserva (#112 AC / #30 PP / #8 PcD)</span>
                <strong>149,81 AC · 142,52 PP · 138,56 PcD</strong>
              </div>
            </div>

            <div className="coach-callout bench-callout-fill">
              <AlertTriangle size={18} />
              <div>
                <strong>Insight crucial do Treinador sobre a regra Cebraspe (+1 / -0,50):</strong>{' '}
                Na AC de 2024, o corte real da objetiva (<strong>84,50</strong>) foi 48,5 pontos acima do
                mínimo formal do edital (36,00). Com P1+P2 = 120 itens, chutar sem critério destrói a nota:
                cada erro anula meio acerto. Deixar 12–18 itens duvidosos em branco e acertar ~92–96
                coloca você na disputa pelas <strong>vagas imediatas</strong>!
              </div>
            </div>
          </div>
        </section>

        {/* Radar Estratégico FGV 2027 */}
        <section className="card fgv-radar-card">
          <div className="card-header">
            <div>
              <h2>
                <ShieldCheck size={18} /> Radar Estratégico FGV 2027 — Como Adaptar Sua Preparação
              </h2>
              <span className="subtitle-right">
                {BACEN_2027_AUTHORIZATION.bancaStatusNote} Toda a base 2024 permanece ativa!
              </span>
            </div>
            <div className="fgv-radar-actions">
              <button
                type="button"
                className="btn btn-sm btn-primary"
                onClick={() => onNavigateToQuestion(1, 'fgv')}
              >
                <Compass size={14} /> Treinar Banco FGV ({fgvStats.answeredCount}/{FGV_QUESTIONS.length})
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={() => onNavigateToSimulator('fgv')}
              >
                <Target size={14} /> Simulado FGV
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={() => onNavigateToDiscursivas('fgv')}
              >
                Discursiva FGV
              </button>
            </div>
          </div>

          <div className="fgv-strategy-bar">
            <div className="fgv-ev-calc">
              <div className="fgv-ev-title">
                <strong>Simulador de Regra FGV (A–E sem punição negativa):</strong>{' '}
                Quantas alternativas você consegue eliminar em uma questão difícil?
              </div>
              <div className="fgv-ev-pills" role="group" aria-label="Alternativas eliminadas na FGV">
                {([0, 1, 2, 3] as const).map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={`status-btn ${fgvEliminatedExample === n ? 'active' : ''}`}
                    onClick={() => setFgvEliminatedExample(n)}
                  >
                    Eliminei {n} ({5 - n} opções)
                  </button>
                ))}
              </div>
              <div className="fgv-ev-result">
                <span>
                  Chance ao chutar entre {5 - fgvEliminatedExample}:{' '}
                  <strong>{((1 / (5 - fgvEliminatedExample)) * 100).toFixed(1)}%</strong>
                </span>
                <span>
                  Ganho esperado vs. em branco:{' '}
                  <strong className="text-good">
                    +{(1 / (5 - fgvEliminatedExample)).toFixed(2)} pts/questão
                  </strong>
                </span>
                <span className="muted-note">
                  Na FGV <strong>nunca deixe em branco</strong> (em 10 dúvidas, eliminar 2 rende +3,3 pts; no Cebraspe renderia zero ou −0,50).
                </span>
              </div>
            </div>

            <div className="fgv-mini-progress">
              <div className="fgv-mini-kpi-label">Seu Treino Padrão FGV (A–E)</div>
              <div className="fgv-mini-kpi-value">
                {fgvStats.answeredCount} / {FGV_QUESTIONS.length} feitas
                {fgvStats.accuracyPercent !== null ? ` · ${fgvStats.accuracyPercent.toFixed(1)}%` : ''}
              </div>
              <div className="fgv-mini-kpi-meta">
                {fgvStats.answeredCount > 0
                  ? `${fgvStats.correctCount} acertos · ${fgvStats.wrongCount} erros · Rodada ${profile.fgvCurrentRound ?? 1}`
                  : '27 questões inéditas comentadas alternativa por alternativa (P1 + P2)'}
              </div>
            </div>
          </div>

          <div className="fgv-compare-grid">
            {FGV_EXAM_COMPARISON.map((item) => (
              <article key={item.id} className={`fgv-compare-item impact-${item.impactLevel}`}>
                <div className="fgv-compare-head">
                  <strong>{item.dimension}</strong>
                  <span className={`fgv-impact-pill impact-${item.impactLevel}`}>
                    {item.impactLevel === 'critico'
                      ? 'Impacto Crítico'
                      : item.impactLevel === 'alto'
                      ? 'Alto Impacto'
                      : 'Ajuste Tático'}
                  </span>
                </div>
                <div className="fgv-compare-cols">
                  <div>
                    <span className="fgv-col-tag">Cebraspe 2024</span>
                    <p>{item.cebraspe2024}</p>
                  </div>
                  <div>
                    <span className="fgv-col-tag is-fgv">FGV 2027</span>
                    <p>{item.fgv2027}</p>
                  </div>
                </div>
                <div className="fgv-compare-action">
                  <strong>O que fazer agora:</strong> {item.actionTip}
                </div>
              </article>
            ))}
          </div>
        </section>
      </DashboardGroup>

      {/* GRUPO 02 — Frequência de Estudo & Curva Temporal */}
      <DashboardGroup
        meta={DASHBOARD_GROUPS[1]}
        icon={<CalendarCheck2 size={14} />}
        collapsed={collapsedGroups.evolucao}
        onToggle={() => toggleGroup('evolucao')}
      >
        <StudyConsistencyCard
          studyDays={profile.studyDays}
          todayProgress={todayStudyProgress}
        />

        <EvolutionTimelineCard
          profile={profile}
          allQuestions={allQuestions}
          editalSummary={editalSummary}
          overallStats={overallStats}
          onAddMilestone={onAddMilestone}
          onDeleteMilestone={onDeleteMilestone}
        />
      </DashboardGroup>

      {/* GRUPO 03 — Plano Semanal Adaptativo & Fila de Ataque */}
      <DashboardGroup
        meta={DASHBOARD_GROUPS[2]}
        icon={<TrendingUp size={14} />}
        collapsed={collapsedGroups.plano}
        onToggle={() => toggleGroup('plano')}
      >
      <section className="card">
        <div className="card-header">
          <div>
            <h2>
              <TrendingUp size={18} /> Calibração do Seu Nível Atual &amp; Distribuição Semanal ({profile.weeklyHours}h/semana)
            </h2>
            <span className="subtitle-right">
              Ajuste manual (0–4) ou calibre automaticamente pela sua nota líquida na Prova 2024
            </span>
          </div>
          <button
            type="button"
            className="btn btn-sm btn-primary"
            disabled={calibratableSubjectsCount === 0}
            title={
              calibratableSubjectsCount === 0
                ? 'Responda ao menos 3 questões válidas (C, E ou Em branco) em alguma matéria da Prova 2024 para liberar a calibração'
                : `Calibrar ${calibratableSubjectsCount} disciplina(s) automaticamente pela Prova 2024`
            }
            onClick={() => setCalibrationNotice(onAutoCalibrate())}
          >
            <Wand2 size={14} />
            Auto-calibrar 0–4 pela Prova 2024
            {calibratableSubjectsCount > 0 ? ` (${calibratableSubjectsCount})` : ''}
          </button>
        </div>

        <div className="e26-plan-alert">
          <ScrollText size={16} />
          <div>
            <strong>Ajuste Fino do Edital nº 1/2026 para sua área (Perfil 2 · Política Econômica):</strong>{' '}
            <strong>COSIF saiu do Perfil 2</strong> (só cai no Perfil 1 — Supervisão). Na Específica (60 pts),{' '}
            <strong>Macroeconomia (20 pts)</strong> e <strong>Estatística &amp; Econometria (20 pts)</strong>{' '}
            somam 2/3 da nota; nos Gerais (30 pts), <strong>Língua Inglesa entrou valendo 8 questões</strong>.
          </div>
          <button
            type="button"
            className="btn btn-sm btn-outline"
            onClick={onNavigateToEditalOficial}
          >
            Ver Edital Perfil 2 →
          </button>
        </div>

        {calibrationNotice && (
          <div className="calibration-banner" role="status">
            <div className="calibration-banner-content">
              <strong>
                <Wand2 size={14} /> Calibração concluída em {calibrationNotice.calibratedCount}{' '}
                disciplina(s) pela Prova 2024:
              </strong>{' '}
              {calibrationNotice.changes.length > 0 ? (
                <span>
                  {calibrationNotice.changes
                    .map(
                      (c) =>
                        `${c.subjectShortName}: ${c.previousRating} → ${c.newRating} (${c.netPercent.toFixed(
                          0
                        )}% líq. em ${c.attemptedCount} q.)`
                    )
                    .join(' · ')}
                </span>
              ) : (
                <span>Todos os níveis com amostra suficiente já estavam alinhados com seu desempenho em 2024.</span>
              )}
              {calibrationNotice.skippedCount > 0 && (
                <span className="muted-note">
                  {' '}
                  · {calibrationNotice.skippedCount} matéria(s) com menos de 3 questões em 2024 (e Discursivas) foram mantidas.
                </span>
              )}
            </div>
            <button
              type="button"
              className="btn btn-xs btn-outline"
              onClick={() => setCalibrationNotice(null)}
              aria-label="Fechar aviso de calibração"
            >
              <X size={13} />
            </button>
          </div>
        )}

        <div className="plan-table-wrap">
          <table className="plan-table">
            <thead>
              <tr>
                <th>Disciplina / Prova</th>
                <th>Seu Nível Prévio (0–4)</th>
                <th>Edital &amp; Desempenho</th>
                <th>Alocação Sugerida</th>
                <th>Orientação do Treinador</th>
                <th>Ação</th>
              </tr>
            </thead>
            <tbody>
              {adaptivePlan.map((row) => {
                const calib = calibrationMap[row.subject.id];
                const suggested = calib?.suggestedRating ?? null;
                return (
                <tr key={row.subject.id}>
                  <td data-label="Disciplina" className="td-subject">
                    <div className="subj-cell">
                      <span
                        className="subj-dot"
                        style={{ backgroundColor: row.subject.accentColor }}
                      />
                      <div>
                        <div className="subj-name">{row.subject.name}</div>
                        <div className="subj-meta">
                          {row.subject.prova} · {row.subject.weightLabel}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td data-label="Nível Prévio (0–4)" className="td-rating">
                    <div className="rating-pills" role="group" aria-label={`Nível em ${row.subject.name}`}>
                      {([0, 1, 2, 3, 4] as KnowledgeRating[]).map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          className={`rating-pill ${row.rating === lvl ? 'active' : ''}`}
                          style={
                            row.rating === lvl
                              ? {
                                  backgroundColor: KNOWLEDGE_LEVEL_LABELS[lvl].color,
                                  borderColor: KNOWLEDGE_LEVEL_LABELS[lvl].color,
                                  color: '#fff',
                                }
                              : undefined
                          }
                          title={KNOWLEDGE_LEVEL_LABELS[lvl].label}
                          onClick={() => onSetRating(row.subject.id, lvl)}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                    <div className="rating-caption">
                      {KNOWLEDGE_LEVEL_LABELS[row.rating].short}
                      {calib?.hasEnoughSample && suggested !== null && calib.netPercent !== null && (
                        <>
                          {' · '}
                          {suggested !== row.rating ? (
                            <button
                              type="button"
                              className="calib-suggest-link"
                              title={`Aplicar nível ${suggested} (${KNOWLEDGE_LEVEL_LABELS[suggested].short}) com base nos ${calib.attemptedCount} itens de 2024`}
                              onClick={() => onSetRating(row.subject.id, suggested)}
                            >
                              2024 sugere {suggested} ({calib.netPercent.toFixed(0)}% líq.)
                            </button>
                          ) : (
                            <span className="calib-aligned-note">
                              alinhado a 2024 ({calib.netPercent.toFixed(0)}% líq.)
                            </span>
                          )}
                        </>
                      )}
                    </div>
                  </td>
                  <td data-label="Edital & Desempenho" className="td-edital">
                    <div className="dash-edital-cell">
                      <span className="topic-progress-chip">
                        {row.editalDoneCount}/{row.editalTotalCount} itens
                      </span>
                      {row.editalAccuracyPercent !== null ? (
                        <span
                          className={`tier-pill tier-${
                            classifyAccuracyTier(
                              row.editalAccuracyPercent,
                              row.editalQuestionsCount
                            ).tier
                          }`}
                        >
                          {row.editalAccuracyPercent.toFixed(1)}% ({row.editalQuestionsCount} q.)
                        </span>
                      ) : (
                        <span className="muted-note">
                          {row.topicsDone}/{row.topicsTotal} aulas
                        </span>
                      )}
                    </div>
                  </td>
                  <td data-label="Alocação Sugerida" className="td-hours">
                    <div className="hours-cell">
                      <strong>{row.recommendedWeeklyHours.toFixed(1)}h/sem</strong>
                      <span>({row.recommendedSharePercent}%)</span>
                    </div>
                  </td>
                  <td data-label="Orientação do Treinador" className="advice-cell td-advice">
                    <div>{row.coachAdvice}</div>
                    {FGV_SUBJECT_SHIFTS[row.subject.id] && (
                      <div className="fgv-plan-hint">
                        <span
                          className={`fgv-shift-tag ${
                            FGV_SUBJECT_SHIFTS[row.subject.id].highShift ? 'is-high' : ''
                          }`}
                        >
                          {FGV_SUBJECT_SHIFTS[row.subject.id].badge}
                        </span>{' '}
                        <span>
                          <MathText text={FGV_SUBJECT_SHIFTS[row.subject.id].tip} />
                        </span>
                      </div>
                    )}
                  </td>
                  <td data-label="Ação" className="td-action">
                    {row.subject.id === 'discursivas' ? (
                      <button
                        type="button"
                        className="btn btn-sm btn-outline"
                        onClick={() => onNavigateToDiscursivas('cebraspe')}
                      >
                        Treinar P3/P4
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="btn btn-sm btn-outline"
                        onClick={() => onNavigateToSyllabus(row.subject.id)}
                      >
                        Estudar
                      </button>
                    )}
                  </td>
                </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Próximos Passos Imediatos */}
      <section className="card">
        <div className="card-header">
          <h2>
            <Flame size={18} /> Fila de Ataque Imediato (Top 6 Tópicos por Lacuna × Incidência em 2024)
          </h2>
          <button
            type="button"
            className="btn btn-sm btn-outline"
            onClick={() => onNavigateToSyllabus()}
          >
            <BookOpen size={14} /> Ver Todo o Edital ({SYLLABUS_TOPICS.length} tópicos)
          </button>
        </div>

        <div className="priority-cards-grid">
          {topPriorityTopics.map((topic) => {
            const subj = SUBJECTS.find((s) => s.id === topic.subjectId);
            const status = profile.topicStatuses[topic.id] ?? 'nao_iniciado';
            const examStats = getTopicExamStats(topic, profile, questionMap);
            return (
              <div key={topic.id} className="priority-topic-card">
                <div className="ptc-top">
                  <span
                    className="badge badge-subj"
                    style={
                      {
                        '--subj-accent': subj?.accentColor ?? '#2563eb',
                      } as React.CSSProperties
                    }
                  >
                    {subj?.shortName} · {topic.level}
                  </span>
                  <div className="ptc-pills">
                    {examStats.attempted > 0 && (
                      <span
                        className={`topic-exam-chip ${
                          examStats.wrong > 0 || examStats.blank > 0 ? 'has-misses' : 'all-right'
                        }`}
                        title="Seu desempenho neste tópico nas questões válidas de 2024"
                      >
                        2024: {examStats.right}C · {examStats.wrong}E
                        {examStats.blank > 0 ? ` · ${examStats.blank}B` : ''}
                      </span>
                    )}
                    <span className={`status-pill status-${status}`}>
                      {status === 'nao_iniciado'
                        ? 'Não iniciado'
                        : status === 'em_estudo'
                        ? 'Em estudo'
                        : status === 'revisar'
                        ? 'Revisar'
                        : 'Dominado'}
                    </span>
                  </div>
                </div>
                <h3>{topic.title}</h3>
                <p>{topic.summary}</p>
                <div className="ptc-prereq">
                  <strong>Pré-requisito:</strong> {topic.prerequisites[0]}
                </div>
                <div className="ptc-actions">
                  <button
                    type="button"
                    className="btn btn-sm btn-primary"
                    onClick={() => onNavigateToSyllabus(topic.subjectId, topic.id)}
                  >
                    <CheckCircle2 size={14} /> Abrir Aula do Tópico
                  </button>
                  {topic.relatedQuestionIds.length > 0 && (
                    <button
                      type="button"
                      className="btn btn-sm btn-outline"
                      onClick={() => onNavigateToQuestion(topic.relatedQuestionIds[0])}
                    >
                      Questões ({topic.relatedQuestionIds.length})
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
      </DashboardGroup>

      {/* GRUPO 04 — Seu Perfil, Base 2024 & Segurança dos Dados */}
      <DashboardGroup
        meta={DASHBOARD_GROUPS[3]}
        icon={<SlidersHorizontal size={14} />}
        collapsed={collapsedGroups.perfil}
        onToggle={() => toggleGroup('perfil')}
      >
        <section className="card">
          <div className="card-header">
            <h2>
              <FileSpreadsheet size={18} /> Seu Diagnóstico &amp; Perfil de Estudo
            </h2>
            <span className="badge badge-info">Salvo localmente</span>
          </div>

          <div className="form-grid">
            <label className="field">
              <span>Seu nome / apelido</span>
              <input
                type="text"
                value={profile.candidateName}
                onChange={(e) => onUpdateField('candidateName', e.target.value)}
                placeholder="Ex.: Analista BCB 2027"
              />
            </label>

            <label className="field">
              <span>Modalidade de concorrência (corte 2024 · cota 2026/27)</span>
              <select
                value={profile.targetTrack}
                onChange={(e) =>
                  onUpdateField('targetTrack', e.target.value as 'AC' | 'PcD' | 'PP')
                }
              >
                <option value="AC">Ampla Concorrência (AC · 65 vagas Auditor 2026)</option>
                <option value="PP">Pessoas Negras / Cotas Étnico-Raciais (25+3+2 Auditor 2026 · PP 2024)</option>
                <option value="PcD">Pessoa com Deficiência (PcD · 5 vagas Auditor 2026)</option>
              </select>
            </label>

            <label className="field">
              <span>Horas líquidas por semana: {profile.weeklyHours}h</span>
              <input
                type="range"
                min={6}
                max={42}
                step={1}
                value={profile.weeklyHours}
                onChange={(e) => onUpdateField('weeklyHours', Number(e.target.value))}
              />
            </label>

            <label className="field checkbox-field">
              <input
                type="checkbox"
                checked={profile.did2024Exam}
                onChange={(e) => onUpdateField('did2024Exam', e.target.checked)}
              />
              <span>Fiz a prova BCB 2024 (Economia e Finanças)</span>
            </label>
          </div>

          {profile.did2024Exam && (
            <div className="scores-2024-box">
              <div className="subhead">Suas notas no Bacen 2024 (opcional — calibra a meta)</div>
              <div className="three-col-inputs">
                <label className="field">
                  <span>P1 (máx 50)</span>
                  <input
                    type="number"
                    step="0.5"
                    min={-25}
                    max={50}
                    placeholder="Ex: 34.5"
                    value={profile.score2024P1 ?? ''}
                    onChange={(e) =>
                      onUpdateField(
                        'score2024P1',
                        e.target.value === '' ? undefined : Number(e.target.value)
                      )
                    }
                  />
                </label>
                <label className="field">
                  <span>P2 (máx 70)</span>
                  <input
                    type="number"
                    step="0.5"
                    min={-35}
                    max={70}
                    placeholder="Ex: 42.0"
                    value={profile.score2024P2 ?? ''}
                    onChange={(e) =>
                      onUpdateField(
                        'score2024P2',
                        e.target.value === '' ? undefined : Number(e.target.value)
                      )
                    }
                  />
                </label>
                <label className="field">
                  <span>P3+P4 (máx 80)</span>
                  <input
                    type="number"
                    step="0.5"
                    min={0}
                    max={80}
                    placeholder="Ex: 60.0"
                    value={profile.score2024Disc ?? ''}
                    onChange={(e) =>
                      onUpdateField(
                        'score2024Disc',
                        e.target.value === '' ? undefined : Number(e.target.value)
                      )
                    }
                  />
                </label>
              </div>
              {has2024Scores && (
                <div className="coach-feedback-inline">
                  <strong>Leitura do Treinador:</strong> Sua objetiva em 2024 somou{' '}
                  <strong>{user2024TotalObj.toFixed(2)} pts</strong> contra o corte de{' '}
                  <strong>{trackBench.cutoffObj.toFixed(2)} pts</strong> para correção da
                  discursiva em {profile.targetTrack} (diferença de{' '}
                  <span
                    className={
                      user2024TotalObj >= trackBench.cutoffObj ? 'text-good' : 'text-warn'
                    }
                  >
                    {(user2024TotalObj - trackBench.cutoffObj >= 0 ? '+' : '') +
                      (user2024TotalObj - trackBench.cutoffObj).toFixed(2)}{' '}
                    pts
                  </span>
                  ).{' '}
                  {profile.score2024P1 !== undefined &&
                  profile.score2024P1 < EXAM_BENCHMARKS_2024.realResultsEd10.AC.medianP1
                    ? 'Atenção à P1: Português (25 itens) + Estatística P1 (10 itens) são alavancas rápidas de pontos líquidos!'
                    : 'Mantenha P1 alta e ataque os gargalos da P2 (Macro, Finanças, Econometria e COSIF).'}
                </div>
              )}
            </div>
          )}

          {/* Exportar / Importar Backup & Nuvem */}
          <div className="backup-row">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onOpenSyncModal}
            >
              <Cloud size={15} />
              {syncStatus === 'synced' && githubLogin
                ? `Nuvem (@${githubLogin})`
                : syncStatus === 'conflict'
                ? 'Resolver Sync Nuvem'
                : 'Sincronizar no GitHub Gist'}
            </button>
            <button type="button" className="btn btn-outline" onClick={onExportJson}>
              <Download size={15} /> Exportar (.json)
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={15} /> Importar Backup
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              style={{ display: 'none' }}
              onChange={handleFileChange}
            />
            {!confirmReset ? (
              <button
                type="button"
                className="btn btn-ghost-danger"
                onClick={() => setConfirmReset(true)}
              >
                <RotateCcw size={15} /> Resetar
              </button>
            ) : (
              <div className="confirm-inline">
                <span>Apagar tudo?</span>
                <button
                  type="button"
                  className="btn btn-danger-sm"
                  onClick={() => {
                    onReset();
                    setConfirmReset(false);
                  }}
                >
                  Confirmar
                </button>
                <button
                  type="button"
                  className="btn btn-outline-sm"
                  onClick={() => setConfirmReset(false)}
                >
                  Cancelar
                </button>
              </div>
            )}
          </div>
          {importFeedback && <div className="toast-inline">{importFeedback}</div>}
        </section>
      </DashboardGroup>
    </div>
  );
};

import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  FileEdit,
  FileSpreadsheet,
  FileText,
  Info,
  Landmark,
  Layers,
  Printer,
  Scale,
  ScrollText,
  Search,
  ShieldAlert,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  EDITAL_2026_DATES,
  EDITAL_2026_EXAM_RULES,
  EDITAL_2026_META,
  EDITAL_2026_SHIFTS_VS_2024,
  EDITAL_2026_VACANCIES,
  OTHER_PROFILES_SUMMARY,
  PERFIL_2_SUBJECT_WEIGHTS,
  PERFIL_2_SYLLABUS,
  Perfil2SubjectWeight,
} from '../data/edital2026';
import { BancaId, Edital2026TitlesEstimate, SubjectId } from '../types';
import { ExamCountdown } from './ExamCountdown';
import { MathText } from './MathText';
import { PrintableDocType } from './PrintSheetsModal';

interface EditalOficialViewProps {
  checks: Record<string, boolean>;
  titlesEstimate: Edital2026TitlesEstimate;
  onToggleCheck: (entryId: string) => void;
  onUpdateTitles: (academic: 0 | 1 | 3 | 5, experienceYears: number) => void;
  onOpenSyllabusTopic: (subjectId?: SubjectId, topicId?: string) => void;
  onOpenQuestions: (questionId: number, banca?: BancaId) => void;
  onOpenDiscursivas: (banca?: BancaId) => void;
  onOpenPrint: (doc: PrintableDocType) => void;
}

type SyllabusFilterMode = 'all' | 'modulo1' | 'modulo2' | 'changed';

function computeDaysUntil(isoTarget: string): number {
  const diffMs = Date.parse(isoTarget) - Date.now();
  return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
}

export const EditalOficialView: React.FC<EditalOficialViewProps> = ({
  checks,
  titlesEstimate,
  onToggleCheck,
  onUpdateTitles,
  onOpenSyllabusTopic,
  onOpenQuestions,
  onOpenDiscursivas,
  onOpenPrint,
}) => {
  const [moduleFilter, setModuleFilter] = useState<SyllabusFilterMode>('all');
  const [subjectFilter, setSubjectFilter] = useState<Perfil2SubjectWeight['key'] | 'all'>('all');
  const [search, setSearch] = useState('');
  const [showOtherProfiles, setShowOtherProfiles] = useState(false);

  const daysToInscStart = computeDaysUntil('2027-01-04T16:00:00-03:00');

  const checkedCount = useMemo(
    () => PERFIL_2_SYLLABUS.filter((e) => Boolean(checks[e.id])).length,
    [checks]
  );
  const completionPct = Math.round((checkedCount / PERFIL_2_SYLLABUS.length) * 100);

  const novoOrAmpliadoCount = useMemo(
    () => PERFIL_2_SYLLABUS.filter((e) => e.status2024 !== 'base_2024').length,
    []
  );

  const filteredSyllabus = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PERFIL_2_SYLLABUS.filter((entry) => {
      if (moduleFilter === 'modulo1' && entry.modulo !== 'I') return false;
      if (moduleFilter === 'modulo2' && entry.modulo !== 'II') return false;
      if (moduleFilter === 'changed' && entry.status2024 === 'base_2024') return false;
      if (subjectFilter !== 'all' && entry.subjectKey !== subjectFilter) return false;
      if (q) {
        const hay = [
          entry.itemCode,
          entry.subjectTitle,
          entry.title,
          entry.officialText,
          entry.note,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [moduleFilter, subjectFilter, search]);

  const groupedSyllabus = useMemo(() => {
    const order = [
      'macroeconomia',
      'estatistica_econometria',
      'microeconomia',
      'financas',
      'portugues',
      'ingles',
      'rlm',
      'legislacao_etica',
    ] as const;

    const groups: {
      meta: Perfil2SubjectWeight;
      items: typeof PERFIL_2_SYLLABUS;
      checkedInGroup: number;
    }[] = [];

    for (const key of order) {
      const items = filteredSyllabus.filter((i) => i.subjectKey === key);
      if (items.length === 0) continue;
      const meta = PERFIL_2_SUBJECT_WEIGHTS.find((w) => w.key === key);
      if (!meta) continue;
      groups.push({
        meta,
        items,
        checkedInGroup: items.filter((i) => Boolean(checks[i.id])).length,
      });
    }
    return groups;
  }, [filteredSyllabus, checks]);

  const titlesTotal =
    titlesEstimate.academic + Math.min(5, Math.max(0, titlesEstimate.experienceYears));

  const jumpToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="view-stack">
      {/* HERO EXECUTIVO DO EDITAL Nº 1/2026 */}
      <section className="card edital-oficial-hero">
        <div className="coach-hero-top">
          <div>
            <span className="eyebrow">
              {EDITAL_2026_META.editalNumber} · {EDITAL_2026_META.douReference}
            </span>
            <h1>Edital Oficial BCB 2026/2027 — Guia Completo do Perfil 2 (Política Econômica)</h1>
            <p className="hero-subtitle">
              Banca <strong>{EDITAL_2026_META.banca}</strong> · {EDITAL_2026_META.escolaridade} ·{' '}
              Remuneração inicial <strong>{EDITAL_2026_META.remuneracaoEdital}</strong>. Conteúdo e
              regras oficiais extraídos na íntegra do DOU de 28/12/2026 com foco na sua área de{' '}
              <strong>Economia (Perfil 2)</strong>.
            </p>
            <div className="edital-portal-row">
              <a
                href={EDITAL_2026_META.editalPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-auth-strip edital-portal-link is-pdf-link"
              >
                <FileText size={14} />
                <span>
                  <strong>Acessar Edital nº 1/2026 Completo (PDF)</strong>
                </span>
                <ExternalLink size={13} />
              </a>
              <a
                href={EDITAL_2026_META.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-auth-strip edital-portal-link"
              >
                <ExternalLink size={14} />
                <span>
                  Portal oficial FGV: <strong>conhecimento.fgv.br/concursos/bcb26</strong>
                </span>
              </a>
              <span className="muted-note">
                Atendimento FGV: {EDITAL_2026_META.email} · {EDITAL_2026_META.phone}
              </span>
            </div>
          </div>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => jumpToSection('e26-conteudo')}
            >
              <ScrollText size={16} /> Conteúdo Perfil 2 ({checkedCount}/{PERFIL_2_SYLLABUS.length})
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onOpenQuestions(1, 'fgv')}
            >
              <Compass size={16} /> Treino FGV (A–E)
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => onOpenDiscursivas('fgv')}
            >
              <FileEdit size={16} /> Discursiva FGV (30 linhas)
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => onOpenPrint('syllabus')}
            >
              <Printer size={16} /> Imprimir Edital / Folha FGV
            </button>
          </div>
        </div>

        <div className="kpi-grid">
          <div className="kpi-card highlight">
            <div className="kpi-label">Data Provável das Provas</div>
            <ExamCountdown variant="kpi" />
          </div>

          <div className="kpi-card">
            <div className="kpi-label">Inscrições &amp; Isenção</div>
            <div className="kpi-value">04/01 a 04/02/2027</div>
            <div className="kpi-meta">
              {daysToInscStart > 0
                ? `Abrem em ${daysToInscStart} dia(s) · Taxa R$ 100 · Isenção 04–06/01`
                : 'Taxa R$ 100,00 (GRU até 05/02) · Foto 3x4 obrigatória'}
            </div>
          </div>

          <div className="kpi-card e26-kpi-warn">
            <div className="kpi-label">Vagas Imediatas · Perfil 2 (AC · BSB)</div>
            <div className="kpi-value">6 vagas imediatas</div>
            <div className="kpi-meta">
              Ampla Concorrência (Política Econômica) · Corte discursiva: 30 AC
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-label">Nota Final Máxima (Perfil 2)</div>
            <div className="kpi-value">140,00 pts</div>
            <div className="kpi-meta">
              90 Obj (30+60) + 40 Disc (2×20) + 10 Títulos ({titlesTotal.toFixed(1)} seus)
            </div>
          </div>
        </div>

        <nav className="dash-group-nav" aria-label="Navegação rápida na aba do edital">
          <button
            type="button"
            className="dash-group-nav-pill dash-group-nav-pill--blue"
            onClick={() => jumpToSection('e26-vagas')}
          >
            <span className="dash-group-nav-dot" aria-hidden="true" />
            <strong>01</strong>
            <span>Vagas &amp; Cronograma</span>
          </button>
          <button
            type="button"
            className="dash-group-nav-pill dash-group-nav-pill--amber"
            onClick={() => jumpToSection('e26-provas')}
          >
            <span className="dash-group-nav-dot" aria-hidden="true" />
            <strong>02</strong>
            <span>Pesos &amp; Mudanças vs. 2024</span>
          </button>
          <button
            type="button"
            className="dash-group-nav-pill dash-group-nav-pill--emerald"
            onClick={() => jumpToSection('e26-conteudo')}
          >
            <span className="dash-group-nav-dot" aria-hidden="true" />
            <strong>03</strong>
            <span>Conteúdo Programático Perfil 2</span>
          </button>
          <button
            type="button"
            className="dash-group-nav-pill dash-group-nav-pill--violet"
            onClick={() => jumpToSection('e26-titulos')}
          >
            <span className="dash-group-nav-dot" aria-hidden="true" />
            <strong>04</strong>
            <span>Títulos, SVP/PROCAP &amp; Outros Perfis</span>
          </button>
        </nav>
      </section>

      {/* BLOCO 1: REALIDADE DAS VAGAS NO PERFIL 2 & CRONOGRAMA */}
      <section id="e26-vagas" className="card">
        <div className="card-header">
          <div>
            <h2>
              <Landmark size={18} /> 01 · Distribuição Oficial de Vagas (Item 3.1) &amp; Funil da
              Discursiva (Item 11.10)
            </h2>
            <span className="subtitle-right">
              Foco cirúrgico no <strong>Perfil 2 — Política Econômica</strong> (Brasília/DF)
            </span>
          </div>
          <span className="badge badge-warn">Ampla Concorrência: 6 vagas imediatas · Corte 30</span>
        </div>

        <div className="e26-profile2-spotlight">
          <div className="e26-spotlight-icon">
            <ShieldAlert size={22} />
          </div>
          <div>
            <strong>Diagnóstico realista da sua área (Perfil 2 — Política Econômica):</strong>{' '}
            Sua suspeita estava certíssima — enquanto em 2024 houve 50 vagas imediatas para Economia
            e Finanças, no Edital nº 1/2026 o Perfil 2 recebeu apenas <strong>10 vagas imediatas</strong>{' '}
            (todas em <strong>Brasília/DF</strong>: <strong>6 AC · 3 PPP · 1 PcD · 0 Indígenas · 0 Quilombolas</strong>)
            e terá apenas <strong>30 provas discursivas corrigidas na AC</strong> (mais inclusão
            complementar de candidatas habilitadas na objetiva caso a participação feminina fique abaixo
            de 50% na lista ordinária, conforme Item 11.10.1 e NT SEI nº 39135/2026/MGI). Como a
            escolha de perfil+praça vincula exclusivamente (Item 3.8.4), entrar no Top 30 da objetiva
            e dominar Macro (20) + Econometria (20) decide sua aprovação!
          </div>
        </div>

        <div className="auth-table-wrap">
          <table className="auth-quota-table" aria-label="Quadro oficial de vagas e correções de discursiva por perfil">
            <thead>
              <tr>
                <th>Perfil</th>
                <th>Praça</th>
                <th>AC</th>
                <th>PcD</th>
                <th>PPP</th>
                <th>Indíg.</th>
                <th>Quilomb.</th>
                <th>Total Vagas</th>
                <th>Discursivas Corrigidas / Mod.</th>
              </tr>
            </thead>
            <tbody>
              {EDITAL_2026_VACANCIES.map((row) => (
                <tr
                  key={`${row.perfilCode}-${row.praca}`}
                  className={row.isUserTarget ? 'is-target-role e26-user-target-row' : undefined}
                >
                  <td>
                    <strong>{row.perfilName}</strong>
                    {row.isUserTarget && (
                      <span className="auth-role-tag e26-target-tag">SUA ÁREA · FOCO</span>
                    )}
                  </td>
                  <td>{row.praca}</td>
                  <td>{row.ac}</td>
                  <td>{row.pcd}</td>
                  <td>{row.ppp}</td>
                  <td>{row.indigenas}</td>
                  <td>{row.quilombolas}</td>
                  <td>
                    <strong>{row.total}</strong>
                  </td>
                  <td>
                    <strong>{row.discursivaCorrectedPerModalidade}</strong> / mod.
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={2}>
                  <strong>TOTAL AUDITOR DO BCB (Edital nº 1/2026)</strong>
                </td>
                <td>62</td>
                <td>8</td>
                <td>25</td>
                <td>3</td>
                <td>2</td>
                <td>
                  <strong>100</strong>
                </td>
                <td>+ Equalização ≥ 50% feminino</td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="e26-timeline-section">
          <h3>
            <Calendar size={16} /> Cronograma Oficial &amp; Regras de Inscrição
          </h3>
          <div className="e26-timeline-grid">
            {EDITAL_2026_DATES.map((d) => (
              <div key={d.id} className={`e26-date-card ${d.highlight ? 'is-highlight' : ''}`}>
                <div className="e26-date-label">{d.label}</div>
                <div className="e26-date-value">{d.dateText}</div>
                {d.id === 'prova' && <ExamCountdown variant="pill" />}
                <p>{d.detail}</p>
              </div>
            ))}
          </div>
          <div className="coach-callout e26-tecnico-callout">
            <Info size={16} />
            <span>
              <strong>Nota sobre Técnico do BCB (Edital nº 2/2026):</strong> {EDITAL_2026_META.tecnicoNote}
            </span>
          </div>
        </div>
      </section>

      {/* BLOCO 2: ESTRUTURA DAS PROVAS & O QUE MUDOU VS 2024 */}
      <section id="e26-provas" className="card">
        <div className="card-header">
          <div>
            <h2>
              <Target size={18} /> 02 · Estrutura das Provas no Perfil 2 (140 pts) &amp; Comparativo 2024 → 2026/27
            </h2>
            <span className="subtitle-right">
              90 questões A–E sem penalidade negativa + 2 discursivas de 30 linhas + Títulos
            </span>
          </div>
        </div>

        {/* Trava eliminatória e formato */}
        <div className="e26-rules-grid">
          <div className="e26-rule-box">
            <div className="e26-rule-title">
              <span>Prova Objetiva (Manhã · 5h)</span>
              <strong>90 pts</strong>
            </div>
            <ul>
              <li>
                <strong>90 questões</strong> (5 alternativas A–E, 1 ponto cada,{' '}
                <strong>sem desconto negativo</strong> por erro).
              </li>
              <li>
                <strong>Mínimo obrigatório cumulativo (Item 10.11):</strong> acertar{' '}
                <strong>≥ 15/30</strong> em Conhecimentos Gerais <strong>E ≥ 30/60</strong> em
                Conhecimentos Específicos.
              </li>
              <li>Caneta azul ou preta transparente; nota zero se rasura, dupla marcação ou branco.</li>
            </ul>
          </div>

          <div className="e26-rule-box">
            <div className="e26-rule-title">
              <span>Prova Discursiva (Tarde · 4h)</span>
              <strong>40 pts</strong>
            </div>
            <ul>
              <li>
                <strong>2 questões discursivas técnicas</strong> (até <strong>30 linhas cada</strong>,
                valendo <strong>20 pts cada = 40 pts</strong>), apenas sobre{' '}
                <strong>Conhecimentos Específicos do Perfil 2</strong>.
              </li>
              <li>
                <strong>Eliminação por questão (Item 11.9):</strong> reprova quem obtiver{' '}
                <strong>menos de 10,00 pontos EM CADA questão</strong> (não compensa 18 em uma + 9 na
                outra!).
              </li>
              <li>
                Correção limitada ao <strong>Top 30 por modalidade</strong> em Brasília (+ equalização
                de gênero).
              </li>
            </ul>
          </div>
        </div>

        {/* Pesos exatos do Perfil 2 */}
        <div className="e26-weights-wrap">
          <h3>Pesos Oficiais por Disciplina — Perfil 2 (Política Econômica · Item 10.2)</h3>
          <div className="e26-weights-grid">
            {PERFIL_2_SUBJECT_WEIGHTS.map((w) => (
              <div key={w.key} className="e26-weight-card">
                <div className="e26-weight-top">
                  <div className="e26-weight-title">
                    <span className="subj-dot" style={{ backgroundColor: w.accentColor }} />
                    <div>
                      <strong>{w.name}</strong>
                      <span>{w.modulo}</span>
                    </div>
                  </div>
                  <div className="e26-weight-score">
                    <strong>{w.points2026} pts</strong>
                    <span>{w.sharePercent.toFixed(1)}% da Obj.</span>
                  </div>
                </div>
                <div className="e26-bar-track" aria-hidden="true">
                  <div
                    className="e26-bar-fill"
                    style={{
                      width: `${Math.min(100, (w.points2026 / 20) * 100)}%`,
                      backgroundColor: w.accentColor,
                    }}
                  />
                </div>
                <div className="e26-weight-meta">
                  <span
                    className={`e26-change-pill ${
                      w.changeLabel === 'Novo em 2026/27' || w.changeLabel === 'Dobrou de peso'
                        ? 'is-hot'
                        : w.changeLabel === 'Maior peso'
                        ? 'is-top'
                        : ''
                    }`}
                  >
                    {w.changeLabel}
                  </span>
                  {w.points2024 !== undefined && (
                    <span className="muted-note">
                      (2024: {w.points2024 > 0 ? `${w.points2024} itens C/E` : 'Não existia'})
                    </span>
                  )}
                </div>
                <p className="e26-weight-desc">
                  <MathText text={w.changeSummary} />
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Radar de mudanças 2024 -> 2026/27 */}
        <div className="e26-shifts-wrap">
          <h3>
            <TrendingUp size={16} /> O Que Mais Mudou entre o Edital 2024 e o Edital nº 1/2026 (Perfil 2)
          </h3>
          <div className="e26-shifts-grid">
            {EDITAL_2026_SHIFTS_VS_2024.map((s, idx) => (
              <div key={idx} className={`e26-shift-card tone-${s.tone}`}>
                <strong>{s.title}</strong>
                <p>
                  <MathText text={s.text} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCO 3: CONTEÚDO PROGRAMÁTICO COMPLETO DO PERFIL 2 */}
      <section id="e26-conteudo" className="card">
        <div className="card-header">
          <div>
            <h2>
              <ScrollText size={18} /> 03 · Conteúdo Programático Oficial — Auditor Perfil 2
              (Política Econômica)
            </h2>
            <span className="subtitle-right">
              Anexo I completo do Edital nº 1/2026 · Marque o que já estudou ({checkedCount}/
              {PERFIL_2_SYLLABUS.length} · {completionPct}%)
            </span>
          </div>
          <div className="e26-head-print-wrap">
            <button
              type="button"
              className="btn btn-sm btn-outline"
              onClick={() => onOpenPrint('syllabus')}
            >
              <Printer size={14} /> Imprimir Básico + Específico (A4)
            </button>
            <span className="badge badge-emerald">
              {novoOrAmpliadoCount} blocos novos ou ampliados vs. 2024
            </span>
          </div>
        </div>

        <div className="e26-progress-track" aria-label={`Progresso no edital Perfil 2: ${completionPct}%`}>
          <div className="e26-progress-fill" style={{ width: `${completionPct}%` }} />
        </div>

        <div className="e26-mod-pills">
          <button
            type="button"
            className={`status-btn ${moduleFilter === 'all' ? 'active' : ''}`}
            onClick={() => setModuleFilter('all')}
          >
            Todo o Perfil 2 ({PERFIL_2_SYLLABUS.length} blocos · 90 pts)
          </button>
          <button
            type="button"
            className={`status-btn ${moduleFilter === 'modulo1' ? 'active' : ''}`}
            onClick={() => setModuleFilter('modulo1')}
          >
            Módulo I — Gerais (30 pts)
          </button>
          <button
            type="button"
            className={`status-btn ${moduleFilter === 'modulo2' ? 'active' : ''}`}
            onClick={() => setModuleFilter('modulo2')}
          >
            Módulo II — Política Econômica (60 pts)
          </button>
          <button
            type="button"
            className={`status-btn ${moduleFilter === 'changed' ? 'active' : ''}`}
            onClick={() => setModuleFilter('changed')}
          >
            <Sparkles size={13} /> Só Novidades / Ampliados vs. 2024 ({novoOrAmpliadoCount})
          </button>
        </div>

        <div className="filter-bar">
          <div className="search-input-wrap">
            <Search size={15} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar no Perfil 2 (Ramsey, Drex...)"
            />
          </div>

          <select
            value={subjectFilter}
            onChange={(e) =>
              setSubjectFilter(e.target.value as Perfil2SubjectWeight['key'] | 'all')
            }
            aria-label="Filtrar disciplina do Perfil 2"
          >
            <option value="all">Todas as 8 disciplinas (Perfil 2)</option>
            {PERFIL_2_SUBJECT_WEIGHTS.map((w) => (
              <option key={w.key} value={w.key}>
                {w.name} ({w.points2026} pts)
              </option>
            ))}
          </select>
        </div>

        {groupedSyllabus.length === 0 ? (
          <div className="empty-state">Nenhum tópico do Perfil 2 encontrado para esses filtros.</div>
        ) : (
          <div className="e26-syllabus-groups">
            {groupedSyllabus.map(({ meta, items, checkedInGroup }) => (
              <div key={meta.key} className="e26-subject-block">
                <div className="e26-subject-block-head">
                  <div className="subj-cell">
                    <span className="subj-dot" style={{ backgroundColor: meta.accentColor }} />
                    <div>
                      <h3>
                        {meta.name}{' '}
                        <span className="e26-pts-badge">{meta.points2026} pontos</span>
                      </h3>
                      <div className="subj-meta">
                        {meta.modulo} · {checkedInGroup}/{items.length} bloco(s) estudado(s)
                      </div>
                    </div>
                  </div>
                  <span
                    className={`e26-change-pill ${
                      meta.changeLabel === 'Novo em 2026/27' || meta.changeLabel === 'Dobrou de peso'
                        ? 'is-hot'
                        : meta.changeLabel === 'Maior peso'
                        ? 'is-top'
                        : ''
                    }`}
                  >
                    {meta.changeLabel}
                  </span>
                </div>

                <div className="e26-entries-list">
                  {items.map((entry) => {
                    const isChecked = Boolean(checks[entry.id]);
                    return (
                      <article
                        key={entry.id}
                        className={`e26-entry-card ${isChecked ? 'is-checked' : ''} status-${entry.status2024}`}
                      >
                        <div className="e26-entry-top">
                          <div className="e26-entry-title-wrap">
                            <button
                              type="button"
                              className={`edital-check-btn ${isChecked ? 'checked' : ''}`}
                              onClick={() => onToggleCheck(entry.id)}
                              aria-label={`Marcar tópico ${entry.itemCode} como estudado`}
                              title={isChecked ? 'Desmarcar' : 'Marcar como estudado'}
                            >
                              {isChecked ? (
                                <CheckCircle2 size={18} />
                              ) : (
                                <span className="check-empty" />
                              )}
                            </button>
                            <span className="edital-code-tag">{entry.itemCode}</span>
                            <strong>{entry.title}</strong>
                          </div>

                          <div className="e26-entry-badges">
                            {entry.status2024 === 'novo_2026' && (
                              <span className="e26-status-pill is-new">Novo no Edital 26/27</span>
                            )}
                            {entry.status2024 === 'ampliado' && (
                              <span className="e26-status-pill is-expanded">
                                Ampliado / Peso Alto
                              </span>
                            )}
                            {entry.status2024 === 'base_2024' && (
                              <span className="e26-status-pill">Base 2024</span>
                            )}
                          </div>
                        </div>

                        <div className="e26-official-text">
                          <strong>Texto oficial do Edital (Anexo I):</strong>{' '}
                          <MathText text={entry.officialText} />
                        </div>

                        <div className="e26-entry-footer">
                          <p className="e26-entry-note">
                            <strong>Foco FGV / Perfil 2:</strong> <MathText text={entry.note} />
                          </p>
                          {entry.linkedTopicId && entry.linkedSubjectId && (
                            <button
                              type="button"
                              className="btn btn-sm btn-outline"
                              onClick={() =>
                                onOpenSyllabusTopic(entry.linkedSubjectId, entry.linkedTopicId)
                              }
                            >
                              <BookOpen size={14} /> Abrir Aula + Radar FGV
                            </button>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* BLOCO 4: TÍTULOS, SVP, PROCAP, DESEMPATE & OUTROS PERFIS */}
      <section id="e26-titulos" className="card">
        <div className="card-header">
          <div>
            <h2>
              <Award size={18} /> 04 · Avaliação de Títulos (10 pts), Demais Fases &amp; Outros Perfis
            </h2>
            <span className="subtitle-right">
              Simule sua pontuação de Títulos e confira regras de SVP, PROCAP e desempate
            </span>
          </div>
        </div>

        <div className="two-col-grid">
          {/* Simulador interativo de títulos */}
          <div className="e26-subpanel">
            <h3>
              <FileSpreadsheet size={16} /> Calculadora de Títulos (Item 13 · Máx. 10,0 pts)
            </h3>
            <p className="muted-note">{EDITAL_2026_EXAM_RULES.titulos.academicNote}</p>

            <div className="e26-titles-controls">
              <div>
                <div className="subhead">Titulação Acadêmica (apenas a maior · máx. 5,0)</div>
                <div className="e26-title-pills">
                  {[
                    { val: 0 as const, label: 'Sem pós (0)' },
                    { val: 1 as const, label: 'Lato Sensu 360h (+1,0)' },
                    { val: 3 as const, label: 'Mestrado (+3,0)' },
                    { val: 5 as const, label: 'Doutorado (+5,0)' },
                  ].map((opt) => (
                    <button
                      key={opt.val}
                      type="button"
                      className={`status-btn ${
                        titlesEstimate.academic === opt.val ? 'active' : ''
                      }`}
                      onClick={() => onUpdateTitles(opt.val, titlesEstimate.experienceYears)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <label className="field">
                <span>
                  Anos completos de experiência na área pós-graduação:{' '}
                  <strong>{titlesEstimate.experienceYears}</strong> ano(s) (+
                  {titlesEstimate.experienceYears.toFixed(1)} pts · máx. 5,0)
                </span>
                <input
                  type="range"
                  min={0}
                  max={5}
                  step={1}
                  value={titlesEstimate.experienceYears}
                  onChange={(e) =>
                    onUpdateTitles(titlesEstimate.academic, Number(e.target.value))
                  }
                />
              </label>

              <div className="e26-titles-result">
                <span>Sua pontuação estimada em Títulos:</span>
                <strong>{titlesTotal.toFixed(1)} / 10,0 pts</strong>
              </div>
            </div>
          </div>

          {/* Desempate, SVP, PROCAP e Dia de Prova */}
          <div className="e26-subpanel">
            <h3>
              <Scale size={16} /> Desempate (Item 16.1), SVP, PROCAP &amp; Dia D
            </h3>
            <div className="e26-rules-mini">
              <strong>Critérios de desempate:</strong>
              <ol>
                {EDITAL_2026_EXAM_RULES.desempate.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ol>
            </div>
            <div className="e26-rules-mini">
              <strong>Etapas IV e V (após Discursiva &amp; Títulos):</strong>
              <ul>
                {EDITAL_2026_EXAM_RULES.outrasEtapas.map((e, i) => (
                  <li key={i}>{e}</li>
                ))}
              </ul>
            </div>
            <div className="e26-rules-mini">
              <strong>
                <Clock size={14} /> Checklist do dia 11/04/2027 (Item 12):
              </strong>
              <ul>
                {EDITAL_2026_EXAM_RULES.diaDeProvaAlertas.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Toggle para consulta aos demais perfis */}
        <div className="e26-other-profiles-box">
          <div className="pattern-head">
            <div>
              <strong>
                <Layers size={15} /> Comparar brevemente com os outros Perfis do Edital nº 1/2026?
              </strong>
              <span className="muted-note">
                {' '}
                (Útil apenas para visualizar o edital como um todo — ex.: Perfil 1 Supervisão com 37
                vagas reteve COSIF)
              </span>
            </div>
            <button
              type="button"
              className="btn btn-sm btn-outline"
              onClick={() => setShowOtherProfiles((v) => !v)}
            >
              {showOtherProfiles ? 'Ocultar Outros Perfis' : 'Ver Resumo dos Perfis 1, 3 e 4'}
            </button>
          </div>

          {showOtherProfiles && (
            <div className="e26-other-grid">
              {OTHER_PROFILES_SUMMARY.map((p) => (
                <article key={p.code} className="e26-other-card">
                  <strong>{p.code}</strong>
                  <div className="e26-other-cut">Corte discursiva: {p.cutoffDiscursiva}</div>
                  <p>
                    <strong>Disciplinas:</strong> {p.subjects}
                  </p>
                  <p className="muted-note">
                    <AlertTriangle size={12} /> {p.whyDifferent}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

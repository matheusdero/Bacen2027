import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckSquare,
  Clock,
  Compass,
  FileEdit,
  GraduationCap,
  Layers,
  Search,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { FGV_DISCURSIVE_TASKS } from '../data/discursivasFgv';
import { FGV_QUESTIONS } from '../data/questionsFgv';
import {
  SYLLABUS_2026_SUBJECTS,
  SYLLABUS_2026_TOPICS,
  Syllabus2026SubjectId,
  Syllabus2026Topic,
} from '../data/syllabus2026';
import { BancaId, PrereqLevel, TopicStatus } from '../types';
import { FormulaBlock, MathText, safeTruncateMath } from './MathText';

interface SyllabusViewProps {
  selectedSubjectId: Syllabus2026SubjectId | 'all';
  selectedTopicId: string | null;
  topicStatuses: Record<string, TopicStatus>;
  onSelectSubject: (subjectId: Syllabus2026SubjectId | 'all') => void;
  onSelectTopic: (topicId: string) => void;
  onSetTopicStatus: (topicId: string, status: TopicStatus) => void;
  onOpenQuestion: (questionId: number, banca?: BancaId) => void;
  onOpenDiscursiva: (taskId?: string) => void;
}

type ModuleFilter = 'all' | 'I' | 'II' | 'Discursiva';

const STATUS_OPTIONS: { value: TopicStatus; label: string }[] = [
  { value: 'nao_iniciado', label: 'Não iniciado' },
  { value: 'em_estudo', label: 'Em estudo' },
  { value: 'revisar', label: 'Revisar' },
  { value: 'dominado', label: 'Dominado' },
];

/**
 * Edital Verticalizado e Aulas-Guia 100% alinhados ao Edital nº 1/2026 (Banca FGV)
 * para o cargo de Auditor do Banco Central — Perfil 2 (Política Econômica).
 */
export const SyllabusView: React.FC<SyllabusViewProps> = ({
  selectedSubjectId,
  selectedTopicId,
  topicStatuses,
  onSelectSubject,
  onSelectTopic,
  onSetTopicStatus,
  onOpenQuestion,
  onOpenDiscursiva,
}) => {
  const [moduleFilter, setModuleFilter] = useState<ModuleFilter>('all');
  const [levelFilter, setLevelFilter] = useState<PrereqLevel | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<TopicStatus | 'all'>('all');
  const [onlyNewOrExpanded, setOnlyNewOrExpanded] = useState(false);
  const [search, setSearch] = useState('');

  const visibleSubjects = useMemo(() => {
    if (moduleFilter === 'all') return SYLLABUS_2026_SUBJECTS;
    const targetModKey =
      moduleFilter === 'I'
        ? 'modulo1'
        : moduleFilter === 'II'
          ? 'modulo2'
          : 'discursiva';
    return SYLLABUS_2026_SUBJECTS.filter((s) => s.moduloKey === targetModKey);
  }, [moduleFilter]);

  const filteredTopics = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SYLLABUS_2026_TOPICS.filter((topic) => {
      if (moduleFilter !== 'all' && topic.modulo !== moduleFilter) return false;
      if (selectedSubjectId !== 'all' && topic.subjectId !== selectedSubjectId) return false;
      if (levelFilter !== 'all' && topic.level !== levelFilter) return false;
      if (onlyNewOrExpanded && topic.status2024 === 'base_2024') return false;

      const st = topicStatuses[topic.id] ?? 'nao_iniciado';
      if (statusFilter !== 'all' && st !== statusFilter) return false;

      if (q) {
        const haystack = [
          topic.code,
          topic.title,
          topic.editalDescription,
          topic.summary,
          topic.fgvProfile,
          ...topic.coreConcepts,
          ...topic.prerequisites,
          ...topic.fgvTraps,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [
    moduleFilter,
    selectedSubjectId,
    levelFilter,
    statusFilter,
    onlyNewOrExpanded,
    search,
    topicStatuses,
  ]);

  const activeTopic: Syllabus2026Topic | undefined = useMemo(() => {
    if (selectedTopicId) {
      const inFilter = filteredTopics.find((t) => t.id === selectedTopicId);
      if (inFilter) return inFilter;
      if (filteredTopics.length === 0) {
        return SYLLABUS_2026_TOPICS.find((t) => t.id === selectedTopicId);
      }
    }
    return filteredTopics[0];
  }, [selectedTopicId, filteredTopics]);

  useEffect(() => {
    if (!selectedTopicId && filteredTopics[0]) {
      onSelectTopic(filteredTopics[0].id);
    } else if (
      selectedTopicId &&
      filteredTopics.length > 0 &&
      !filteredTopics.some((t) => t.id === selectedTopicId)
    ) {
      onSelectTopic(filteredTopics[0].id);
    }
  }, [selectedTopicId, filteredTopics, onSelectTopic]);

  const activeSubject = useMemo(
    () => SYLLABUS_2026_SUBJECTS.find((s) => s.id === activeTopic?.subjectId),
    [activeTopic]
  );

  const relatedFgvQuestions = useMemo(() => {
    if (!activeTopic) return [];
    const ids = new Set(activeTopic.relatedFgvQuestionIds);
    return FGV_QUESTIONS.filter((q) => ids.has(q.id));
  }, [activeTopic]);

  const relatedDiscursives = useMemo(() => {
    if (!activeTopic) return [];
    const ids = new Set(activeTopic.relatedFgvDiscursiveIds);
    return FGV_DISCURSIVE_TASKS.filter((d) => ids.has(d.id));
  }, [activeTopic]);

  const totalHoursRemaining = useMemo(() => {
    return SYLLABUS_2026_TOPICS.reduce((acc, t) => {
      const st = topicStatuses[t.id] ?? 'nao_iniciado';
      if (st === 'dominado') return acc;
      return acc + (st === 'revisar' ? t.estimatedHours * 0.35 : t.estimatedHours);
    }, 0);
  }, [topicStatuses]);

  const dominatedTotal = useMemo(
    () =>
      SYLLABUS_2026_TOPICS.filter((t) => topicStatuses[t.id] === 'dominado').length,
    [topicStatuses]
  );

  const handleSelectModule = (mod: ModuleFilter) => {
    setModuleFilter(mod);
    if (selectedSubjectId !== 'all') {
      const subj = SYLLABUS_2026_SUBJECTS.find((s) => s.id === selectedSubjectId);
      const matchesMod =
        mod === 'all' ||
        (mod === 'I' && subj?.moduloKey === 'modulo1') ||
        (mod === 'II' && subj?.moduloKey === 'modulo2') ||
        (mod === 'Discursiva' && subj?.moduloKey === 'discursiva');
      if (!matchesMod) onSelectSubject('all');
    }
  };

  return (
    <div className="view-stack">
      {/* Cabeçalho e Filtros 100% Edital 2026/27 + FGV */}
      <section className="card">
        <div className="card-header">
          <div>
            <span className="eyebrow">
              Edital nº 1/2026 (DOU 28/12/2026) · Banca FGV · Foco Real 2027
            </span>
            <h2>
              Todo o Conteúdo Programático — Auditor Perfil 2 (Política Econômica)
            </h2>
            <span className="subtitle-right">
              Aulas-síntese, fórmulas KaTeX, estilo FGV e questões objetivas/discursivas reais de
              2026/27 (Módulo I · 30 pts, Módulo II · 60 pts e Discursivas · 40 pts).
            </span>
          </div>
          <div className="pill-summary">
            <Clock size={15} />
            <span>
              {dominatedTotal}/{SYLLABUS_2026_TOPICS.length} aulas · ~
              {Math.round(totalHoursRemaining)}h pendentes
            </span>
          </div>
        </div>

        {/* Seleção por Módulo da Prova Real */}
        <div className="e26-mod-pills">
          <button
            type="button"
            className={`status-btn ${moduleFilter === 'all' ? 'active' : ''}`}
            onClick={() => handleSelectModule('all')}
          >
            Todo o Perfil 2 ({SYLLABUS_2026_TOPICS.length} aulas)
          </button>
          <button
            type="button"
            className={`status-btn ${moduleFilter === 'I' ? 'active' : ''}`}
            onClick={() => handleSelectModule('I')}
          >
            Módulo I — Básicos (30 pts · mín. 15)
          </button>
          <button
            type="button"
            className={`status-btn ${moduleFilter === 'II' ? 'active' : ''}`}
            onClick={() => handleSelectModule('II')}
          >
            Módulo II — Específicos (60 pts · mín. 30)
          </button>
          <button
            type="button"
            className={`status-btn ${moduleFilter === 'Discursiva' ? 'active' : ''}`}
            onClick={() => handleSelectModule('Discursiva')}
          >
            Discursiva FGV (40 pts · 30L)
          </button>
        </div>

        {/* Pílulas de Disciplinas do Edital nº 1/2026 */}
        <div className="subject-chips">
          <button
            type="button"
            className={`subj-chip ${selectedSubjectId === 'all' ? 'active' : ''}`}
            onClick={() => onSelectSubject('all')}
          >
            Todas ({moduleFilter === 'all' ? SYLLABUS_2026_TOPICS.length : filteredTopics.length})
          </button>
          {visibleSubjects.map((subj) => {
            const count = SYLLABUS_2026_TOPICS.filter((t) => t.subjectId === subj.id).length;
            const done = SYLLABUS_2026_TOPICS.filter(
              (t) => t.subjectId === subj.id && topicStatuses[t.id] === 'dominado'
            ).length;
            return (
              <button
                key={subj.id}
                type="button"
                className={`subj-chip ${selectedSubjectId === subj.id ? 'active' : ''}`}
                onClick={() => {
                  onSelectSubject(subj.id);
                  const first = SYLLABUS_2026_TOPICS.find((t) => t.subjectId === subj.id);
                  if (first) onSelectTopic(first.id);
                }}
              >
                <span className="subj-dot" style={{ backgroundColor: subj.accentColor }} />
                <span>
                  {subj.shortName} ({done}/{count})
                </span>
                <small className="subj-chip-pts">{subj.pointsLabel}</small>
              </button>
            );
          })}
        </div>

        <div className="filter-bar">
          <div className="search-input-wrap">
            <Search size={15} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar no Perfil 2 FGV (Ramsey, Drex, Taylor, Hausman...)"
            />
          </div>

          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value as PrereqLevel | 'all')}
            aria-label="Filtrar por nível prévio"
          >
            <option value="all">Todos os níveis</option>
            <option value="Basico">Nível Básico</option>
            <option value="Intermediario">Nível Intermediário</option>
            <option value="Avancado">Nível Avançado</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as TopicStatus | 'all')}
            aria-label="Filtrar por status de estudo"
          >
            <option value="all">Todos os status</option>
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <label className="toggle-pill">
            <input
              type="checkbox"
              checked={onlyNewOrExpanded}
              onChange={(e) => setOnlyNewOrExpanded(e.target.checked)}
            />
            <span>Novidades 26/27 &amp; Peso Alto</span>
          </label>
        </div>
      </section>

      {/* Master-Detail: Lista de Tópicos + Aula Completa FGV */}
      <div className="syllabus-layout">
        <aside className="card topic-sidebar">
          <div className="sidebar-count">
            {filteredTopics.length} tópico(s) do Perfil 2 listado(s)
          </div>
          <div className="topic-list">
            {filteredTopics.length === 0 ? (
              <div className="empty-state">
                Nenhum tópico do Perfil 2 encontrado com esses filtros.
              </div>
            ) : (
              filteredTopics.map((topic) => {
                const subj = SYLLABUS_2026_SUBJECTS.find((s) => s.id === topic.subjectId);
                const status = topicStatuses[topic.id] ?? 'nao_iniciado';
                const isActive = activeTopic?.id === topic.id;
                const totalLinked =
                  topic.relatedFgvQuestionIds.length + topic.relatedFgvDiscursiveIds.length;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    className={`topic-list-item ${isActive ? 'active' : ''}`}
                    onClick={() => onSelectTopic(topic.id)}
                  >
                    <div className="tli-header">
                      <span
                        className="tli-code"
                        style={
                          {
                            '--subj-accent': subj?.accentColor ?? '#2563eb',
                          } as React.CSSProperties
                        }
                      >
                        {topic.code}
                      </span>
                      <span className={`status-dot status-${status}`} title={status} />
                    </div>
                    <div className="tli-title">{topic.title}</div>
                    <div className="tli-meta">
                      <span>{topic.level}</span>
                      <span>· ~{topic.estimatedHours}h</span>
                      {totalLinked > 0 && <span>· {totalLinked} q. FGV</span>}
                      {topic.status2024 === 'novo_2026' && (
                        <span className="tli-new-badge">· Novo 26/27</span>
                      )}
                      {topic.status2024 === 'ampliado' && (
                        <span className="tli-fgv-badge">· Foco Alto</span>
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </aside>

        <section className="card topic-detail">
          {!activeTopic ? (
            <div className="empty-state">Selecione um tópico ao lado para estudar.</div>
          ) : (
            <div className="topic-lesson">
              <div className="lesson-top-bar">
                <div className="lesson-badges">
                  <span
                    className="badge badge-subj"
                    style={
                      {
                        '--subj-accent': activeSubject?.accentColor ?? '#2563eb',
                      } as React.CSSProperties
                    }
                  >
                    {activeSubject?.name} ({activeSubject?.pointsLabel})
                  </span>
                  <span className={`level-badge level-${activeTopic.level}`}>
                    <GraduationCap size={13} /> Nível exigido: {activeTopic.level}
                  </span>
                  <span className="badge">
                    <Clock size={13} /> Estudo estimado: {activeTopic.estimatedHours}h
                  </span>
                  {activeTopic.status2024 === 'novo_2026' && (
                    <span className="e26-status-pill is-new">Novo no Edital 26/27</span>
                  )}
                  {activeTopic.status2024 === 'ampliado' && (
                    <span className="e26-status-pill is-expanded">Ampliado / Peso Alto</span>
                  )}
                </div>

                <div className="status-selector">
                  {STATUS_OPTIONS.map((opt) => {
                    const current = topicStatuses[activeTopic.id] ?? 'nao_iniciado';
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        className={`status-btn ${
                          current === opt.value ? `active status-${opt.value}` : ''
                        }`}
                        onClick={() => onSetTopicStatus(activeTopic.id, opt.value)}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <h2 className="lesson-title">
                {activeTopic.code} — {activeTopic.title}
              </h2>

              <div className="edital-box">
                <strong>Texto oficial do Edital nº 1/2026 (Anexo I — Perfil 2):</strong>{' '}
                <span>{activeTopic.editalDescription}</span>
              </div>

              {/* Pré-requisitos */}
              <div className="lesson-section prereq-box">
                <h3>
                  <Layers size={16} /> Base &amp; Pré-requisitos Recomendados
                </h3>
                <p className="prereq-note">
                  Antes de avançar neste tópico, garanta domínio desta base para evitar travar nas
                  questões A–E e nos estudos de caso discursivos da FGV:
                </p>
                <ul>
                  {activeTopic.prerequisites.map((pre, i) => (
                    <li key={i}>
                      <MathText text={pre} />
                    </li>
                  ))}
                </ul>
              </div>

              {/* Síntese Estratégica FGV */}
              <div className="lesson-section">
                <h3>
                  <BookOpen size={16} /> Síntese Estratégica: Como Este Assunto Cai na Prova (FGV)
                </h3>
                <p className="lesson-summary">
                  <MathText text={activeTopic.summary} />
                </p>
              </div>

              {/* Conceitos Fundamentais */}
              <div className="lesson-section">
                <h3>
                  <Sparkles size={16} /> Conceitos Fundamentais que Você Precisa Dominar
                </h3>
                <ul className="concept-list">
                  {activeTopic.coreConcepts.map((c, idx) => (
                    <li key={idx}>
                      <MathText text={c} />
                    </li>
                  ))}
                </ul>
              </div>

              {/* Fórmulas Essenciais */}
              {activeTopic.keyFormulas.length > 0 && (
                <div className="lesson-section">
                  <h3>Fórmulas &amp; Equações-Chave</h3>
                  <div className="formulas-grid">
                    {activeTopic.keyFormulas.map((f, idx) => (
                      <FormulaBlock
                        key={idx}
                        label={f.label}
                        latex={f.latex}
                        note={f.note}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Padrão & Armadilhas Exclusivas da Banca FGV */}
              <div className="lesson-section fgv-lesson-box">
                <div className="fgv-lesson-head">
                  <h3>
                    <ShieldAlert size={16} /> Padrão de Cobrança &amp; Armadilhas da Banca FGV
                  </h3>
                  <span className="fgv-shift-tag is-high">Padrão FGV · A–E / 30L</span>
                </div>
                <p className="fgv-lesson-summary">
                  <MathText text={activeTopic.fgvProfile} />
                </p>
                <ul>
                  {activeTopic.fgvTraps.map((trap, i) => (
                    <li key={i}>
                      <MathText text={trap} />
                    </li>
                  ))}
                </ul>
              </div>

              {/* Checklist de Prontidão */}
              <div className="lesson-section checklist-box">
                <h3>
                  <CheckSquare size={16} /> Checklist de Prontidão FGV (Só marque &quot;Dominado&quot;
                  quando cumprir)
                </h3>
                <ul>
                  {activeTopic.studyChecklist.map((item, i) => (
                    <li key={i}>
                      <MathText text={item} />
                    </li>
                  ))}
                </ul>
              </div>

              {/* Treino FGV Vinculado: Questões Objetivas A–E + Discursivas 30 Linhas */}
              <div className="lesson-section">
                <h3>
                  <Compass size={16} /> Treino Prático Padrão FGV Ligado a Este Tópico
                </h3>

                {relatedFgvQuestions.length === 0 && relatedDiscursives.length === 0 ? (
                  <div className="syllabus-empty-practice">
                    <p className="muted-note">
                      Este item do Perfil 2 é focado em domínio conceitual/normativo de leitura e
                      resolução em bateria FGV. Use os cadernos abaixo para treinar no padrão da
                      banca:
                    </p>
                    <div className="syllabus-practice-ctas">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline"
                        onClick={() => onOpenQuestion(1, 'fgv')}
                      >
                        <Compass size={14} /> Abrir Simulado FGV (A–E)
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline"
                        onClick={() => onOpenDiscursiva()}
                      >
                        <FileEdit size={14} /> Abrir Discursivas FGV (30 linhas)
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="related-questions-grid">
                    {relatedFgvQuestions.map((fq) => (
                      <button
                        key={`obj-${fq.id}`}
                        type="button"
                        className="related-q-card related-q-fgv"
                        onClick={() => onOpenQuestion(fq.id, 'fgv')}
                      >
                        <div className="rq-top">
                          <strong>Objetiva FGV #{fq.id}</strong>
                          <span className="fgv-shift-tag">Múltipla Escolha A–E</span>
                        </div>
                        <p className="rq-preview">
                          <MathText text={safeTruncateMath(fq.command, 130)} />
                        </p>
                        <span className="rq-cta">Praticar questão estilo FGV →</span>
                      </button>
                    ))}

                    {relatedDiscursives.map((dq) => (
                      <button
                        key={`disc-${dq.id}`}
                        type="button"
                        className="related-q-card syllabus-disc-card"
                        onClick={() => onOpenDiscursiva(dq.id)}
                      >
                        <div className="rq-top">
                          <strong>Discursiva {dq.code}</strong>
                          <span className="e26-status-pill is-new">20 pts · 30 linhas</span>
                        </div>
                        <p className="rq-preview">{dq.title}</p>
                        <span className="rq-cta">Redigir caso FGV (sem spoiler) →</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

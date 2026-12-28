# Arquitetura Técnica — Plataforma Bacen 2027

## 1. Estrutura de Camadas em `site/src/`

### Camada de Dados (`site/src/data/`)
- **`benchmarks2024.ts`:**
  - `SUBJECTS`: 10 disciplinas oficiais (4 de P1, 5 de P2, 1 de Discursivas P3/P4) com pesos, pré-requisitos e cores.
  - `EXAM_BENCHMARKS_2024`: cortes reais do Edital nº 10/2024 para Ampla Concorrência (`AC`), `PcD` e `PP`, além das estatísticas de gabarito (`+1 / -0,5 / 0` e questões anuladas/alteradas).
  - `BACEN_2027_AUTHORIZATION`: dados oficiais da **Portaria MGI nº 5.508, de 3 de julho de 2026** (DOU Edição Extra nº 123-F, pág. 11; Processo nº `18600.058600/2025-20`), com as `170` vagas imediatas (`100` Auditor ex-Analista, `50` Técnico, `20` Procurador), distribuição de cotas e prazos (`03/01/2027` limite legal do edital; mínimo `2 meses` até a 1ª prova).
  - `KNOWLEDGE_LEVEL_LABELS`: escala `0–4` de autoavaliação por disciplina.
- **`syllabus.ts` & `editalChecklist.ts`:** conteúdo programático completo em aulas estruturadas e rastreador oficial do edital por tópico/subitem.
- **`questionsP1.ts`, `questionsP2.ts`, `questionsP2Part1.ts`, `questionsP2Part2.ts`, `contexts.ts`:** banco completo dos `120` itens Cebraspe 2024 comentados passo a passo, com fórmulas em LaTeX (`KaTeX`) e apoio de diagramas SVG (`ExamDiagrams.tsx`).
- **`discursivas.ts`:** oficina prática para `P3` (Atualidades — 30 pts) e `P4` (Conhecimentos Específicos — 50 pts) com espelho oficial de correção.
- **`edital2026.ts`:** espelho integral do **Edital nº 1/2026 (DOU de 28/12/2026 · FGV)** com cronograma, 100 vagas por perfil/praça, regras de 90 questões objetivas + 2 discursivas de 30 linhas + Títulos (máx 10 pts) + SVP/PROCAP, pesos exatos do **Perfil 2 (Política Econômica: 10 vagas em BSB)**, comparativo 2024 → 2026/27 e conteúdo programático verticalizado (`PERFIL_2_SYLLABUS`).
- **`fgvIntelligence.ts`, `questionsFgv.ts`, `discursivasFgv.ts`:** radar estratégico Cebraspe × FGV, guias FGV por tópico nos 49 temas de `syllabus.ts`, filtro de foco FGV no checklist, banco de `27` questões inéditas A–E comentadas alternativa por alternativa e `3` estudos de caso discursivos FGV.
- **`versions.json`:** catálogo de releases lido tanto em runtime (pelo `VersionHistoryModal` e pelo rodapé/cabeçalho) quanto em build-time (por `scripts/build-archived-versions.mjs`).

### Hooks & Regras de Negócio (`site/src/hooks/` e `site/src/utils/`)
- **`useTrainerState.ts`** (chave `bacen_2027_econ_trainer_v1`):
  - Gerencia `TrainerProfile`: meta de concorrência (`AC | PP | PcD`), horas semanais (`6–42h`), notas opcionais de 2024, níveis `0–4` por disciplina, tentativas no Lab de Questões, status/baterias do Edital, rascunhos discursivos, marcos de evolução e `studyDays`.
  - `computeCebraspeScore`: calcula nota líquida (`+1 / -0,5 / 0`) considerando anuladas oficiais.
  - `buildAdaptivePlan`: distribui horas semanais pelo critério **Peso Real na Prova × Lacuna de Conhecimento (`0–4`)**.
  - `computeSubjectCalibrationFromExam`: sugere recalibração `0–4` quando há pelo menos `3` questões respondidas por matéria.
  - `getTopicPriorityOrder`: ordena a **Fila de Ataque Imediato (Top 6)** cruzando lacunas reais da prova 2024 (erros e em branco) com peso no edital.
  - `computeStudyDaysStats`: calcula dias validados, `streak` atual, recorde de sequência e minutos ativos acumulados.
- **`useStudyActivityTracker.ts`:**
  - Medidor anti-ociosidade em tempo real. Um dia só é validado como dia efetivo de estudo após atingir simultaneamente `MIN_STUDY_SECONDS = 120` (com a aba visível e pausa automática após `90s` sem atividade) e `MIN_STUDY_INTERACTIONS = 3` (cliques ou digitação reais).
- **`useGitHubSync.ts` + `githubSync.ts`** (chaves `bacen_2027_github_sync_v1` e `bacen2027_device_id_v1`):
  - Persiste `bacen-2027-trainer-profile.json` em um GitHub Gist privado.
  - Inclui `deviceId`, `deviceLabel` e timestamps no envelope para detectar quando outro aparelho está mais adiantado (`stale`), exibindo banner, badge no avatar e toast discreto, além de pausar o auto-push para impedir sobrescrita acidental.
  - Dispara verificação ao abrir a página, ao voltar o foco/visibilidade para a aba e em intervalo de `90s`.
- **`useDisplayComfort.ts`** (chave `bacen2027_display_comfort_v1`):
  - Controla os 4 temas (`claro`, `suave`, `sepia`, `noturno`) via atributo `data-theme`, brilho contínuo (`45%`–`100%`) e filtro quente contra luz azul (`0%`–`65%`).

### Camada de Interface (`site/src/components/` + `App.tsx`)
- **`App.tsx`:** barra superior centralizada responsiva, recolhível (modo foco), branding institucional (`public/favicon.svg`), abas com hover-reveal em telas largas e linha única adaptativa (`>= 980px`), transição direcional com `blur(10px) -> blur(0px)` em `360ms` entre telas/modais (`prefers-reduced-motion` respeitado).
- **7 Abas Principais:**
  1. `TrainerDashboard.tsx` (*Painel & Plano*): Hero + KPIs + Radar Estratégico FGV + 4 grupos temáticos por cor com colapso individual (**01 Azul** Edital 2026/27, Autorização, Radar FGV & Régua 2024, **02 Esmeralda** Frequência `StudyConsistencyCard` & Evolução `EvolutionTimelineCard`, **03 Âmbar** Alerta Perfil 2, Plano Semanal & Fila de Ataque, **04 Roxo** Perfil, Notas 2024 & Sync/Backups).
  2. `EditalOficialView.tsx` (*Edital 2026/27*): aba dedicada exclusivamente ao **Edital nº 1/2026 (28/12/2026 · FGV)** com foco no **Perfil 2 — Política Econômica** (`10` vagas em BSB, corte `30` discursivas + equalização de gênero ≥ 50%, pesos `20/20/10/10` + `10/8/6/6`, saída do COSIF, comparativo vs. 2024, conteúdo programático oficial verticalizado checável e calculadora de Títulos `0–10` pts).
  3. `EditalTrackerView.tsx` (*Evolução do Edital*): Termômetro por Disciplina, Diagnóstico do Treinador Dentro do Edital e registro de baterias por subitem + filtro Foco FGV.
  4. `QuestionLabView.tsx` (*Questões + Aulas*): alterna entre os `120` itens Cebraspe 2024 (com Rodadas) e `FgvQuestionLabPanel.tsx` (`27` questões A–E com ferramenta de riscar distratores).
  5. `SyllabusView.tsx` (*Todo o Conteúdo*): `49` aulas teóricas completas com Markdown/KaTeX, armadilhas Cebraspe + blocos **`Padrão FGV 2027`** em todos os tópicos.
  6. `DiscursiveWorkshopView.tsx` (*Discursivas*): alterna entre P3/P4 Cebraspe 2024 e `FgvDiscursivePanel.tsx` (estudos de caso por alíneas de 20–30 linhas).
  7. `SimulatorView.tsx` (*Simulados*): alterna entre Simulado 2024 Cebraspe (`P1/P2/Completo/Erros` com Rodadas) e `FgvSimulatorPanel.tsx` (`A–E`, medidor `min/q` e alerta zero em branco).

---

## 2. Deploy Multi-Versão no GitHub Pages

1. `.github/workflows/deploy.yml` dispara em todo `push` para `main` (com `fetch-depth: 0` para acesso completo a commits/tags históricas).
2. Compila o app atual em `site/dist/`.
3. Executa `node scripts/build-archived-versions.mjs`, que lê `site/src/data/versions.json`, abre cada entrada com `"archive": true` via `git worktree` em diretório temporário, reutiliza `node_modules` se o `package-lock.json` for idêntico, compila e copia para `site/dist/versions/<id>/` injetando um banner flutuante para voltar à raiz (`../../`).
4. Envia `site/dist/` inteiro para o GitHub Pages.

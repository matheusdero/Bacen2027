# Changelog — Bacen 2027 · Plataforma do Treinador

Todas as versões marcantes do sistema são registradas aqui e associadas a tags Git no repositório (`v1.0.0`, `v1.1.0`, `v1.2.0`, `v1.3.0`, `v1.3.1`, `v1.3.2`, `v1.3.3`, `v1.3.4`, `v1.3.5`, `v1.3.6`, `v1.3.7`, `v1.3.8`, `v1.3.9`, `v1.3.10`, `v1.3.11`, `v1.3.12`, `v1.4.0`, `v1.5.0`, `v1.5.1`, `v1.5.2`, `v1.5.3`, `v1.5.4`, `v1.5.5`, `v1.5.6`, `v1.5.7`, `v1.5.8`, `v1.5.9`, `v1.5.10`).

Quando uma versão é marcada com `"archive": true` em `site/src/data/versions.json`, o workflow do GitHub Pages compila e mantém essa versão viva em `/Bacen2027/versions/<id>/` em paralelo à versão atual na raiz `/Bacen2027/`, compartilhando o mesmo progresso salvo (`localStorage` + GitHub Gist).

---

## [v1.5.10] — 2027-01-01 · Modo Leitura em Tela Cheia para a Resposta Esperada da Discursiva FGV
- Adicionada janela dedicada de **Modo Leitura** em tela cheia em [FgvDiscursivePanel.tsx](site/src/components/FgvDiscursivePanel.tsx) e [index.css](site/src/index.css), acessível tanto diretamente abaixo da folha de rascunho (`Ver resposta esperada (Modo Leitura · Tela cheia)`) quanto no cabeçalho do cartão `Resposta Esperada pela FGV (≤ 30 linhas)`.
- Exibe apenas a resposta esperada pela FGV dividida em cartões amplos por alínea (`(a)`, `(b)`, `(c)` com pontuação máxima por item), ajuste contínuo de fonte (`A− / A+` entre `15px` e `25px`), revelação opcional do espelho de termos-chave, atalho `Esc` e total adaptação aos 4 modos de leitura (`Claro`, `Suave`, `Sépia`, `Noturno`).

## [v1.5.9] — 2026-12-28 · Aba `Todo o Conteúdo` 100% Edital nº 1/2026 + Banca FGV (Perfil 2) (`7495b25`)
- Criado [syllabus2026.ts](site/src/data/syllabus2026.ts) e reconstruída a aba [SyllabusView.tsx](site/src/components/SyllabusView.tsx) para refletir integralmente o novo programa do **Auditor — Perfil 2 (Política Econômica · FGV)** sem referências ao Cebraspe nem disciplinas removidas (COSIF, 2024 P1 antigo): **41 aulas-guia** organizadas em **Módulo I (30 pts)** — Português (`10`), **Inglês (`8 · NOVO`)**, RLM c/ Geometria e Plano Cartesiano (`6`), Legislação & Ética c/ Lei Anticorrupção (`6`) —, **Módulo II (60 pts)** — Macroeconomia (`20` · Contas Nacionais, Solow/Ramsey, Taylor/QE, Dominância Fiscal, Pass-Through, Phillips, RBC, NAIRU), Microeconomia (`10` · inclusive Bem-Estar Social/Arrow), Finanças (`10` · HME+Comportamental, CAPM/APT, ETTJ/Duration/VaR-ES, Spread/Acelerador, Internacional/Contágio, Fintechs/Open Finance/Drex) e Estatística e Econometria (`20` · Bayes, Assintótica Slutsky/Delta, Inferência, MQO/GLS/IV/2SLS, Painel FE/RE/Hausman, ARMA/VECM/VAR/Previsão) — e **Discursiva FGV (40 pts · 30 linhas)**.
- Integrados links diretos das aulas às questões objetivas FGV (A–E) e aos 18 casos discursivos FGV (`Q1`–`Q18`), com mapeamento atualizado em [edital2026.ts](site/src/data/edital2026.ts) e [App.tsx](site/src/App.tsx).

## [v1.5.8] — 2026-12-28 · Central de Impressão A4 (Edital Básico/Específico + Folha FGV em Branco) (`8143c92`)
- Adicionada [PrintSheetsModal.tsx](site/src/components/PrintSheetsModal.tsx) com `@media print` dedicado em [index.css](site/src/index.css) (papel branco e tinta escura independentemente do tema noturno/sépia) acessível pelo **Painel & Plano**, **Edital 2026/27** e **Discursivas (Padrão FGV)**:
  - **Papel 1 — Conteúdo Programático do Cargo (Perfil 2):** separado em **Conhecimentos Básicos (Módulo I · 30 pts)** e **Conhecimentos Específicos (Módulo II · 60 pts + Discursiva)**, com opção de quebra de página entre módulos, exibição limpa oficial ou com dicas FGV e caixinhas em branco para marcar à caneta (ou sincronizadas com o site).
  - **Papel 2 — Folha de Resposta Discursiva FGV em Branco (`30` linhas):** grade numerada `01`–`30` dimensionada em A4 (`7,05 mm` por linha, cabeçalho com lembrete do Item 11.4, rodapé opcional de autoavaliação `(a)/(b)/(c)/Nota`), além dos formatos **Caderno Completo Q1+Q2 (2 folhas)**, **Folha Rascunho + Definitiva** e anexo opcional do enunciado de qualquer uma das 18 questões sem gabarito.

## [v1.5.7] — 2026-12-28 · Mais 9 Questões Discursivas FGV (`Q10–Q18`) · Cobertura Integral do Anexo I (Perfil 2) (`923c000`)
- Adicionados mais **9 estudos de caso discursivos FGV (`Q10` a `Q18`)** em [discursivasFgv.ts](site/src/data/discursivasFgv.ts), totalizando **18 questões** (`Macroeconomia: 6`, `Microeconomia: 3`, `Finanças: 6`, `Estatística e Econometria: 3`), todas no padrão oficial de `20,00 pts` e `≤ 30 linhas` (Itens 11.1, 11.7 e 11.9) com vínculo explícito às atribuições do Art. 3º da Lei nº 9.650/1998.
- Contagem dinâmica nos filtros de [FgvDiscursivePanel.tsx](site/src/components/FgvDiscursivePanel.tsx) e grade seletora compacta no celular em [index.css](site/src/index.css).

## [v1.5.6] — 2026-12-28 · Modo Sem Spoiler & Comparação Pós-Resposta na Discursiva FGV (`b97b44e`)
- Ocultados por padrão os **termos esperados no espelho**, o **checklist anti-tangenciamento** e a **resposta-modelo FGV** enquanto você redige na folha de rascunho ([FgvDiscursivePanel.tsx](site/src/components/FgvDiscursivePanel.tsx)).
- Adicionado botão discreto abaixo do rascunho para revelar o painel comparativo **Sua Resposta × Resposta Esperada pela FGV** lado a lado, junto aos termos-chave por alínea e à autoavaliação de nota pelo Item 11.9 (ocultado automaticamente ao trocar de questão).

## [v1.5.5] — 2026-12-28 · Banco Discursivo FGV Exclusivo do Perfil 2 + Atribuições do Cargo (Item 11.7) (`034c59a`)
- Banco [discursivasFgv.ts](site/src/data/discursivasFgv.ts) reformulado e ampliado para **9 questões discursivas inéditas** nos moldes exatos do **Edital nº 1/2026 (Itens 11.1, 11.7 e 11.9)** — **20,00 pontos**, até **30 linhas**, mínimo eliminatório de **10,00 pontos**, contemplando **apenas Conhecimentos Específicos do Anexo I (Perfil 2: Macro, Micro, Finanças e Econometria)** explicitamente vinculados às **atribuições do Auditor (Item 3.3 / Lei nº 9.650/1998)** (removidos conteúdos externos como COSIF e LGPD).
- Oficina [FgvDiscursivePanel.tsx](site/src/components/FgvDiscursivePanel.tsx) atualizada com filtro por disciplina, quadro de vínculo legal e programático, e simulador de aprovação/eliminação pelo Item 11.9.

## [v1.5.4] — 2026-12-28 · Foco Exclusivo em Ampla Concorrência (`6` Vagas Imediatas no Perfil 2) (`3ade149`)
- Atualizados os cartões e resumos de vagas imediatas do Perfil 2 em [EditalOficialView.tsx](site/src/components/EditalOficialView.tsx) e [TrainerDashboard.tsx](site/src/components/TrainerDashboard.tsx) para destacar exclusivamente as **6 vagas imediatas** da **Ampla Concorrência** (mantendo o detalhamento completo das cotas apenas na tabela oficial do Item 3.1).

## [v1.5.3] — 2026-12-28 · Contador Dinâmico de Dias e Fins de Semana até a Prova (`11/04/2027`) (`2c5a7be`)
- Adicionado contador regressivo em tempo real ([examCountdown.ts](site/src/utils/examCountdown.ts) e [ExamCountdown.tsx](site/src/components/ExamCountdown.tsx)) integrado ao campo de data da prova em **Edital 2026/27** (Hero KPI + card do cronograma) e **Painel & Plano** (Grupo 01): exibe **dias corridos restantes**, **fins de semana completos de estudo** (`Sáb + Dom` antes do domingo da prova), **dias úteis** e **relógio ao vivo segundo a segundo** no fuso de Brasília (`08h00`).

## [v1.5.2] — 2026-12-28 · Link Direto para o PDF Oficial do Edital nº 1/2026 (`1eee3e5`)
- Adicionado acesso direto ao PDF completo do **Edital nº 1/2026** (`editalPdfUrl` em [edital2026.ts](site/src/data/edital2026.ts)) no topo da aba [EditalOficialView.tsx](site/src/components/EditalOficialView.tsx) (`Acessar Edital nº 1/2026 Completo (PDF)`) e no Grupo 01 de [TrainerDashboard.tsx](site/src/components/TrainerDashboard.tsx).

## [v1.5.1] — 2026-12-28 · Polimento Noturno, KaTeX (FGV/Edital) e Acessibilidade Mobile (`6436da3`)
- **Correções de contraste no Modo Noturno (`[data-theme="noturno"]`):** ajuste completo para `.edital-code-tag`, `.coach-callout`, `.trap-box`, `.checklist-box`, `.level-*`, `.badge-subj`, `.tli-code`, `.badge-info`/`.badge-warn`/`.badge-accent`, `.outcome-*` e `.prereq-strip`.
- **Renderização KaTeX completa:** corrigida a sintaxe de moeda (`R$ $...$`) nas questões FGV `#11` e `#23` ([questionsFgv.ts](site/src/data/questionsFgv.ts)) e aplicado `<MathText />` nos textos do [EditalOficialView.tsx](site/src/components/EditalOficialView.tsx) e nas dicas FGV do Grupo 03 em [TrainerDashboard.tsx](site/src/components/TrainerDashboard.tsx).
- **Layout, semântica e celular:** espaçamento vertical corrigido entre títulos (`h2`) e `.subtitle-right`, removida tag `<main>` aninhada em [SyllabusView.tsx](site/src/components/SyllabusView.tsx) e ajustados placeholders de busca para caber sem corte em telas de `390px`.

## [v1.5.0] — 2026-12-28 · Edital Oficial nº 1/2026 (FGV) & Aba Exclusiva Perfil 2 (Política Econômica) (`510ebdf`)
- Leitura e integração completa do **Edital nº 1/2026 (DOU Seção 3 nº 243, de 28/12/2026 · Banca FGV)** mantendo intacta toda a estrutura, 120 itens e evolução histórica da base **Cebraspe 2024**:
  - **Nova aba dedicada `Edital 2026/27`** ([EditalOficialView.tsx](site/src/components/EditalOficialView.tsx), [edital2026.ts](site/src/data/edital2026.ts)): cronograma completo (`04/01–04/02/2027`, prova `11/04/2027`), quadro oficial das 100 vagas com destaque para o **Perfil 2 — Política Econômica (Brasília: 10 vagas = 6 AC · 3 PPP · 1 PcD; corte de 30 discursivas + equalização ≥ 50% feminino)**, anatomia de pesos (`Macro 20 + Econometria 20 + Micro 10 + Finanças 10` e `PT 10 + Inglês 8 + RLM 6 + Legislação/Ética 6`), lista do que entrou/saiu vs. 2024 (saída do COSIF no Perfil 2!), conteúdo programático oficial verticalizado e checável (`edital2026Checks`), e calculadora de Títulos (`0–10 pts`) + SVP + PROCAP (`92h / 12 dias`).
  - **Módulos Dual-Banca FGV 2027:** Radar Estratégico FGV + Simulador de Valor Esperado A–E ([TrainerDashboard.tsx](site/src/components/TrainerDashboard.tsx)), guias FGV nos 49 tópicos ([SyllabusView.tsx](site/src/components/SyllabusView.tsx)), filtro Foco FGV ([EditalTrackerView.tsx](site/src/components/EditalTrackerView.tsx)), **27 questões inéditas A–E** com eliminação de distratores ([FgvQuestionLabPanel.tsx](site/src/components/FgvQuestionLabPanel.tsx)), Simulado FGV cronometrado ([FgvSimulatorPanel.tsx](site/src/components/FgvSimulatorPanel.tsx)) e Oficina Discursiva por alíneas ([FgvDiscursivePanel.tsx](site/src/components/FgvDiscursivePanel.tsx)).
  - Congelamento da última edição 100% pré-edital/pré-FGV (`v1.4.0`, commit `cc53406`) em `/versions/v1.4.0/`.

## [v1.4.0] — 2026-11-15 · Sistema de Rodadas & Histórico de Tentativas por Questão (`cc53406`)
- Adicionado suporte completo a **Rodadas de Estudo (`Rodada 1`, `Rodada 2`, ...)** com botão **`Nova Rodada em Branco`** em **Questões + Aulas** e no **Simulado 2024**.
- Ao iniciar nova rodada, a rodada atual é congelada integralmente em `examRoundsHistory` + registrada automaticamente na **Evolução Temporal**, preservando todas as **anotações pessoais** (`questionNotes`) e opcionalmente os marcadores **`Revisar depois`** (`questionFlags`).
- Após responder ou revelar cada questão, exibe o comparativo com as rodadas anteriores (sem dar spoiler antes): **Evolução (`Erro/Branco → Acerto`)**, **Regressão (`Acerto → Erro`)**, **Reincidência** ou **Consistência**, além de novos filtros no Lab e comparativo completo na **Curva de Evolução Temporal** e no resultado do **Simulado**.

## [v1.3.12] — 2026-11-15 · Correção do Rodapé no Modo Noturno, Sépia e Suave (`1a7c686`)
- Substituído o fundo branco fixo de `.site-footer` (`rgba(255, 255, 255, 0.86)`) pela variável temática `--footer-bg` em todos os 4 temas (`claro`, `suave`, `sepia` e `noturno`), eliminando o contraste claro no rodapé durante o modo noturno.

## [v1.3.11] — 2026-11-15 · Autorização Oficial Bacen 2027 (Portaria MGI nº 5.508/2026) (`67c9313`)
- Integração dos dados oficiais da **Portaria MGI nº 5.508, de 3 de julho de 2026** (DOU Seção 1 — Edição Extra nº 123-F, pág. 11) em [benchmarks2024.ts](site/src/data/benchmarks2024.ts), no **Painel & Plano** (Hero + Grupo 01), cabeçalho, rodapé e histórico de versões.
- Quadro completo das **170 vagas imediatas autorizadas**: **100 para Auditor (antigo Analista)** (`65 AC · 25 Negras · 5 PcD · 3 Indígenas · 2 Quilombolas`), **50 para Técnico (NI)** (`31 · 13 · 3 · 2 · 1`) e **20 para Procurador (NS)** (`13 · 5 · 1 · 1 · 0`).
- Prazos legais destacados no painel: publicação do edital em até **6 meses** (`03/01/2027`, com previsão BCB até `30/12/2026`) e mínimo de **2 meses** entre o edital e a 1ª prova.

## [v1.3.10] — 2026-11-15 · Correção de Colunas no Termômetro por Disciplina (`2aa5f8e`)
- Na aba **Evolução do Edital** (`Termômetro por Disciplina`), removida a regra de 5 colunas em telas `>= 1400px` que espremia os cards em ~115px dentro de um bloco de meia largura e causava vazamento de texto e sobra vertical abaixo.
- Novo grid responsivo com largura mínima de `240px` por card (exibindo 2 colunas × 5 linhas equilibradas em monitores grandes, sem vazamento e alinhado verticalmente ao Diagnóstico do Treinador).

## [v1.3.9] — 2026-11-15 · Painel & Plano Organizado em 4 Grupos Temáticos por Cor (`5408ba1`)
- Tela **Painel & Plano** estruturada em 4 grupos distintos com cabeçalho próprio, faixa superior colorida, atalho rápido no hero e opção de recolher/expandir:
  - **Grupo 01 (Azul):** Alvo Real & Régua Oficial 2024 + Insight Cebraspe lado a lado.
  - **Grupo 02 (Esmeralda):** Frequência de Estudo Real & Curva de Evolução Temporal.
  - **Grupo 03 (Âmbar):** Plano Semanal Adaptativo (0–4) & Fila de Ataque Imediato (Top 6).
  - **Grupo 04 (Roxo):** Perfil do Candidato, Notas BCB 2024, Sincronização GitHub Gist & Backups JSON.

## [v1.3.8] — 2026-11-15 · Ajuste Visual no Diagnóstico do Edital (`02ac0a8`)
- Na aba **Evolução do Edital** (`Diagnóstico do Treinador Dentro do Edital`), o botão **`Revisar aula`** passou a ficar empilhado logo abaixo da pílula de percentual, eliminando o excesso de espaço em branco e dando mais área útil ao texto dos itens.

## [v1.3.7] — 2026-11-15 · Transição Suave com Desfoque Entre Telas & Modais (`34d64b4`)
- Transição direcional em `360ms` com desfoque gradual (`blur(10px) -> blur(0px)`), leve deslizamento horizontal conforme a ordem da aba e curva exponencial suave ao trocar de tela no menu.
- Abertura suave com desfoque e escala leve também aplicada aos modais de Sincronização e Controle de Versões (respeitando `prefers-reduced-motion`).

## [v1.3.6] — 2026-11-15 · Menu em Linha Única Adaptativa (`>= 980px`) (`0b784ab`)
- Aproveita o novo cabeçalho enxuto para manter o menu de abas na **mesma linha superior** em telas a partir de `980px` de largura (notebooks, monitores médios e navegadores com zoom).
- Abaixo de `980px`, onde não há folga lateral suficiente, as abas descem automaticamente para uma segunda linha centralizada.

## [v1.3.5] — 2026-11-15 · Cabeçalho Minimalista, Logo Bacen & Avatar por Borda (`c423581`)
- Novo ícone SVG institucional do app (`favicon.svg`) usado simultaneamente como favicon do navegador e logo de **`BACEN 2027`**, removendo o subtítulo anterior e deixando a versão discreta.
- Botão de conforto visual reduzido para ícone + percentual de brilho.
- Perfil no topo substituído por avatar circular com as iniciais do usuário e borda colorida indicadora de sincronização (verde = sincronizado, âmbar = desatualizado, azul pulsante = sincronizando, vermelho = erro/conflito, neutro = local).

## [v1.3.4] — 2026-11-15 · Menu Superior Centralizado & Abas por Ícone com Hover (`b017d60`)
- Centralização completa do menu de abas na barra superior em desktops, notebooks e dispositivos móveis.
- Abas não selecionadas agora mostram apenas seus ícones, revelando o nome (e contadores de progresso) ao passar o mouse por cima; ao clicar, o nome permanece fixo na aba ativa.

## [v1.3.3] — 2026-11-15 · Frequência de Estudo Real & Calendário de Consistência (`16319a5`)
- Novo medidor anti-ociosidade: o dia só passa a contar como estudado após **2 minutos (`120s`) ativos** com a aba aberta e visível (pausa após `90s` sem atividade) somados a **pelo menos 3 interações reais** (cliques ou digitação na área de estudo/abas).
- Card **Frequência de Estudo Real** na aba *Visão Geral* mostrando dias validados, sequência atual (`streak`), maior sequência, tempo ativo total e progresso ao vivo de validação do dia de hoje.
- Mapa de calor/calendário de 12 semanas diferenciando acessos breves (amarelo claro) de dias validados e sessões de 30+ minutos, sincronizado entre dispositivos pelo GitHub Gist com notificação toast ao validar o dia.

## [v1.3.2] — 2026-11-15 · Detecção Multi-Dispositivo & Notificações de Sync (`771d14e`)
- Verificação automática no GitHub Gist ao abrir o site, ao voltar para a aba e periodicamente (`90s`) para identificar quando outro aparelho salvou progresso mais recente.
- Etiqueta do aparelho de origem (`ex.: Mac · Chrome`, `iPhone · Safari`, personalizável) salva no envelope do Gist + banner e pílula **`Desatualizado`** quando a nuvem está mais nova.
- Trava automática contra sobrescrita acidental (pausa o auto-push enquanto houver atualização pendente) e notificações toast discretas ao sincronizar.

## [v1.3.1] — 2026-11-15 · Barra Superior Recolhível (Modo Foco) (`e927922`)
- Botão discreto (`▲`) no canto direito da barra superior para recolher manualmente o cabeçalho e liberar espaço vertical durante os estudos.
- Botão flutuante discreto (`▼ Menu`) no topo direito para restaurar a navegação a qualquer momento (preferência salva no navegador).
- Ajuste automático do posicionamento fixo das barras laterais de aulas e comentários quando a barra está recolhida.

## [v1.3.0] — 2026-11-14 · Controle de Versões & Arquivo Pré-Edital (`fe7a6bb`)
- Central de **Controle de Versões & Histórico** acessível diretamente pelo site (cabeçalho e rodapé).
- Suporte a deploy multi-versão automático no GitHub Pages (`scripts/build-archived-versions.mjs` + `.github/workflows/deploy.yml`).
- Botão para abrir e usar versões anteriores congeladas com barra de retorno para a versão mais recente.
- Estrutura pronta para congelar a edição **Pré-Edital (Base 2024)** antes da atualização para o **Edital 2027**.

## [v1.2.0] — 2026-11-14 · Auto-Calibração 0–4 pela Prova 2024 (`753dab4`)
- Botão **`Auto-calibrar 0–4 pela Prova 2024`** no Painel & Plano com base na nota líquida Cebraspe (`+1 / -0,5 / 0`) em disciplinas com pelo menos 3 questões respondidas.
- Sugestão individual por matéria quando o nível `0–4` atual difere da nota líquida em 2024.
- **Fila de Ataque Imediato** reordenada pelos erros e questões em branco reais por tópico em 2024, com pílula de placar no card.

## [v1.1.0] — 2026-11-14 · Brilho Contínuo, Luz Quente & 4 Modos de Tela (`ebaf02b`)
- 4 modos graduais de leitura: **Claro Nítido**, **Claro Suave** (fundo fosco sem estourar a vista), **Papel Quente (Sépia)** e **Noturno**.
- Slider contínuo de **Brilho da Tela (`45%` a `100%`)** e **Filtro Quente contra luz azul (`0%` a `65%`)**.
- Preferências visuais persistidas localmente no dispositivo (`bacen2027_display_comfort_v1`).

## [v1.0.0] — 2026-11-13 · Plataforma Base Pré-Edital 2024 + Gist Sync (`d6749a9`)
- Painel & Plano Adaptativo semanal com benchmarks reais do Edital nº 10 / 2024 (AC, PcD e PP).
- Banco completo com 120 questões Cebraspe 2024 comentadas (P1 + P2), diagramas SVG e Simulado cronometrado.
- 37 aulas em Todo o Conteúdo, Oficina Discursiva P3/P4 e aba Evolução do Edital.
- Gráficos SVG de Evolução Temporal e sincronização privada na nuvem via GitHub Gist.

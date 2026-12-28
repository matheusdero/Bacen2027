export interface Edital2026VacancyRow {
  perfilCode: 'perfil_1' | 'perfil_2' | 'perfil_3' | 'perfil_4';
  perfilName: string;
  praca: string;
  ac: number;
  pcd: number;
  ppp: number;
  indigenas: number;
  quilombolas: number;
  total: number;
  discursivaCorrectedPerModalidade: number;
  isUserTarget?: boolean;
}

export interface Perfil2SubjectWeight {
  key:
    | 'portugues'
    | 'ingles'
    | 'rlm'
    | 'legislacao_etica'
    | 'macroeconomia'
    | 'microeconomia'
    | 'financas'
    | 'estatistica_econometria';
  modulo: 'I — Conhecimentos Gerais' | 'II — Conhecimentos Específicos';
  name: string;
  points2026: number;
  questions2026: number;
  points2024?: number;
  sharePercent: number;
  accentColor: string;
  changeLabel: 'Novo em 2026/27' | 'Dobrou de peso' | 'Maior peso' | 'Reestruturada' | 'Mantida';
  changeSummary: string;
}

export interface Edital2026SyllabusEntry {
  id: string;
  modulo: 'I' | 'II';
  subjectKey: Perfil2SubjectWeight['key'];
  subjectTitle: string;
  itemCode: string;
  title: string;
  officialText: string;
  status2024: 'base_2024' | 'ampliado' | 'novo_2026';
  note: string;
  linkedTopicId?: string;
  linkedSubjectId?: string;
}

export const EDITAL_2026_META = {
  editalNumber: 'Edital nº 1/2026, de 24 de dezembro de 2026',
  douReference: 'DOU Seção 3 nº 243, de 28/12/2026, págs. 92–103',
  signatory: 'Marcelo Foresti de Matheus Cota (Chefe do Depes/BCB)',
  banca: 'Fundação Getulio Vargas (FGV)',
  portalUrl: 'https://conhecimento.fgv.br/concursos/bcb26',
  editalPdfUrl:
    'https://dhg1h5j42swfq.cloudfront.net/2026/12/28061954/edital-concurso-bacen-auditor-2027-estrategia-concursos.pdf',
  email: 'concursobcb26@fgv.br',
  phone: '0800 591 3078 (segunda a sexta, 9h às 18h)',
  cargo: 'Auditor do Banco Central do Brasil',
  escolaridade: 'Nível superior completo em qualquer área de formação (MEC)',
  remuneracaoEdital: 'R$ 20.000,00 (jornada de 40h semanais)',
  totalVagasAuditor: 100,
  validade: '6 meses após homologação, prorrogável 1 vez por igual período (art. 37, III, CF)',
  provasCidades: 'Todas as capitais do País e Brasília/DF',
  tecnicoNote:
    'O Edital nº 2/2026 (50 vagas de Técnico, R$ 8.300,00, nível médio) foi publicado no mesmo DOU (págs. 104–111), com prova no mesmo dia e horário (11/04/2027, das 8h às 13h30), impossibilitando fazer ambos simultaneamente.',
};

export const EDITAL_2026_DATES = [
  {
    id: 'impugnacao',
    label: 'Impugnação ao Edital',
    dateText: 'Até 5 dias úteis após 28/12/2026',
    detail: 'Envio por e-mail para concursobcb26@fgv.br indicando o item do Edital.',
  },
  {
    id: 'isencao',
    label: 'Solicitação de Isenção de Taxa',
    dateText: '04/01/2027 (16h) até 06/01/2027 (18h)',
    detail: 'CadÚnico (renda familiar per capita ≤ ½ salário-mínimo, Anexo II) ou doador REDOME.',
  },
  {
    id: 'inscricoes',
    label: 'Período de Inscrições',
    dateText: '04/01/2027 (16h) até 04/02/2027 (18h)',
    detail: 'Taxa R$ 100,00 (GRU). Upload obrigatório de foto 3x4 do rosto (JPEG/JPG até 5MB). Escolha vinculante de Perfil + Praça (item 3.8.4).',
    targetIso: '2027-01-04T16:00:00-03:00',
  },
  {
    id: 'docs_especiais',
    label: 'Laudos PcD, Atendimento Especial, Nome Social e Jurado',
    dateText: 'Até 04/02/2027 (18h)',
    detail: 'Laudo PCD/atendimento no link de inscrição; nome social via concursobcb26@fgv.br; certidão de jurado na inscrição.',
  },
  {
    id: 'pagamento',
    label: 'Prazo Final de Pagamento da GRU',
    dateText: '05/02/2027',
    detail: '1º dia útil após o encerramento. Reimpressão da GRU disponível até as 23h59 de 05/02/2027. Agendamento bancário não vale!',
  },
  {
    id: 'locais',
    label: 'Divulgação dos Locais de Prova',
    dateText: 'A partir de 05/04/2027',
    detail: 'Consulta individual no portal conhecimento.fgv.br/concursos/bcb26.',
  },
  {
    id: 'prova',
    label: 'Aplicação das Provas Objetiva e Discursiva (Data Provável)',
    dateText: '11 de abril de 2027 (Domingo)',
    detail: 'Manhã (Objetiva): 8h–13h (portões fecham 7h30). Tarde (Discursiva): 16h–20h (portões fecham 15h30). Permanência mínima: 3h em cada turno.',
    targetIso: '2027-04-11T08:00:00-03:00',
    highlight: true,
  },
];

export const EDITAL_2026_VACANCIES: Edital2026VacancyRow[] = [
  {
    perfilCode: 'perfil_1',
    perfilName: 'Perfil 1 — Supervisão do SFN',
    praca: 'Brasília',
    ac: 11,
    pcd: 1,
    ppp: 5,
    indigenas: 1,
    quilombolas: 1,
    total: 19,
    discursivaCorrectedPerModalidade: 60,
  },
  {
    perfilCode: 'perfil_1',
    perfilName: 'Perfil 1 — Supervisão do SFN',
    praca: 'São Paulo',
    ac: 12,
    pcd: 1,
    ppp: 4,
    indigenas: 1,
    quilombolas: 0,
    total: 18,
    discursivaCorrectedPerModalidade: 55,
  },
  {
    perfilCode: 'perfil_2',
    perfilName: 'Perfil 2 — Política Econômica',
    praca: 'Brasília',
    ac: 6,
    pcd: 1,
    ppp: 3,
    indigenas: 0,
    quilombolas: 0,
    total: 10,
    discursivaCorrectedPerModalidade: 30,
    isUserTarget: true,
  },
  {
    perfilCode: 'perfil_3',
    perfilName: 'Perfil 3 — Inteligência de Dados',
    praca: 'Brasília',
    ac: 16,
    pcd: 2,
    ppp: 6,
    indigenas: 1,
    quilombolas: 1,
    total: 26,
    discursivaCorrectedPerModalidade: 75,
  },
  {
    perfilCode: 'perfil_3',
    perfilName: 'Perfil 3 — Inteligência de Dados',
    praca: 'Rio de Janeiro',
    ac: 3,
    pcd: 1,
    ppp: 1,
    indigenas: 0,
    quilombolas: 0,
    total: 5,
    discursivaCorrectedPerModalidade: 75,
  },
  {
    perfilCode: 'perfil_3',
    perfilName: 'Perfil 3 — Inteligência de Dados',
    praca: 'São Paulo',
    ac: 4,
    pcd: 1,
    ppp: 2,
    indigenas: 0,
    quilombolas: 0,
    total: 7,
    discursivaCorrectedPerModalidade: 20,
  },
  {
    perfilCode: 'perfil_4',
    perfilName: 'Perfil 4 — Segurança Cibernética',
    praca: 'Brasília',
    ac: 10,
    pcd: 1,
    ppp: 4,
    indigenas: 0,
    quilombolas: 0,
    total: 15,
    discursivaCorrectedPerModalidade: 50,
  },
];

export const PERFIL_2_SUBJECT_WEIGHTS: Perfil2SubjectWeight[] = [
  {
    key: 'macroeconomia',
    modulo: 'II — Conhecimentos Específicos',
    name: '1. Macroeconomia',
    points2026: 20,
    questions2026: 20,
    points2024: 18,
    sharePercent: 22.2,
    accentColor: '#059669',
    changeLabel: 'Maior peso',
    changeSummary:
      'Empata em 1º lugar na prova (20 pts = 1/3 da Específica). Absorveu Contas Nacionais/Moeda + ganhou modelo de Ramsey, dominância fiscal e exchange rate pass-through.',
  },
  {
    key: 'estatistica_econometria',
    modulo: 'II — Conhecimentos Específicos',
    name: '4. Estatística e Econometria',
    points2026: 20,
    questions2026: 20,
    points2024: 12,
    sharePercent: 22.2,
    accentColor: '#9333ea',
    changeLabel: 'Dobrou de peso',
    changeSummary:
      'Salto massivo: passou de 17,1% da Específica (12/70 em 2024) para 33,3% (20/60)! Inclui probabilidade/Bayes, assintótica, inferência, MQO/GLS/IV/2SLS, painel, ARMA/ARIMA/VECM/VAR.',
  },
  {
    key: 'microeconomia',
    modulo: 'II — Conhecimentos Específicos',
    name: '2. Microeconomia',
    points2026: 10,
    questions2026: 10,
    points2024: 10,
    sharePercent: 11.1,
    accentColor: '#d97706',
    changeLabel: 'Reestruturada',
    changeSummary:
      'Foco clássico em Consumidor, Firma, Monopólio/Cournot/Bertrand, Jogos/Leilões (Nash), Falhas de Mercado, Equilíbrio Geral (Walras/Pareto) e Bem-estar Social.',
  },
  {
    key: 'financas',
    modulo: 'II — Conhecimentos Específicos',
    name: '3. Finanças',
    points2026: 10,
    questions2026: 10,
    points2024: 18,
    sharePercent: 11.1,
    accentColor: '#dc2626',
    changeLabel: 'Reestruturada',
    changeSummary:
      'Caiu de 18 para 10 questões, mas incorporou 3 blocos inéditos: (8) Crédito/Spread/Acelerador Financeiro, (9) Mercados Internacionais/Contágio e (10) Fintechs/Open Finance/Drex.',
  },
  {
    key: 'portugues',
    modulo: 'I — Conhecimentos Gerais',
    name: '1. Língua Portuguesa',
    points2026: 10,
    questions2026: 10,
    points2024: 25,
    sharePercent: 11.1,
    accentColor: '#2563eb',
    changeLabel: 'Mantida',
    changeSummary:
      'Reduzida de 25 itens (P1 Cebraspe) para 10 questões A–E de altíssima seletividade semântica na FGV (equivalentes a 1/3 dos Conhecimentos Gerais).',
  },
  {
    key: 'ingles',
    modulo: 'I — Conhecimentos Gerais',
    name: '2. Língua Inglesa',
    points2026: 8,
    questions2026: 8,
    points2024: 0,
    sharePercent: 8.9,
    accentColor: '#0ea5e9',
    changeLabel: 'Novo em 2026/27',
    changeSummary:
      'Inédita em relação a 2024! Vale 8 de 30 pontos (26,7% da P1): interpretação, vocabulário técnico e inferências implícitas em textos em inglês.',
  },
  {
    key: 'rlm',
    modulo: 'I — Conhecimentos Gerais',
    name: '3. Raciocínio Lógico Matemático',
    points2026: 6,
    questions2026: 6,
    points2024: 10,
    sharePercent: 6.7,
    accentColor: '#7c3aed',
    changeLabel: 'Reestruturada',
    changeSummary:
      'Foco em Lógica proposicional/quantificadores/argumentação, matrizes, contagem/probabilidade, Geometria básica, Plano cartesiano e Estatística descritiva básica.',
  },
  {
    key: 'legislacao_etica',
    modulo: 'I — Conhecimentos Gerais',
    name: '4. Legislação e Ética',
    points2026: 6,
    questions2026: 6,
    points2024: 5,
    sharePercent: 6.7,
    accentColor: '#0891b2',
    changeLabel: 'Reestruturada',
    changeSummary:
      'Princípios constitucionais, conflito de interesses, Lei 8.112/90, LIA (Lei 8.429/92) e novidade: Lei Anticorrupção Empresarial (Lei 12.846/2013).',
  },
];

export const EDITAL_2026_SHIFTS_VS_2024 = [
  {
    title: 'Vagas no Perfil 2 (Política Econômica): apenas 10 imediatas',
    tone: 'danger' as const,
    text: 'Em 2024 foram 50 vagas imediatas para Economia e Finanças. No Edital nº 1/2026, a especialidade foi dividida e o Perfil 2 (Brasília) recebeu 10 vagas (6 AC · 3 PPP · 1 PcD) e corte de apenas 30 discursivas na AC (mais inclusão complementar feminina se necessário para atingir ≥ 50%, item 11.10.1).',
  },
  {
    title: 'COSIF saiu integralmente do Perfil 2!',
    tone: 'emerald' as const,
    text: 'Contabilidade de Instituições Financeiras (12 itens em 2024 e tema da P4) foi concentrada exclusivamente no Perfil 1 (Supervisão). No Perfil 2 (Política Econômica), suas horas devem ir pesado para Macro (20 pts) e Estatística/Econometria (20 pts).',
  },
  {
    title: 'Econometria & Estatística dobrou de participação relativa',
    tone: 'amber' as const,
    text: 'Passou de 12/70 itens específicos em 2024 (17,1%) para 20/60 pontos no Perfil 2 (33,3%). Junto com Macroeconomia (20/60), concentra 2/3 da Específica — que também é o 1º critério técnico de desempate (item 16.1, b).',
  },
  {
    title: 'Língua Inglesa entrou valendo 8 de 30 pontos nos Conhecimentos Gerais',
    tone: 'blue' as const,
    text: 'Não existia em 2024. Sem ir bem em Inglês, fica muito difícil cumprir o corte mínimo de 15/30 no Módulo I e ainda mais difícil ficar entre os 30 da objetiva.',
  },
  {
    title: 'Discursiva virou 2 questões técnicas específicas (máx. 30 linhas cada)',
    tone: 'amber' as const,
    text: 'Saiu a dissertação genérica de atualidades (P3 de 40 linhas) e a peça longa (P4 de 80 linhas). Agora são 2 questões técnicas de até 20 pontos cada (somando 40 pts), exigindo nota mínima de 10,00 pts EM CADA UMA (reprova quem fizer menos de 10 em uma delas).',
  },
  {
    title: 'Nova etapa classificatória: Avaliação de Títulos (até 10 pontos)',
    tone: 'blue' as const,
    text: 'Não pontuava em 2024 no formato de 200 pts. Agora vale até 10 pts em 140: Doutorado (5,0) OU Mestrado (3,0) OU Pós ≥ 360h (1,0) + até 5,0 pts por experiência na área (1,0/ano completo após graduação). Além disso há SVP e PROCAP (92h em 12 dias).',
  },
];

export const EDITAL_2026_EXAM_RULES = {
  maxTotalPoints: 140,
  objetiva: {
    totalQuestions: 90,
    totalPoints: 90,
    duration: '5 horas (8h às 13h, portões fecham 7h30)',
    options: '5 alternativas (A–E), 1 correta, sem desconto negativo por erro',
    minimumGerais: 15,
    minimumEspecificas: 30,
    minimumRule: 'Obrigatório acertar cumulativamente ≥ 15/30 em Gerais E ≥ 30/60 em Específicas (item 10.11).',
  },
  discursiva: {
    questionsCount: 2,
    maxLinesEach: 30,
    pointsEach: 20,
    totalPoints: 40,
    duration: '4 horas (16h às 20h, portões fecham 15h30)',
    scope: 'Apenas Conhecimentos Específicos do Perfil (Anexo I)',
    minimumEach: 10,
    minimumRule: 'Eliminatório individual: nota < 10,00 pontos em QUALQUER uma das 2 questões elimina o candidato (item 11.9).',
    cutoffPerfil2: '30 corrigidas na AC · 30 PcD · 30 PPP · 30 Indígenas · 30 Quilombolas (+ equalização de gênero ≥ 50% feminino, item 11.10.1).',
  },
  titulos: {
    maxPoints: 10,
    academicCap: 5,
    experienceCap: 5,
    academicItems: [
      { label: 'Doutorado (Stricto Sensu)', points: 5 },
      { label: 'Mestrado (Stricto Sensu)', points: 3 },
      { label: 'Pós-Graduação Lato Sensu (≥ 360h)', points: 1 },
    ],
    academicNote: 'Não acumula títulos acadêmicos entre si (considera apenas o de maior grau). Experiência: 1,0 pt por ano completo na área após graduação (estágio/monitoria/bolsa não contam).',
  },
  outrasEtapas: [
    'IV — Sindicância da Vida Pregressa (Deseg/BCB): apenas convocados ao PROCAP; exige declarar todos os endereços dos últimos 5 anos na FIC.',
    'V — Programa de Capacitação (PROCAP): 92 horas ao longo de 12 dias consecutivos (aulas majoritariamente online assíncronas + prova presencial de 4h em BSB, RJ ou SP); 1ª edição para os 100 classificados.',
  ],
  desempate: [
    '1º Idade igual ou superior a 60 anos (Estatuto do Idoso)',
    '2º Maior nota na Prova Objetiva de Conhecimentos Específicos (60 pts)',
    '3º Maior número de acertos na Prova Objetiva de Conhecimentos Gerais (30 pts)',
    '4º Maior nota na Prova Discursiva (40 pts)',
    '5º Exercício efetivo da função de jurado (comprovado no ato da inscrição)',
    '6º Candidato mais velho',
  ],
  diaDeProvaAlertas: [
    'Permanência mínima obrigatória de 3 horas em cada turno; só leva o caderno de questões ao final ou nos últimos 30 minutos.',
    'Obrigatório: caneta esferográfica azul ou preta fabricada em material transparente + documento oficial original com foto (digital aceito somente direto no app oficial, sem print).',
    'Proibido qualquer relógio, carteira, óculos escuros, boné, lápis/lapiseira, corretivo, borracha e eletrônicos (devem ficar no envelope lacrado embaixo da carteira e só abrir após sair do prédio).',
  ],
};

export const PERFIL_2_SYLLABUS: Edital2026SyllabusEntry[] = [
  // ==================== MÓDULO I - CONHECIMENTOS GERAIS ====================
  {
    id: 'e26-pt-1',
    modulo: 'I',
    subjectKey: 'portugues',
    subjectTitle: 'Língua Portuguesa (10 questões)',
    itemCode: '1–2',
    title: 'Compreensão, Interpretação e Tipos/Gêneros Textuais',
    officialText:
      '1. Compreensão e interpretação de textos de gêneros variados. 2 Reconhecimento de tipos e gêneros textuais.',
    status2024: 'base_2024',
    note: 'Mesmo texto do edital de 2024, agora com peso FGV: foco pesado em inferência lógica, tese, pressupostos e perguntas "EXCETO".',
    linkedTopicId: 'pt-1',
    linkedSubjectId: 'portugues',
  },
  {
    id: 'e26-pt-2',
    modulo: 'I',
    subjectKey: 'portugues',
    subjectTitle: 'Língua Portuguesa (10 questões)',
    itemCode: '3–4',
    title: 'Ortografia Oficial e Mecanismos de Coesão Textual',
    officialText:
      '3 Domínio da ortografia oficial. 4 Domínio dos mecanismos de coesão textual. 4.1 Emprego de elementos de referenciação, substituição e repetição, de conectores e de outros elementos de sequenciação textual. 4.2 Emprego de tempos e modos verbais.',
    status2024: 'base_2024',
    note: 'Na FGV, atenção especial ao valor semântico exato de conectores ("conquanto", "posto que", "à medida que" vs. "na medida em que") e ambiguidade referencial.',
    linkedTopicId: 'pt-2',
    linkedSubjectId: 'portugues',
  },
  {
    id: 'e26-pt-3',
    modulo: 'I',
    subjectKey: 'portugues',
    subjectTitle: 'Língua Portuguesa (10 questões)',
    itemCode: '5',
    title: 'Estrutura Morfossintática, Pontuação, Concordância, Regência e Crase',
    officialText:
      '5 Domínio da estrutura morfossintática do período. 5.1 Emprego das classes de palavras. 5.2 Relações de coordenação entre orações e entre termos da oração. 5.3 Relações de subordinação entre orações e entre termos da oração. 5.4 Emprego dos sinais de pontuação. 5.5 Concordância verbal e nominal. 5.6 Regência verbal e nominal. 5.7 Emprego do sinal indicativo de crase. 5.8 Colocação dos pronomes átonos.',
    status2024: 'base_2024',
    note: 'Foco FGV na mudança de sentido causada por vírgulas, paralelismo sintático, voz passiva e regência com pronomes relativos.',
    linkedTopicId: 'pt-3',
    linkedSubjectId: 'portugues',
  },
  {
    id: 'e26-pt-4',
    modulo: 'I',
    subjectKey: 'portugues',
    subjectTitle: 'Língua Portuguesa (10 questões)',
    itemCode: '6',
    title: 'Reescrita de Frases, Significação e Reorganização Textual',
    officialText:
      '6 Reescrita de frases e parágrafos do texto. 6.1 Significação das palavras. 6.2 Substituição de palavras ou de trechos de texto. 6.3 Reorganização da estrutura de orações e de períodos do texto. 6.4 Reescrita de textos de diferentes gêneros e níveis de formalidade.',
    status2024: 'base_2024',
    note: 'Principal tema eliminatório da FGV em nível superior: paráfrases criativas, nominalizações e manutenção simultânea de gramática e sentido.',
    linkedTopicId: 'pt-4',
    linkedSubjectId: 'portugues',
  },
  {
    id: 'e26-en-1',
    modulo: 'I',
    subjectKey: 'ingles',
    subjectTitle: 'Língua Inglesa (8 questões)',
    itemCode: '1.1–1.4',
    title: 'Compreensão, Vocabulário Gramatical e Inferências em Língua Inglesa',
    officialText:
      '1. Compreensão e interpretação de textos em língua inglesa. 1.1. Vocabulário e estruturas gramaticais relevantes à construção dos sentidos do texto. 1.2. Identificação de ideias principais e secundárias. 1.3. Identificação de informações explícitas e implícitas e realização de inferências. 1.4. Relações entre informações e ideias apresentadas em um mesmo texto ou em textos distintos.',
    status2024: 'novo_2026',
    note: 'NOVIDADE ABSOLUTA (não existia em 2024!). Vale 8 questões (= 26,7% do Módulo I). Na FGV, espere textos econômicos/financeiros internacionais (IMF, BIS, Fed, ECB, The Economist) com perguntas de vocabulário contextual, conectivos (however, whereas, notwithstanding) e comparação entre dois textos.',
    linkedTopicId: 'en-1',
    linkedSubjectId: 'ingles',
  },
  {
    id: 'e26-rlm-1',
    modulo: 'I',
    subjectKey: 'rlm',
    subjectTitle: 'Raciocínio Lógico Matemático (6 questões)',
    itemCode: 'RLM-1',
    title: 'Lógica Proposicional, Quantificadores, Conjuntos e Diagramas',
    officialText:
      'Lógica: proposições, conectivos, equivalências lógicas, quantificadores e predicados. Conjuntos e suas operações, diagramas.',
    status2024: 'ampliado',
    note: 'Zerada pelo Cebraspe em 2024, agora volta como ponto clássico da FGV: De Morgan, equivalência da condicional, negação de "Todo/Algum/Nenhum" e diagramas lógicos.',
    linkedTopicId: 'rlm-1',
    linkedSubjectId: 'rlm',
  },
  {
    id: 'e26-rlm-2',
    modulo: 'I',
    subjectKey: 'rlm',
    subjectTitle: 'Raciocínio Lógico Matemático (6 questões)',
    itemCode: 'RLM-2',
    title: 'Raciocínio Lógico-Matemático, Matrizes, Gráficos, Contagem e Probabilidade',
    officialText:
      'Números inteiros, racionais e reais e suas operações, porcentagem e juros. Proporcionalidade direta e inversa. Medidas de comprimento, área, volume, massa e tempo. Estrutura lógica de relações arbitrárias entre pessoas, lugares, objetos ou eventos fictícios; dedução de novas informações das relações fornecidas e avaliação das condições usadas para estabelecer a estrutura daquelas relações. Compreensão e análise da lógica de uma situação (raciocínio verbal, matemático, sequencial, orientação espacial e temporal, formação de conceitos, discriminação de elementos). Compreensão de dados apresentados em gráficos e tabelas. Raciocínio lógico envolvendo problemas aritméticos, geométricos e matriciais. Problemas de contagem e noções de probabilidade.',
    status2024: 'ampliado',
    note: 'Atenção FGV: entraram relações arbitrárias ("verdades e mentiras", associações lógicas em tabela), raciocínio sequencial, problemas matriciais e análise combinatória.',
    linkedTopicId: 'rlm-2',
    linkedSubjectId: 'rlm',
  },
  {
    id: 'e26-rlm-3',
    modulo: 'I',
    subjectKey: 'rlm',
    subjectTitle: 'Raciocínio Lógico Matemático (6 questões)',
    itemCode: 'RLM-3',
    title: 'Geometria Básica, Noções de Estatística e Plano Cartesiano',
    officialText:
      'Geometria básica: ângulos, triângulos, polígonos, distâncias, proporcionalidade, perímetro e área. Noções de estatística: média, moda, mediana e desvio padrão. Plano cartesiano: sistema de coordenadas, distância. Problemas de lógica e raciocínio.',
    status2024: 'novo_2026',
    note: 'NOVO no Auditor vs. 2024: Geometria Básica (Pitágoras, áreas, semelhança de triângulos) e Plano Cartesiano (equação de reta e distância entre pontos)! Note que Estatística inferencial pesada foi concentrada no Módulo II.',
    linkedTopicId: 'rlm-3',
    linkedSubjectId: 'rlm',
  },
  {
    id: 'e26-leg-1',
    modulo: 'I',
    subjectKey: 'legislacao_etica',
    subjectTitle: 'Legislação e Ética (6 questões)',
    itemCode: '1–2',
    title: 'Princípios Éticos, Responsabilidade Funcional e Lei nº 8.112/1990',
    officialText:
      '1. Princípios Éticos da Administração Pública: 1.1 Princípios constitucionais da Administração Pública. 1.2 Moralidade administrativa e interesse público. 1.3 Probidade e integridade. 1.4 Conflito de interesses. 2. Responsabilidade e Regime Funcional do Servidor Público: 2.1 Deveres e vedações. 2.2 Responsabilização administrativa, civil e penal. 2.3 Processo administrativo disciplinar e sanções. 5.3. Lei nº 8.112/1990 e suas alterações.',
    status2024: 'base_2024',
    note: 'Mantém núcleo essencial de 2024 (8.112/90, deveres/proibições/PAD, ética pública e conflito de interesses), removendo organização administrativa/atos/LAI/LGPD explícitos do Módulo I do Perfil 2.',
    linkedTopicId: 'leg-1',
    linkedSubjectId: 'legislacao_etica',
  },
  {
    id: 'e26-leg-2',
    modulo: 'I',
    subjectKey: 'legislacao_etica',
    subjectTitle: 'Legislação e Ética (6 questões)',
    itemCode: '3 & 5.1',
    title: 'Improbidade Administrativa (Lei nº 8.429/1992 reformada pela Lei 14.230/2021)',
    officialText:
      '3. Improbidade Administrativa: 3.1 Atos de improbidade administrativa. 3.2 Responsabilização por atos de improbidade. 3.3 Aplicação da legislação em situações concretas. 5.1 Lei nº 8.429/1992 e suas alterações (Lei de Improbidade Administrativa).',
    status2024: 'base_2024',
    note: 'Foco FGV em casos concretos exigindo dolo específico (sem modalidade culposa) e novas regras de prescrição/acordo de não persecução cível.',
    linkedTopicId: 'leg-2',
    linkedSubjectId: 'legislacao_etica',
  },
  {
    id: 'e26-leg-3',
    modulo: 'I',
    subjectKey: 'legislacao_etica',
    subjectTitle: 'Legislação e Ética (6 questões)',
    itemCode: '4 & 5.2',
    title: 'Responsabilização de Pessoas Jurídicas — Lei Anticorrupção (Lei nº 12.846/2013)',
    officialText:
      '4. Responsabilização de Pessoas Jurídicas por Atos Contra a Administração Pública: 4.1 Responsabilidade objetiva. 4.2 Atos lesivos contra a Administração Pública. 4.3 Acordo de leniência e programas de integridade. 5.2 Lei nº 12.846/2013 e suas alterações (Lei Anticorrupção).',
    status2024: 'novo_2026',
    note: 'NOVO no Edital nº 1/2026! Memorize: responsabilidade objetiva civil e administrativa de PJ (subjetiva apenas para dirigentes/administradores), multa (0,1% a 20% do faturamento bruto), requisitos do acordo de leniência e parâmetros de programa de integridade (compliance).',
    linkedTopicId: 'leg-3',
    linkedSubjectId: 'legislacao_etica',
  },

  // ==================== MÓDULO II - CONHECIMENTOS ESPECÍFICOS (PERFIL 2) ====================
  {
    id: 'e26-mac-1',
    modulo: 'II',
    subjectKey: 'macroeconomia',
    subjectTitle: '1. Macroeconomia (20 questões · Maior Peso!)',
    itemCode: 'Macro 1',
    title: 'Contabilidade Nacional, Índices de Preços, Produto Potencial e Hiato',
    officialText:
      '1 Contabilidade nacional e indicadores macroeconômicos. Agregados e identidades básicas das contas nacionais. Índices de preços e indicadores de atividade econômica e do mercado de trabalho. Produto potencial e hiato do produto.',
    status2024: 'ampliado',
    note: 'Agora unificado dentro de Macroeconomia (20 pts): domine identidades (S−I)+(T−G)=NX, deflator vs. IPC (Paasche/Laspeyres), PIB real vs. potencial e estimação do hiato do produto.',
    linkedTopicId: 'mac-contab',
    linkedSubjectId: 'macroeconomia',
  },
  {
    id: 'e26-mac-2',
    modulo: 'II',
    subjectKey: 'macroeconomia',
    subjectTitle: '1. Macroeconomia (20 questões · Maior Peso!)',
    itemCode: 'Macro 2',
    title: 'Modelos Macroeconômicos, Solow, Ramsey e Escolha Intertemporal',
    officialText:
      '2 Principais modelos macroeconômicos: modelo clássico, modelos novo-keynesianos, modelo IS-LM, modelos de oferta e demanda agregadas; modelos de crescimento (Solow e Ramsey); modelos de escolha intertemporal (consumo, investimento, gastos do governo e conta corrente).',
    status2024: 'ampliado',
    note: 'Atenção à novidade explícita: Modelo de Crescimento de RAMSEY (Cass-Koopmans — otimização intertemporal da poupança vs. taxa fixa de Solow + Regra de Keynes-Ramsey e eficiência dinâmica), além de Solow, IS-LM e DA/OA.',
    linkedTopicId: 'mac-1',
    linkedSubjectId: 'macroeconomia',
  },
  {
    id: 'e26-mac-3',
    modulo: 'II',
    subjectKey: 'macroeconomia',
    subjectTitle: '1. Macroeconomia (20 questões · Maior Peso!)',
    itemCode: 'Macro 3',
    title: 'Política Monetária: Regras vs. Discricionariedade, Regra de Taylor e Metas',
    officialText:
      '3 Política monetária: regras versus discricionariedade; credibilidade e inconsistência temporal da política monetária; regra de Taylor, políticas convencionais e não convencionais; objetivos e instrumentos; canais de transmissão da política monetária; regimes de metas para a inflação.',
    status2024: 'base_2024',
    note: 'Tema coração do BCB para objetiva e discursiva: Princípio de Taylor, viés inflacionário (Kydland-Prescott / Barro-Gordon), QE / forward guidance e 5 canais de transmissão.',
    linkedTopicId: 'mac-2',
    linkedSubjectId: 'macroeconomia',
  },
  {
    id: 'e26-mac-4',
    modulo: 'II',
    subjectKey: 'macroeconomia',
    subjectTitle: '1. Macroeconomia (20 questões · Maior Peso!)',
    itemCode: 'Macro 4',
    title: 'Política Fiscal, Sustentabilidade da Dívida e Dominância Fiscal',
    officialText:
      '4 Política fiscal. Restrição orçamentária do governo. Déficit e dívida pública. Resultado primário e resultado nominal. Multiplicadores fiscais. Dinâmica e sustentabilidade da dívida pública. Interação entre as políticas fiscal e monetária. Dominância fiscal.',
    status2024: 'ampliado',
    note: 'Destaque forte em 2026/27 para INTERAÇÃO FISCAL-MONETÁRIA e DOMINÂNCIA FISCAL (Sargent-Wallace / Teoria Fiscal do Nível de Preços, quando alta de juros eleva serviço da dívida e pode paradoxalmente gerar inflação).',
    linkedTopicId: 'mac-4',
    linkedSubjectId: 'macroeconomia',
  },
  {
    id: 'e26-mac-5',
    modulo: 'II',
    subjectKey: 'macroeconomia',
    subjectTitle: '1. Macroeconomia (20 questões · Maior Peso!)',
    itemCode: 'Macro 5',
    title: 'Economia Aberta: Mundell-Fleming, Paridades de Juros e Exchange Rate Pass-Through',
    officialText:
      '5 Macroeconomia de economias abertas. Mercados de bens e financeiros em economias abertas. Balanço de pagamentos e contas externas. Modelo Mundell-Fleming. Paridades coberta e descoberta de taxas de juros. Regimes cambiais e taxas de câmbio nominal, real e de equilíbrio; termos de troca. Paridade de poder de compra. Taxa de câmbio real e transmissão cambial para a inflação (exchange rate pass-through).',
    status2024: 'ampliado',
    note: 'Além de Mundell-Fleming e UIP/CIP/PPC, ganhou destaque explícito "exchange rate pass-through" (repasse cambial para preços ao produtor e IPCA sob credibilidade/hiato).',
    linkedTopicId: 'mac-5',
    linkedSubjectId: 'macroeconomia',
  },
  {
    id: 'e26-mac-6',
    modulo: 'II',
    subjectKey: 'macroeconomia',
    subjectTitle: '1. Macroeconomia (20 questões · Maior Peso!)',
    itemCode: 'Macro 6–8',
    title: 'Curva de Phillips, Ciclos Econômicos Reais (RBC), Mercado de Trabalho e NAIRU',
    officialText:
      '6 Curva de Phillips e suas diferentes formulações, expectativas racionais e inflação. 7 Teoria dos ciclos econômicos reais. 8 Mercado de trabalho - determinação dos salários nos modelos clássico e novo-keynesiano e taxa natural de desemprego. Taxa de desemprego não aceleradora da inflação (NAIRU).',
    status2024: 'base_2024',
    note: 'Compare Phillips Tradicional vs. Aceleracionista vs. Novo-Keynesiana (Calvo pricing), RBC (choques tecnológicos, neutralidade monetária) e salários de eficiência/NAIRU.',
    linkedTopicId: 'mac-6',
    linkedSubjectId: 'macroeconomia',
  },
  {
    id: 'e26-mic-1',
    modulo: 'II',
    subjectKey: 'microeconomia',
    subjectTitle: '2. Microeconomia (10 questões)',
    itemCode: 'Micro 1',
    title: 'Teoria do Consumidor e Teoria da Firma',
    officialText: '1 Teoria do consumidor. Teoria da firma.',
    status2024: 'base_2024',
    note: 'Dualidade (Hicksiana/Marshalliana, Slutsky, Roy, Shephard, utilidades Cobb-Douglas/Leontief/CES) + produção, custos (curto/longo prazo), lucros e maximização.',
    linkedTopicId: 'mic-1',
    linkedSubjectId: 'microeconomia',
  },
  {
    id: 'e26-mic-2',
    modulo: 'II',
    subjectKey: 'microeconomia',
    subjectTitle: '2. Microeconomia (10 questões)',
    itemCode: 'Micro 2–3',
    title: 'Competição Imperfeita (Cournot e Bertrand), Teoria dos Jogos e Leilões',
    officialText:
      '2 Modelos de competição imperfeita. Monopólio, concorrência monopolística e oligopólio. Modelos de Cournot e Bertrand. 3 Teoria dos jogos e leilões. Equilíbrio de Nash.',
    status2024: 'base_2024',
    note: 'Treine contas rápidas de Cournot, Bertrand (com e sem diferenciação/assimetria de custo), equilíbrio de Nash em estratégias mistas e leilões (Equivalência de Receitas, leilão de 1º vs. 2º preço de Vickrey).',
    linkedTopicId: 'mic-2',
    linkedSubjectId: 'microeconomia',
  },
  {
    id: 'e26-mic-3',
    modulo: 'II',
    subjectKey: 'microeconomia',
    subjectTitle: '2. Microeconomia (10 questões)',
    itemCode: 'Micro 4',
    title: 'Falhas de Mercado: Informação Assimétrica, Externalidades e Bens Públicos',
    officialText:
      '4 Falhas de mercado: informação assimétrica, seleção adversa e risco moral (moral hazard). Externalidades e bens públicos.',
    status2024: 'base_2024',
    note: 'Principal-agente, seleção adversa vs. risco moral, sinalização de Spence, Pigou vs. Teorema de Coase e condição de Samuelson para bens públicos.',
    linkedTopicId: 'mic-3',
    linkedSubjectId: 'microeconomia',
  },
  {
    id: 'e26-mic-4',
    modulo: 'II',
    subjectKey: 'microeconomia',
    subjectTitle: '2. Microeconomia (10 questões)',
    itemCode: 'Micro 5–6',
    title: 'Equilíbrio Geral, Lei de Walras, Teoremas do Bem-Estar e Bem-Estar Social',
    officialText:
      '5 Equilíbrio geral, lei de Walras e eficiência de Pareto. Teoremas fundamentais da economia do bem-estar. 6 Bem-estar social.',
    status2024: 'ampliado',
    note: 'Além de Caixa de Edgeworth, Lei de Walras e 1º/2º Teoremas do Bem-Estar, o item 6 pede Funções de Bem-Estar Social (Utilitarista/Bentham, Rawlsiana, Teorema da Impossibilidade de Arrow).',
    linkedTopicId: 'mic-4',
    linkedSubjectId: 'microeconomia',
  },
  {
    id: 'e26-fin-1',
    modulo: 'II',
    subjectKey: 'financas',
    subjectTitle: '3. Finanças (10 questões)',
    itemCode: 'Fin 1–4',
    title: 'Instrumentos Financeiros, Eficiência de Mercado, Carteiras e CAPM/APT',
    officialText:
      '1. Instrumentos e operações dos mercados financeiros e de capitais (títulos públicos/privados, securitização, compromissadas, ações, fundos, futuros, termo, swaps, opções, derivativos de crédito...). 2. Eficiência dos mercados financeiros (fraca, semiforte, forte; arbitragem e limites; finanças comportamentais). 3. Teoria de carteiras (média-variância, fronteira eficiente, ativo livre de risco). 4. Precificação de ativos financeiros (CAPM, beta, APT e modelos multifatoriais).',
    status2024: 'ampliado',
    note: 'Unifica instrumentos, HME + finanças comportamentais (agora aqui), Markowitz/CML e CAPM/APT. Destaque FGV para "derivativos de crédito" e "limites à arbitragem".',
    linkedTopicId: 'fin-4',
    linkedSubjectId: 'financas',
  },
  {
    id: 'e26-fin-2',
    modulo: 'II',
    subjectKey: 'financas',
    subjectTitle: '3. Finanças (10 questões)',
    itemCode: 'Fin 5–7',
    title: 'ETTJ, Renda Fixa (Duration/Convexidade) e Gestão de Risco (VaR e ES)',
    officialText:
      '5. Estrutura a termo das taxas de juros (teorias, spot e forward, inclinação, prêmio de prazo, expectativas de política monetária). 6. Mercado de renda fixa (precificação, marcação a mercado, duration e convexidade). 7. Risco nos mercados financeiros (volatilidade, mercado, crédito e liquidez, VaR, Expected Shortfall, stress test e cenários).',
    status2024: 'base_2024',
    note: 'Contas certas na FGV: calcular taxa forward implícita, Duration Modificada ($D_{Mac}/(1+y)$), ajuste de convexidade e comparar VaR vs. Expected Shortfall.',
    linkedTopicId: 'fin-6',
    linkedSubjectId: 'financas',
  },
  {
    id: 'e26-fin-3',
    modulo: 'II',
    subjectKey: 'financas',
    subjectTitle: '3. Finanças (10 questões)',
    itemCode: 'Fin 8',
    title: 'NOVO — Intermediação Financeira, Spread Bancário, Racionamento e Acelerador Financeiro',
    officialText:
      '8. Intermediação financeira e mercado de crédito: funções econômicas da intermediação financeira e alocação de recursos; oferta e demanda de crédito; condições de financiamento e custo do crédito; spread bancário, conceito, componentes e determinantes econômicos; assimetria de informações, seleção adversa e risco moral; racionamento de crédito, garantias e restrições financeiras; concorrência e concentração bancária; canal de crédito da política monetária; canal de empréstimos bancários e canal do balanço patrimonial; acelerador financeiro e efeitos das condições de crédito sobre consumo, investimento e atividade econômica.',
    status2024: 'novo_2026',
    note: 'NOVO item estratégico de BCB! Estude Stiglitz-Weiss (racionamento de crédito), Bernanke-Gertler (acelerador financeiro / canal amplo de crédito / patrimônio líquido dos tomadores) e decomposição do spread bancário (inadimplência, custos administrativos, compulsórios/FGC, tributos e margem líquida).',
    linkedTopicId: 'fin-8',
    linkedSubjectId: 'financas',
  },
  {
    id: 'e26-fin-4',
    modulo: 'II',
    subjectKey: 'financas',
    subjectTitle: '3. Finanças (10 questões)',
    itemCode: 'Fin 9',
    title: 'NOVO — Mercados Financeiros Internacionais, Fluxos de Capitais e Contágio',
    officialText:
      '9. Mercados financeiros internacionais: mercado de câmbio e formação da taxa de câmbio; fluxos internacionais de capitais; investimentos de portfólio e investimento direto; paridade coberta e descoberta da taxa de juros; diferenciais de juros e prêmios de risco; alocação internacional de recursos; integração dos mercados financeiros; condições financeiras globais; volatilidade dos fluxos de capitais, crises financeiras internacionais e contágio.',
    status2024: 'novo_2026',
    note: 'NOVO item! Ciclo financeiro global (Hélène Rey — dilema vs. trilema), sudden stops de capital, carry trade, desvios da paridade coberta (CIP deviations) e canais de contágio financeiro internacional.',
    linkedTopicId: 'fin-9',
    linkedSubjectId: 'financas',
  },
  {
    id: 'e26-fin-5',
    modulo: 'II',
    subjectKey: 'financas',
    subjectTitle: '3. Finanças (10 questões)',
    itemCode: 'Fin 10',
    title: 'NOVO — Inovação Digital: Fintechs, Open Finance, Cripto, Stablecoins e Drex',
    officialText:
      '10. Inovação e transformação digital nos mercados financeiros: fintechs, instituições de pagamento e plataformas digitais de intermediação financeira; Open Finance; inovação nos serviços financeiros; ativos digitais, criptoativos, stablecoins e tokenização de ativos; moedas digitais de bancos centrais (CBDCs), incluindo o Drex; efeitos da inovação financeira sobre a concorrência, a inclusão financeira, a intermediação e a transmissão da política monetária.',
    status2024: 'novo_2026',
    note: 'NOVO tema de altíssima probabilidade em objetiva E DISCURSIVA! Domine impacto econômico de Pix, Open Finance (redução de lock-in e seleção adversa), risco de corrida bancária em CBDCs/stablecoins e efeitos sobre a transmissão da Selic.',
    linkedTopicId: 'fin-10',
    linkedSubjectId: 'financas',
  },
  {
    id: 'e26-ee-1',
    modulo: 'II',
    subjectKey: 'estatistica_econometria',
    subjectTitle: '4. Estatística e Econometria (20 questões · Maior Peso!)',
    itemCode: 'Est/Econ 1–3',
    title: 'Probabilidade, Bayes, Teoria Assintótica (LGN/TCL) e Inferência',
    officialText:
      '1 Distribuições de probabilidade, esperança matemática, momentos, esperança condicional e teorema de Bayes. 2 Teoria assintótica. Lei dos grandes números. Teorema Central do Limite. Convergência em probabilidade e em distribuição. 3 Inferência: Estimação pontual e intervalar. Intervalos de confiança; Testes de hipóteses.',
    status2024: 'ampliado',
    note: 'Peso DOBROU na disciplina (20/60)! Atenção especial à convergência em probabilidade vs. em distribuição (Teorema de Slutsky, Método Delta), EMV, Crámer-Rao, poder do teste e p-valor.',
    linkedTopicId: 'ee-1',
    linkedSubjectId: 'estatistica_econometria',
  },
  {
    id: 'e26-ee-2',
    modulo: 'II',
    subjectKey: 'estatistica_econometria',
    subjectTitle: '4. Estatística e Econometria (20 questões · Maior Peso!)',
    itemCode: 'Est/Econ 4',
    title: 'Econometria Clássica, MQO, Problemas, MQG/GLS, VI e MQ2E (2SLS)',
    officialText:
      '4 Econometria. Regressão simples e múltipla: estimação por mínimos quadrados ordinários e inferência. Pressupostos do modelo clássico de regressão linear e problemas de estimação e inferência: heterocedasticidade, autocorrelação, multicolinearidade e endogeneidade. Estimação por outros métodos: mínimos quadrados generalizados, variáveis instrumentais, mínimos quadrados de dois estágios.',
    status2024: 'ampliado',
    note: 'Núcleo pesadíssimo da FGV: viés de variável omitida, erros-padrão robustos (White/Newey-West), condições de relevância e exogeneidade de instrumento em VI/2SLS e estimador de Wald.',
    linkedTopicId: 'ee-3',
    linkedSubjectId: 'estatistica_econometria',
  },
  {
    id: 'e26-ee-3',
    modulo: 'II',
    subjectKey: 'estatistica_econometria',
    subjectTitle: '4. Estatística e Econometria (20 questões · Maior Peso!)',
    itemCode: 'Est/Econ 5',
    title: 'Econometria de Dados em Painel: Efeitos Fixos, Aleatórios e Hausman',
    officialText:
      '5 Econometria de dados em painel: modelos de efeitos fixos e aleatórios. Testes de especificação e seleção de modelos.',
    status2024: 'ampliado',
    note: 'Compare estimador Within (FE), Primeiras Diferenças, Between e GLS (RE), teste de Hausman ($H_0: \\text{Cov}(\\alpha_i, X_{it}) = 0$) e teste de Breusch-Pagan para efeito aleatório.',
    linkedTopicId: 'ee-5',
    linkedSubjectId: 'estatistica_econometria',
  },
  {
    id: 'e26-ee-4',
    modulo: 'II',
    subjectKey: 'estatistica_econometria',
    subjectTitle: '4. Estatística e Econometria (20 questões · Maior Peso!)',
    itemCode: 'Est/Econ 6',
    title: 'Séries Temporais: ARMA/ARIMA, Raiz Unitária, Cointegração, VECM, VAR e Previsão',
    officialText:
      '6 Econometria de séries temporais. Processos estocásticos. Modelos ARMA e ARIMA. Estacionariedade e cointegração. Testes de raiz unitária e modelos de correção de erros (VECM). Modelo autorregressivo vetorial (VAR): estimação, inferência, causalidade de Granger e função de resposta ao impulso. Previsão econométrica e avaliação de previsões.',
    status2024: 'ampliado',
    note: 'Ganhou peso e detalhe explícito em "previsão econométrica e avaliação de previsões" (RMSE, MAE, Teste de Diebold-Mariano, previsão dentro vs. fora da amostra), além de Box-Jenkins (FAC/FACP), ADF/KPSS, Engle-Granger/Johansen/VECM e VAR (Cholesky/Granger).',
    linkedTopicId: 'ee-4',
    linkedSubjectId: 'estatistica_econometria',
  },
];

export const OTHER_PROFILES_SUMMARY = [
  {
    code: 'Perfil 1 — Supervisão do SFN (37 vagas · BSB 19 + SP 18)',
    cutoffDiscursiva: '60 AC (BSB) · 55 AC (SP)',
    subjects:
      'Gerais (30): Português (10), Inglês (8), RLM (6), Legislação e Ética (6). Específicos (60): Contabilidade de IFs/COSIF (12), Supervisão do SFN/SPB (12), Direito Adm/Comercial/Empresarial/Penal (20) e Finanças (16).',
    whyDifferent:
      'Tem quase 4× mais vagas que Economia (37 vs. 10), porém exige Direito Comercial/Penal pesado (20 pts) e Contabilidade/COSIF (12 pts), sem Macroeconomia nem Econometria.',
  },
  {
    code: 'Perfil 3 — Inteligência de Dados (38 vagas · BSB 26 + RJ 5 + SP 7)',
    cutoffDiscursiva: '75 AC (BSB) · 75 AC (RJ) · 20 AC (SP)',
    subjects:
      'Gerais (30). Específicos (60): Bancos de Dados/SQL (10), Python/R/Eng. Software (6), ETL/Big Data/Cloud (8), Estatística/Econometria/Inferência Causal (10), BI/Visualização (6), ML/IA/LLM/RAG (8), Governança/LGPD/IA Responsável (6), Inteligência de Decisão (6).',
    whyDifferent:
      'Maior oferta de vagas (38), porém é essencialmente prova de Ciência de Dados, Engenharia de Dados e IA Generativa.',
  },
  {
    code: 'Perfil 4 — Segurança Cibernética (15 vagas · BSB)',
    cutoffDiscursiva: '50 AC (BSB)',
    subjects:
      'Gerais (30). Específicos (60): GAV (8), Red/Blue Team & SOC (8), DevSecOps/IA Segura (8), Cloud/Kubernetes (8), Redes/AD/Zero Trust (8), Criptografia Pós-Quântica/HSM/PAM (8), Arquitetura/Continuidade (6), Governança PPSI (6).',
    whyDifferent: 'Perfil altamente especializado em cibersegurança defensiva, nuvem e infraestrutura crítica.',
  },
];

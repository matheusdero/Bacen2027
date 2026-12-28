import { FormulaItem, PrereqLevel } from '../types';

export type Syllabus2026SubjectId =
  | 'portugues'
  | 'ingles'
  | 'rlm'
  | 'legislacao_etica'
  | 'macroeconomia'
  | 'microeconomia'
  | 'financas'
  | 'estatistica_econometria'
  | 'discursivas_fgv';

export interface Syllabus2026SubjectMeta {
  id: Syllabus2026SubjectId;
  modulo: 'I — Gerais (Básico)' | 'II — Específicos (Perfil 2)' | 'Tarde — Discursiva FGV';
  moduloKey: 'modulo1' | 'modulo2' | 'discursiva';
  name: string;
  shortName: string;
  pointsLabel: string;
  weightNote: string;
  accentColor: string;
}

export interface Syllabus2026Topic {
  id: string;
  subjectId: Syllabus2026SubjectId;
  modulo: 'I' | 'II' | 'Discursiva';
  code: string;
  title: string;
  status2024: 'base_2024' | 'ampliado' | 'novo_2026';
  editalDescription: string;
  level: PrereqLevel;
  estimatedHours: number;
  prerequisites: string[];
  summary: string;
  coreConcepts: string[];
  keyFormulas: FormulaItem[];
  fgvProfile: string;
  fgvTraps: string[];
  studyChecklist: string[];
  relatedFgvQuestionIds: number[];
  relatedFgvDiscursiveIds: string[];
}

export const SYLLABUS_2026_SUBJECTS: Syllabus2026SubjectMeta[] = [
  {
    id: 'portugues',
    modulo: 'I — Gerais (Básico)',
    moduloKey: 'modulo1',
    name: 'Língua Portuguesa',
    shortName: 'Português',
    pointsLabel: '10 pts (Mód. I)',
    weightNote: '1/3 dos Conhecimentos Gerais (A–E de altíssima exigência semântica na FGV).',
    accentColor: '#2563eb',
  },
  {
    id: 'ingles',
    modulo: 'I — Gerais (Básico)',
    moduloKey: 'modulo1',
    name: 'Língua Inglesa',
    shortName: 'Inglês',
    pointsLabel: '8 pts (NOVO)',
    weightNote: 'Novidade do Edital nº 1/2026: interpretação e inferência de textos em inglês.',
    accentColor: '#0ea5e9',
  },
  {
    id: 'rlm',
    modulo: 'I — Gerais (Básico)',
    moduloKey: 'modulo1',
    name: 'Raciocínio Lógico Matemático',
    shortName: 'RLM',
    pointsLabel: '6 pts (Mód. I)',
    weightNote: 'Lógica, matrizes, contagem, geometria básica, plano cartesiano e estatística descritiva.',
    accentColor: '#7c3aed',
  },
  {
    id: 'legislacao_etica',
    modulo: 'I — Gerais (Básico)',
    moduloKey: 'modulo1',
    name: 'Legislação e Ética',
    shortName: 'Leg. & Ética',
    pointsLabel: '6 pts (Mód. I)',
    weightNote: 'Ética pública, 8.112/90, Improbidade (14.230/21) e nova Lei Anticorrupção (12.846/13).',
    accentColor: '#0891b2',
  },
  {
    id: 'macroeconomia',
    modulo: 'II — Específicos (Perfil 2)',
    moduloKey: 'modulo2',
    name: 'Macroeconomia',
    shortName: 'Macroeconomia',
    pointsLabel: '20 pts · Maior Peso',
    weightNote: 'Empata em 1º lugar na prova: 20/60 pts do Módulo II + base forte das Discursivas.',
    accentColor: '#059669',
  },
  {
    id: 'microeconomia',
    modulo: 'II — Específicos (Perfil 2)',
    moduloKey: 'modulo2',
    name: 'Microeconomia',
    shortName: 'Microeconomia',
    pointsLabel: '10 pts (Mód. II)',
    weightNote: 'Consumidor, Firma, Cournot/Bertrand, Jogos/Leilões, Falhas, Equilíbrio Geral e Bem-Estar Social.',
    accentColor: '#d97706',
  },
  {
    id: 'financas',
    modulo: 'II — Específicos (Perfil 2)',
    moduloKey: 'modulo2',
    name: 'Finanças',
    shortName: 'Finanças',
    pointsLabel: '10 pts · 3 Novos Blocos',
    weightNote: 'HME+Comportamental, Carteiras, CAPM/APT, ETTJ/Duration/VaR + Crédito/Spread, Internacional e Drex.',
    accentColor: '#dc2626',
  },
  {
    id: 'estatistica_econometria',
    modulo: 'II — Específicos (Perfil 2)',
    moduloKey: 'modulo2',
    name: 'Estatística e Econometria',
    shortName: 'Estat. & Econ.',
    pointsLabel: '20 pts · Maior Peso',
    weightNote: 'Peso dobrou: 20/60 pts do Módulo II! Assintótica, Bayes, MQO/VI/2SLS, Painel, VAR/VECM e Previsão.',
    accentColor: '#9333ea',
  },
  {
    id: 'discursivas_fgv',
    modulo: 'Tarde — Discursiva FGV',
    moduloKey: 'discursiva',
    name: 'Prova Discursiva FGV (Perfil 2)',
    shortName: 'Discursiva FGV',
    pointsLabel: '40 pts (2 × 20)',
    weightNote: '2 questões de até 30 linhas só sobre o Módulo II ligadas ao cargo (mín. 10 pts em cada).',
    accentColor: '#0f2942',
  },
];

/**
 * Conteúdo programático verticalizado e aulas-guia 100% focadas na Banca FGV
 * e no Edital nº 1/2026 (Auditor — Perfil 2: Política Econômica).
 */
export const SYLLABUS_2026_TOPICS: Syllabus2026Topic[] = [
  // ==================== MÓDULO I — LÍNGUA PORTUGUESA (10 PTS) ====================
  {
    id: 'pt-1',
    subjectId: 'portugues',
    modulo: 'I',
    code: 'Port 1–2',
    title: 'Compreensão, Interpretação e Tipos/Gêneros Textuais',
    status2024: 'base_2024',
    editalDescription:
      '1. Compreensão e interpretação de textos de gêneros variados. 2. Reconhecimento de tipos e gêneros textuais.',
    level: 'Intermediario',
    estimatedHours: 8,
    prerequisites: [
      'Distinção entre inferência válida (implícito sustentado) e extrapolação/redução',
      'Tipologia textual (dissertativo-argumentativo, expositivo, narrativo, injuntivo, descritivo)',
    ],
    summary:
      'Em Língua Portuguesa da FGV, raramente basta localizar uma informação explícita: a banca exige reconhecer tese, pressupostos, subentendidos, ironia e a exata intenção comunicativa do parágrafo ou frase em questão.',
    coreConcepts: [
      'Compreensão (o que está objetivamente dito) vs. Interpretação (inferência logicamente autorizada pelo texto).',
      'Estratégias argumentativas: contra-argumento, concessão, argumento de autoridade, exemplificação e causa/consequência.',
      'Tipologia textual híbrida: texto predominantemente argumentativo com passagens expositivas ou narrativas ilustrativas.',
      'Polissemia e leitura rigorosa de termos restritivos ("sempre", "exclusivamente", "apenas", "jamais") nas alternativas A–E.',
    ],
    keyFormulas: [],
    fgvProfile:
      'Principal filtro do Módulo I na FGV. Questões frequentes de "Assinale a afirmativa que traduz corretamente o sentido...", perguntas negativas ("EXCETO") e cinco alternativas plausíveis onde apenas uma evita extrapolar.',
    fgvTraps: [
      'Alternativa verdadeira segundo seu conhecimento prévio do mundo, mas NÃO sustentada pelo texto-base.',
      'Inversão sutil entre argumento principal e contra-argumento citado pelo autor apenas para ser refutado.',
      'Troca do gênero/tipo predominante pela característica secundária de apenas uma frase isolada.',
    ],
    studyChecklist: [
      'Resolver baterias recentes de Português FGV (RFB, STN, CVM, TCU) analisando por que as 4 erradas falham.',
      'Treinar identificação imediata da tese e da função discursiva de cada parágrafo.',
    ],
    relatedFgvQuestionIds: [1],
    relatedFgvDiscursiveIds: [],
  },
  {
    id: 'pt-2',
    subjectId: 'portugues',
    modulo: 'I',
    code: 'Port 3–4',
    title: 'Ortografia Oficial, Coesão Textual e Semântica de Conectores/Verbos',
    status2024: 'base_2024',
    editalDescription:
      '3. Domínio da ortografia oficial. 4. Domínio dos mecanismos de coesão textual: 4.1 referenciação, substituição, repetição e conectores; 4.2 emprego de tempos e modos verbais.',
    level: 'Intermediario',
    estimatedHours: 7,
    prerequisites: [
      'Valor semântico de conjunções coordenativas e subordinativas adverbiais',
      'Tempos compostos, pretérito perfeito vs. imperfeito vs. mais-que-perfeito e subjuntivo',
    ],
    summary:
      'A FGV explora intensamente o valor lógico dos conectores (concessivo vs. causal vs. proporcional) e as relações de referenciação anafórica/catafórica, além do valor aspectual e modal dos verbos (certeza, hipótese, anterioridade).',
    coreConcepts: [
      'Diferenciação fina: "na medida em que" (causal) vs. "à medida que" (proporcional); "conquanto / posto que / malgrado / não obstante" (concessivos).',
      'Coesão referencial: anáfora (retoma termo anterior), catáfora (antecipa) e dêixis textual ("este" vs. "esse" vs. "aquele").',
      'Emprego modal dos verbos: indicativo (asserção/fato) vs. subjuntivo (hipótese/possibilidade/dúvida) vs. futuro do pretérito (condicionalidade/polidez/incerteza).',
      'Ortografia e acentuação vigentes (Novo Acordo Ortográfico) aplicadas em pares homófonos/parônimos ("por que / porque / por quê / porquê", "a fim de / afim", "senão / se não").',
    ],
    keyFormulas: [],
    fgvProfile:
      'Questões recorrentes pedindo a substituição de "embora", "contudo", "portanto" ou "visto que" sem alteração de sentido, exigindo domínio de orações reduzidas e preposições com valor lógico ("com" concessivo/condicional/causal).',
    fgvTraps: [
      'Confundir "posto que" (concessivo = embora, na norma culta e na FGV) com conector causal.',
      'Tratar conjunção adversativa ("mas", "porém") como sempre intercambiável sintaticamente com concessiva ("embora") — exigem ajustes no modo verbal e na posição da cláusula.',
      'Ambiguidade pronominal em "seu/sua" ou "onde" usado sem referente espacial físico.',
    ],
    studyChecklist: [
      'Revisar tabela completa de conectores (causa, consequência, concessão, condição, proporção, conformidade, finalidade).',
      'Treinar correlação de tempos verbais (pretérito imperfeito do subjuntivo + futuro do pretérito).',
    ],
    relatedFgvQuestionIds: [2],
    relatedFgvDiscursiveIds: [],
  },
  {
    id: 'pt-3',
    subjectId: 'portugues',
    modulo: 'I',
    code: 'Port 5',
    title: 'Morfossintaxe, Pontuação, Concordância, Regência, Crase e Pronomes',
    status2024: 'base_2024',
    editalDescription:
      '5. Domínio da estrutura morfossintática do período: 5.1 classes de palavras; 5.2–5.3 coordenação e subordinação; 5.4 pontuação; 5.5 concordância; 5.6 regência; 5.7 crase; 5.8 colocação pronominal.',
    level: 'Intermediario',
    estimatedHours: 10,
    prerequisites: [
      'Identificação de sujeito posposto/oracional e objeto direto preposicionado',
      'Classificação do "que" (relativo, integrante, causal) e do "se" (apassivador vs. indeterminação)',
    ],
    summary:
      'A morfossintaxe na FGV une forma e sentido: a presença ou retirada de uma vírgula em orações adjetivas muda o referente semântico (explicativa vs. restritiva); verbos impessoais ("haver", "fazer") e voz passiva sintética definem concordância.',
    coreConcepts: [
      'Sintaxe da vírgula: proibição absoluta entre sujeito e verbo (ou verbo e complemento); vírgula obrigatória para adjunto adverbial deslocado longo e oração explicativa.',
      '"Se" apassivador (VTD + se + sujeito paciente -> verbo concorda) vs. "se" índice de indeterminação (VTI/VI/VL + se -> verbo estritamente no singular).',
      'Regência com pronomes relativos: "cujo" (sem artigo depois), "a que / de que / em que / com o qual / onde" exigindo preposição ditada pelo verbo subordinado.',
      'Crase e paralelismo: crase obrigatória, proibida e facultativa, além da exigência de repetição ou omissão simétrica do artigo em enumerações.',
    ],
    keyFormulas: [],
    fgvProfile:
      'A FGV raramente pergunta nomenclatura sintática pura; ela apresenta 5 frases similares e pergunta qual mantém correção gramatical, coerência ou o mesmo valor semântico de uma vírgula ou crase.',
    fgvTraps: [
      'Fazer concordar verbo com expressão partitiva/preposicionada em vez do núcleo ou ignorar que "Haver = existir" é impessoal.',
      'Esquecer preposição antes de "que" em orações adjetivas ("o cenário que nos referimos" -> ERRADO; "a que nos referimos").',
      'Usar próclise após vírgula/pausa ou ênclise após advérbio/pronome negativo/subordinativa.',
    ],
    studyChecklist: [
      'Dominar partícula "se" (VTD vs. VTI) em voz passiva sintética vs. indeterminação.',
      'Treinar identificação da classe morfológica por função contextual ("o saber", "bastante", "meio", "só", "que", "se").',
    ],
    relatedFgvQuestionIds: [],
    relatedFgvDiscursiveIds: [],
  },
  {
    id: 'pt-4',
    subjectId: 'portugues',
    modulo: 'I',
    code: 'Port 6',
    title: 'Reescrita de Frases, Nominalização e Reorganização Textual',
    status2024: 'base_2024',
    editalDescription:
      '6. Reescrita de frases e parágrafos: 6.1 significação das palavras; 6.2 substituição; 6.3 reorganização estrutural; 6.4 gêneros e níveis de formalidade.',
    level: 'Avancado',
    estimatedHours: 8,
    prerequisites: [
      'Domínio integrado de pontuação, regência, crase e conectores',
      'Conversão voz ativa <-> passiva e oração desenvolvida <-> reduzida / sintagma nominal',
    ],
    summary:
      'É o tipo de questão mais seletivo da FGV em concursos de auditoria: reescrever um período inteiro trocando verbos por substantivos abstratos (nominalização), invertendo a ordem ou condensando orações sem perder a correção gramatical nem alterar o sentido original.',
    coreConcepts: [
      'Nominalização mantendo a regência do termo abstrato ("decidiu reduzir" -> "decisão de redução", preservando objeto/agente).',
      'Conversão entre voz ativa e passiva analítica/sintética sem perder ou trocar o agente da passiva.',
      'Inversão de causa e consequência: trocar "Porque A, B" por "A fim de / De modo que / Logo B" mantendo a direção lógica exata.',
      'Adequação ao nível de formalidade e concisão (eliminação de pleonasmos, ambiguidades e redundâncias sem perda informacional).',
    ],
    keyFormulas: [],
    fgvProfile:
      'Marca registrada da FGV em provas recentes: 2 a 4 itens de reescrita seguidos num mesmo texto, testando simultaneamente gramática normativa, paralelos e equivalência semântica.',
    fgvTraps: [
      'Mudar o tempo/modo verbal (de fato comprovado para mera hipótese) durante a paráfrase.',
      'Inverter causa e efeito ao substituir um conector por outro de direção oposta.',
      'Criar erro discreto de crase, paralelismo ou regência dentro da alternativa semanticamente mais sedutora.',
    ],
    studyChecklist: [
      'Resolver questões FGV 2024–2026 específicas de "reescritura sem perda de sentido e com correção gramatical".',
      'Sempre conferir dois critérios em ordem: (1) sentido lógico intacto? (2) gramática 100% correta?',
    ],
    relatedFgvQuestionIds: [3],
    relatedFgvDiscursiveIds: [],
  },

  // ==================== MÓDULO I — LÍNGUA INGLESA (8 PTS · NOVO 2026/27) ====================
  {
    id: 'en-1',
    subjectId: 'ingles',
    modulo: 'I',
    code: 'Ing 1.1–1.2',
    title: 'Compreensão em Inglês, Ideia Principal e Vocabulário Econômico-Financeiro',
    status2024: 'novo_2026',
    editalDescription:
      '1. Compreensão e interpretação de textos em língua inglesa. 1.1. Vocabulário e estruturas gramaticais relevantes à construção dos sentidos. 1.2. Ideias principais e secundárias.',
    level: 'Intermediario',
    estimatedHours: 8,
    prerequisites: [
      'Leitura fluida de textos jornalísticos e relatórios técnicos (FMI, BIS, Fed, ECB, The Economist)',
      'Vocabulário de política econômica e finanças (tightening, easing, tailwinds, headwinds, leverage, anchor)',
    ],
    summary:
      'Novidade absoluta do Edital nº 1/2026 (não existia em 2024!) com peso altíssimo no Módulo I: 8 de 30 questões (26,7% da P1). A FGV utiliza textos autênticos recentes de publicações econômicas e institucionais cobrando sentido contextual de expressões idiomáticas, falsos cognatos e síntese da ideia central.',
    coreConcepts: [
      'Mapeamento tópico-frasal: distinguir tese do texto (main idea) de exemplos, dados históricos ou concessões secundárias.',
      'Semântica contextual de termos econômicos e phrasal verbs ("pass through", "crowd out", "rein in", "taper", "stem from", "weigh on").',
      'Falsos cognatos clássicos ("actually", "pretend", "policy vs. politics", "commodities", "eventually", "assume", "resilient").',
      'Modal verbs em análise institucional: "may / might" (possibilidade), "must" (obrigação/dedução forte), "should" (recomendação), "ought to".',
    ],
    keyFormulas: [],
    fgvProfile:
      'Inglês na FGV raramente pergunta regra gramatical isolada: o foco é semântica e interpretação rigorosa aplicada ao vocabulário de economia/políticas públicas, com alternativas muitas vezes em português ou inglês.',
    fgvTraps: [
      'Traduzir literalmente falsos cognatos ou expressões metafóricas de imprensa econômica ("hawkish", "dovish", "soft landing", "sticky inflation").',
      'Confundir um argumento atribuído pelo texto a críticos/outros autores com a conclusão defendida pelo próprio texto.',
      'Escolher alternativa que resume apenas o segundo parágrafo quando a pergunta pede o propósito global do texto.',
    ],
    studyChecklist: [
      'Ler semanalmente sumários do BIS, IMF World Economic Outlook e discursos do Fed/ECB mapeando vocabulário econômico.',
      'Montar glossário pessoal de phrasal verbs e falsos cognatos cobrados pela FGV (RFB/CVM/STN).',
    ],
    relatedFgvQuestionIds: [],
    relatedFgvDiscursiveIds: [],
  },
  {
    id: 'en-2',
    subjectId: 'ingles',
    modulo: 'I',
    code: 'Ing 1.3–1.4',
    title: 'Inferências Implícitas, Conectores Lógicos e Relação Entre Textos',
    status2024: 'novo_2026',
    editalDescription:
      '1.3. Identificação de informações explícitas e implícitas e realização de inferências. 1.4. Relações entre informações e ideias apresentadas em um mesmo texto ou em textos distintos.',
    level: 'Intermediario',
    estimatedHours: 7,
    prerequisites: [
      'Domínio de linking words e marcadores discursivos em inglês',
      'Referenciação pronominal (it, they, which, such, former/latter, whereby)',
    ],
    summary:
      'O subitem 1.4 explicita comparação entre dois textos ou seções distintas: identificar onde há convergência, complementação, contraponto ou mudança de escopo, além de resolver questões baseadas em conectivos concessivos/adversativos sofisticados.',
    coreConcepts: [
      'Conectores de contraste/concessão chave: "notwithstanding", "albeit", "whereas", "while", "even though", "nonetheless", "conversely".',
      'Conectores causais e condicionais: "thereby", "thus", "hence", "provided that", "unless", "on the grounds that", "owing to".',
      'Referenciação intertextual e "the former" (o primeiro) vs. "the latter" (o segundo citado).',
      'Análise cruzada Texto I × Texto II: identificar premissas compartilhadas, divergências empíricas ou enfoques complementares.',
    ],
    keyFormulas: [],
    fgvProfile:
      'Questões típicas da FGV pedem o equivalente exato de uma palavra sublinhada ("albeit", "stemming from", "albeit") ou afirmam como os Textos 1 e 2 dialogam entre si.',
    fgvTraps: [
      'Inverter "the former" com "the latter" na leitura rápida sob pressão de tempo.',
      'Tratar "while" ou "as" apenas como temporais quando no parágrafo exercem função concessiva ("embora") ou causal ("visto que").',
      'Inferir conclusão exagerada quando o texto inglês usou mitigadores cautelosos ("tends to", "arguably", "to some extent").',
    ],
    studyChecklist: [
      'Praticar questões FGV de comparação intertextual em inglês e substituição de conectores.',
      'Garantir meta mínima de 6–7 acertos em Inglês para folga no mínimo de 15/30 do Módulo I.',
    ],
    relatedFgvQuestionIds: [],
    relatedFgvDiscursiveIds: [],
  },

  // ==================== MÓDULO I — RACIOCÍNIO LÓGICO MATEMÁTICO (6 PTS) ====================
  {
    id: 'rlm-1',
    subjectId: 'rlm',
    modulo: 'I',
    code: 'RLM 1',
    title: 'Lógica Proposicional, Equivalências, Quantificadores e Diagramas',
    status2024: 'ampliado',
    editalDescription:
      'Lógica: proposições, conectivos, equivalências lógicas, quantificadores e predicados. Conjuntos e suas operações, diagramas.',
    level: 'Basico',
    estimatedHours: 8,
    prerequisites: [
      'Tabelas-verdade dos cinco conectivos (¬, ∧, ∨, ⊻, →, ↔)',
      'Operações de união, interseção, diferença e Diagrama de Venn',
    ],
    summary:
      'Se em 2024 esse assunto não rendeu itens isolados, na FGV ele volta com força total em problemas verbais contextualizados envolvendo normas, decisões de comitê ou regras bancárias. O domínio automático de equivalências e negações da condicional e dos quantificadores resolve questões em menos de 90 segundos.',
    coreConcepts: [
      'Equivalências da condicional ($p \\to q$): contrapositiva ($\\neg q \\to \\neg p$) e disjuntiva ($\\neg p \\lor q$).',
      'Negação da condicional: NÃO é outra condicional! É $p \\land \\neg q$ ("mantém a primeira E nega a segunda").',
      'Leis de De Morgan: $\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q$; $\\neg(p \\lor q) \\equiv \\neg p \\land \\neg q$.',
      'Negação de quantificadores: $\\neg(\\text{Todo } A \\text{ é } B) \\equiv \\text{Existe } A \\text{ que não é } B$; $\\neg(\\text{Nenhum } A \\text{ é } B) \\equiv \\text{Algum } A \\text{ é } B$.',
    ],
    keyFormulas: [
      { label: 'Equivalência e Negação de p → q', latex: '(p \\to q) \\equiv (\\neg q \\to \\neg p) \\equiv (\\neg p \\lor q), \\quad \\neg(p \\to q) \\equiv p \\land \\neg q' },
      { label: 'Inclusão-Exclusão (3 conjuntos)', latex: '|A\\cup B\\cup C| = |A|+|B|+|C| - |A\\cap B|-|A\\cap C|-|B\\cap C| + |A\\cap B\\cap C|' },
    ],
    fgvProfile:
      'A FGV formula frases naturais sem símbolos lógicos ("Se o COPOM sobe os juros, então..."), exigindo traduzir para $p \\to q$ e reconhecer qual alternativa traz a contrapositiva ou negação exata.',
    fgvTraps: [
      'Achar que a recíproca ($q \\to p$) ou a inversa ($\\neg p \\to \\neg q$) equivalem a $p \\to q$.',
      'Negar "Todo economista é analítico" dizendo "Nenhum economista é analítico" (o certo é "Pelo menos um economista não é analítico").',
      'Esquecer que em diagramas lógicos "Algum A é B" NÃO impede que "Todos os A sejam B".',
    ],
    studyChecklist: [
      'Decorar contrapositiva, disjunção equivalente e negação "Mané" da condicional.',
      'Resolver problemas FGV de Diagramas Lógicos e 2 ou 3 conjuntos.',
    ],
    relatedFgvQuestionIds: [4],
    relatedFgvDiscursiveIds: [],
  },
  {
    id: 'rlm-2',
    subjectId: 'rlm',
    modulo: 'I',
    code: 'RLM 2',
    title: 'Relações Arbitrárias, Matrizes, Juros, Contagem e Probabilidade',
    status2024: 'ampliado',
    editalDescription:
      'Números, porcentagem e juros; proporcionalidade; medidas; relações arbitrárias; lógica verbal/sequencial/matricial; análise de gráficos/tabelas; contagem e probabilidade básica.',
    level: 'Intermediario',
    estimatedHours: 10,
    prerequisites: [
      'Aritmética, regra de três simples/composta e progressões',
      'Princípio Fundamental da Contagem, permutação, arranjo, combinação e probabilidade clássica',
    ],
    summary:
      'Bloco clássico da FGV no P1! Inclui puzzles de "verdades e mentiras", associação lógica em tabelas (quem ocupa qual cargo/cidade/andar), sequências lógicas e problemas matriciais, além de contagem com restrições e probabilidade básica.',
    coreConcepts: [
      'Relações arbitrárias / Associação lógica: construir grade de exclusão sistemática (X / ✓) e testar hipóteses de contradição.',
      'Verdades e Mentiras: supor que um afirma verdade -> checar se exatamente k declarações ficam verdadeiras (sem contradição).',
      'Contagem: Princípio Multiplicativo antes de fórmulas; "pelo menos um" resolvido pelo complementar ($1 - P(\\text{nenhum})$).',
      'Porcentagem, aumentos sucessivos, regra de três composta e conversão de unidades de medida e taxas de juros simples/compostos.',
    ],
    keyFormulas: [
      { label: 'Combinação Simples', latex: 'C_{n,k} = \\binom{n}{k} = \\frac{n!}{k!(n-k)!}' },
      { label: 'Probabilidade do Complementar', latex: 'P(A) = 1 - P(A^c)' },
    ],
    fgvProfile:
      'A FGV coloca pelo menos 2 ou 3 questões de RLM puramente de raciocínio lógico-dedutivo (tabelas, verdades/mentiras, sequências numéricas/matriciais) onde perder tempo em contas braçais custa caro na objetiva.',
    fgvTraps: [
      'Dupla contagem em problemas combinatórios ("comissões com ao menos 1 analista") quando basta usar Total − Proibidos.',
      'Somar percentuais de aumento/desconto sucessivos diretamente em vez de multiplicar fatores $(1+i_1)(1+i_2)$.',
      'Confundir regra de três inversamente proporcional (mais máquinas -> menos dias) com direta.',
    ],
    studyChecklist: [
      'Treinar resolução cronometrada (máx. 3 min/questão) de puzzles de Associação Lógica e Verdades/Mentiras da FGV.',
      'Revisar juros simples/compostos, matrizes e análise combinatória básica.',
    ],
    relatedFgvQuestionIds: [5],
    relatedFgvDiscursiveIds: [],
  },
  {
    id: 'rlm-3',
    subjectId: 'rlm',
    modulo: 'I',
    code: 'RLM 3',
    title: 'Geometria Básica, Plano Cartesiano e Estatística Descritiva Básica',
    status2024: 'novo_2026',
    editalDescription:
      'Geometria básica: ângulos, triângulos, polígonos, distâncias, proporcionalidade, perímetro e área. Noções de estatística: média, moda, mediana e desvio padrão. Plano cartesiano: coordenadas e distância.',
    level: 'Basico',
    estimatedHours: 8,
    prerequisites: [
      'Teorema de Pitágoras, soma dos ângulos internos de polígonos e propriedades de triângulos semelhantes',
      'Conceito de média aritmética/ponderada, mediana e dispersão básica',
    ],
    summary:
      'Novidade específica do Edital nº 1/2026 frente a 2024 no Módulo I: entraram explicitamente Geometria Plana Básica (áreas, perímetros, ângulos e triângulos) e Plano Cartesiano (coordenadas e distância entre pontos), junto às medidas-resumo descritivas (média, mediana, moda e desvio-padrão).',
    coreConcepts: [
      'Geometria básica: áreas (triângulo, retângulo, trapézio, círculo), Teorema de Pitágoras, semelhança de triângulos (razão de áreas = $k^2$) e soma de ângulos internos $(n-2)\\cdot 180^\\circ$.',
      'Plano cartesiano: distância entre dois pontos, ponto médio e equação/inclinação da reta ($m = \\Delta y / \\Delta x$).',
      'Posição e dispersão básica: média muda linearmente $aX+b$; mediana ordena os dados (insensível a outliers extremos); variância/desvio-padrão não se alteram ao somar constante ($\\sigma(X+b) = \\sigma(X)$), mas escalam por $|a|$ ($\\sigma(aX) = |a|\\sigma(X)$).',
    ],
    keyFormulas: [
      { label: 'Distância no Plano Cartesiano', latex: 'd(A,B) = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}' },
      { label: 'Desvio Padrão sob Transformação Linear', latex: '\\text{DP}(aX + b) = |a|\\cdot\\text{DP}(X)' },
    ],
    fgvProfile:
      'A FGV adora questões conceituais e numéricas curtas envolvendo área sombreada, distância no plano cartesiano (rotas/triângulos retângulos) e o impacto de multiplicar/somar constante ou alterar um outlier sobre média, mediana e desvio-padrão.',
    fgvTraps: [
      'Achar que somar +10 pontos a todas as observações aumenta o desvio-padrão (a dispersão permanece rigorosamente igual!).',
      'Esquecer o fator $|a|^2$ ao multiplicar variável aleatória na variância vs. $|a|$ no desvio padrão.',
      'Erro na razão de semelhança: se os lados dobram ($2\\times$), a área quadruplica ($4\\times$).',
    ],
    studyChecklist: [
      'Memorizar áreas e relações métricas de triângulos retângulos notáveis (3-4-5, 5-12-13) e círculo.',
      'Praticar propriedades algébricas da média, mediana e desvio padrão sem depender de calculadora.',
    ],
    relatedFgvQuestionIds: [6],
    relatedFgvDiscursiveIds: [],
  },

  // ==================== MÓDULO I — LEGISLAÇÃO E ÉTICA (6 PTS) ====================
  {
    id: 'leg-1',
    subjectId: 'legislacao_etica',
    modulo: 'I',
    code: 'Leg 1, 2 & 5.3',
    title: 'Ética Pública, Conflito de Interesses e Regime da Lei nº 8.112/1990',
    status2024: 'base_2024',
    editalDescription:
      '1. Princípios Éticos (LIMPE, moralidade, probidade, conflito de interesses). 2. Responsabilidade e Regime Funcional (deveres, vedações, responsabilização adm./civil/penal, PAD e sanções). 5.3 Lei nº 8.112/1990.',
    level: 'Basico',
    estimatedHours: 8,
    prerequisites: [
      'Art. 37 caput e § 4º da Constituição Federal',
      'Distinção entre esfera administrativa, civil e penal (art. 125 da Lei 8.112/90)',
    ],
    summary:
      'Note a depuração importante do Edital 2026 no Perfil 2: saíram Atos Administrativos puros, Licitações, LAI e LGPD do Módulo I — o foco concentrou-se em Ética Pública/Conflito de Interesses (inclusive quarentena pós-cargo), deveres/proibições do servidor e PAD da Lei nº 8.112/1990.',
    coreConcepts: [
      'Independência relativa das instâncias: absolvição penal por NEGATIVA DE AUTORIA ou INEXISTÊNCIA DO FATO repercute vinculando a esfera administrativa; absolvição por "falta de provas" NÃO vincula.',
      'Regime disciplinar (Lei 8.112/90): advertência (até 180d prescrição), suspensão (até 90d; prescrição 2 anos), demissão (prescrição 5 anos; causas do art. 132) e sindicância (até 30d + 30d).',
      'Conflito de interesses (Lei 12.813/13) e Código de Ética: vedação permanente ao uso de informação privilegiada e quarentena de 6 meses após saída de cargo decisório.',
      'Inacumulabilidade constitucional e proibições do art. 117 da Lei nº 8.112/90 (advocacia administrativa, gerência de empresa privada vs. acionista/cotista).',
    ],
    keyFormulas: [],
    fgvProfile:
      'A FGV conta historinhas envolvendo auditor do BCB que recebeu convite/presente, participou de sociedade ou responde a processo penal paralelo ao PAD — exigindo identificar a sanção exata ou prescrição aplicável.',
    fgvTraps: [
      'Achar que absolvição penal por insuficiência de provas impede a punição disciplinar administrativa no PAD.',
      'Confundir proibição absoluta de "participar de gerência ou administração de sociedade privada" (art. 117, X) com ser mero acionista/cotista/comanditário (permitido!).',
      'Trocar prazos prescricionais da Lei 8.112/90 (180 dias advertência · 2 anos suspensão · 5 anos demissão/cassação).',
    ],
    studyChecklist: [
      'Revisar arts. 116–142 da Lei nº 8.112/1990 (especialmente proibições do art. 117 e demissões do art. 132).',
      'Memorizar efeitos da sentença penal absolutória no PAD e regras de conflito de interesses/quarentena.',
    ],
    relatedFgvQuestionIds: [9],
    relatedFgvDiscursiveIds: [],
  },
  {
    id: 'leg-2',
    subjectId: 'legislacao_etica',
    modulo: 'I',
    code: 'Leg 3 & 5.1',
    title: 'Improbidade Administrativa (Lei nº 8.429/1992 · Reforma Lei nº 14.230/2021)',
    status2024: 'base_2024',
    editalDescription:
      '3. Improbidade Administrativa: 3.1 Atos; 3.2 Responsabilização; 3.3 Aplicação em situações concretas. 5.1 Lei nº 8.429/1992 e suas alterações.',
    level: 'Intermediario',
    estimatedHours: 6,
    prerequisites: [
      'Reforma integral da LIA promovida pela Lei nº 14.230/2021 e jurisprudência do STF',
    ],
    summary:
      'Assunto certo em provas FGV de controle e administração pública! Após a Lei nº 14.230/2021, NÃO existe mais ato de improbidade administrativa na modalidade culposa: exige-se **dolo específico** (vontade livre e consciente de alcançar o resultado ilícito) em TODAS as modalidades (arts. 9º, 10 e 11).',
    coreConcepts: [
      'Fim da improbidade culposa: erro grosseiro ou negligência sem dolo específico afasta a LIA (restando eventual ressarcimento civil ordinário ou PAD).',
      'Rol do art. 11 (violação a princípios) tornou-se TAXATIVO ("e somente nas hipóteses...") e exige lesividade relevante ao bem jurídico.',
      'Prescrição unificada: 8 anos contados da ocorrência do fato (ou do dia em que cessou para infrações permanentes), com prescrição intercorrente de 4 anos após instauração/decisões.',
      'Acordo de Não Persecução Civil (ANPC) e proibição de presunção automática de dano ou de responsabilidade objetiva na LIA.',
    ],
    keyFormulas: [],
    fgvProfile:
      'Questões situacionais clássicas da FGV descrevendo agente que causou prejuízo por imprudência/descuido (sem dolo) para testar se o candidato conhece a exigência de dolo específico da reforma de 2021.',
    fgvTraps: [
      'Marcar alternativa com base na redação antiga da LIA que admitia culpa no art. 10 (lesão ao erário).',
      'Achar que comissão administrativa/PAD aplica sanções da LIA (perda de função na LIA, multa civil e suspensão de direitos políticos exigem ação judicial!).',
      'Confundir rol exemplificativo do art. 9º e 10 com o rol TAXATIVO do art. 11.',
    ],
    studyChecklist: [
      'Comparar arts. 9º (enriquecimento ilícito), 10 (dano ao erário) e 11 (princípios — rol taxativo), prazos de suspensão de direitos políticos e multas.',
      'Praticar caso prático no Laboratório FGV (#8).',
    ],
    relatedFgvQuestionIds: [8],
    relatedFgvDiscursiveIds: [],
  },
  {
    id: 'leg-3',
    subjectId: 'legislacao_etica',
    modulo: 'I',
    code: 'Leg 4 & 5.2',
    title: 'Lei Anticorrupção Empresarial (Lei nº 12.846/2013): Resp. Objetiva e Compliance',
    status2024: 'novo_2026',
    editalDescription:
      '4. Responsabilização de Pessoas Jurídicas por Atos Contra a Administração Pública: 4.1 Responsabilidade objetiva; 4.2 Atos lesivos; 4.3 Acordo de leniência e programas de integridade. 5.2 Lei nº 12.846/2013.',
    level: 'Intermediario',
    estimatedHours: 6,
    prerequisites: [
      'Distinção entre responsabilidade objetiva (sem comprovação de culpa/dolo da PJ) e subjetiva (dos dirigentes/administradores)',
    ],
    summary:
      'NOVO tópico incluído pelo Edital nº 1/2026! Memorize o contraste cirúrgico entre LIA e Lei Anticorrupção: enquanto na Lei de Improbidade (pessoas físicas) exige-se dolo específico, na **Lei nº 12.846/2013 a Pessoa Jurídica responde OBJETIVAMENTE** nas esferas administrativa e civil pelos atos lesivos praticados em seu interesse ou benefício.',
    coreConcepts: [
      'Responsabilidade objetiva da PJ (independe de culpa/dolo); porém dirigentes/administradores respondem na medida de sua culpabilidade (subjetiva!).',
      'Sucessão societária: fusão e incorporação mantêm responsabilidade limitada ao pagamento de multa e reparação integral até o limite do patrimônio transferido.',
      'Sanções administrativas (PAR): multa de **0,1% a 20% do faturamento bruto** do último exercício (excluídos tributos) — se impossível aferir, R$ 6 mil a R$ 60 milhões — + publicação extraordinária.',
      'Acordo de leniência: isenta da publicação extraordinária e de proibição de incentivos, e **reduz a multa em até 2/3** (mas NÃO exime da reparação integral do dano!). Programa de integridade efetivo reduz dosimetria da multa.',
    ],
    keyFormulas: [],
    fgvProfile:
      'A FGV contrapõe sistematicamente a responsabilidade objetiva da PJ (Lei 12.846/13) à subjetiva dolosa na LIA (Lei 8.429/92) e testa percentuais exatos da multa e efeitos reais do acordo de leniência.',
    fgvTraps: [
      'Dizer que o acordo de leniência dispensa a empresa de reparar integralmente o dano causado (FALSO — a reparação integral permanece obrigatória).',
      'Afirmar que dirigentes da PJ respondem objetivamente pela Lei 12.846/13 (apenas a PJ tem responsabilidade objetiva; pessoas físicas dependem de culpa/dolo).',
      'Confundir a faixa da multa administrativa (0,1% a 20% do faturamento bruto, nunca sobre lucro líquido).',
    ],
    studyChecklist: [
      'Ler os arts. 1º a 17 da Lei nº 12.846/2013 destacando PAR, multa 0,1%–20%, acordo de leniência (até 2/3) e desconsideração da personalidade jurídica.',
      'Comparar lado a lado: Lei 8.112/90 × LIA (8.429/92) × Lei Anticorrupção (12.846/13).',
    ],
    relatedFgvQuestionIds: [],
    relatedFgvDiscursiveIds: [],
  },

  // ==================== MÓDULO II — MACROECONOMIA (20 PTS · MAIOR PESO) ====================
  {
    id: 'mac-contab',
    subjectId: 'macroeconomia',
    modulo: 'II',
    code: 'Macro 1',
    title: 'Contabilidade Nacional, Índices de Preços, Produto Potencial e Hiato',
    status2024: 'ampliado',
    editalDescription:
      '1. Contabilidade nacional e indicadores macroeconômicos. Agregados e identidades básicas das contas nacionais. Índices de preços e indicadores de atividade econômica e do mercado de trabalho. Produto potencial e hiato do produto.',
    level: 'Intermediario',
    estimatedHours: 14,
    prerequisites: [
      'Óticas do PIB (Produto, Renda e Despesa) e conceito de Valor Adicionado',
      'PIB vs. PNB (Renda Líquida Enviada/Recebida do Exterior — RLEE/RLRE)',
    ],
    summary:
      'Contas Nacionais agora abre diretamente o módulo de Macroeconomia (20 questões!). Além de calcular agregados e identidades de poupança ($S_p + S_g + S_{\\text{ext}} = I$), o edital destaca produto potencial, hiato do produto e a comparação entre índices de preços (Laspeyres/IPCA vs. Paasche/Deflator).',
    coreConcepts: [
      'Três óticas do PIB: Produto ($\\sum VAB + Impostos \\,líq.$), Despesa ($C+I+G+X-M$) e Renda ($W + EOB + Renda\\,Mista + Imp.\\,Prod.$).',
      'PIB vs. PNB (RNB): $RNB = PIB + RLRE = PIB - RLEE$. No Brasil, $PIB > PNB$ pois a remessa líquida de lucros/juros ao exterior costuma ser negativa ($RLEE > 0$).',
      'Identidade de financiamento: $(S_p - I) + (T - G) = NX \\implies I = S_p + S_g + S_{\\text{ext}}$, onde $S_{\\text{ext}} = -STC = M - X - RLRE$.',
      'Deflator Implícito (Paasche — pesos correntes, tende a subestimar inflação por captar substituição) vs. IPCA (Laspeyres modificado — cesta fixa, tende a superestimar inflação).',
      'Produto Potencial ($Y^*$) e Hiato do Produto ($h = \\ln Y - \\ln Y^*$): hiato positivo indica economia superaquecida e pressão de demanda na Curva de Phillips e Regra de Taylor.',
    ],
    keyFormulas: [
      { label: 'Identidade de Poupança Aberta', latex: 'I = \\underbrace{(Y_d - C)}_{S_p} + \\underbrace{(T - G)}_{S_g} + \\underbrace{(M - X + \\text{RLEE})}_{S_{\\text{ext}}}' },
      { label: 'Hiato do Produto', latex: 'h_t = \\frac{Y_t - Y_t^*}{Y_t^*} \\approx \\ln Y_t - \\ln Y_t^*' },
    ],
    fgvProfile:
      'A FGV combina cálculos numéricos rápidos de $S_p, S_g, S_{\\text{ext}}$ (invertendo o sinal de $NX$ nas distratoras!) com perguntas conceituais sobre viés de substituição (Laspeyres vs. Paasche) e estimação de produto potencial (filtro HP, função de produção, NAIRU).',
    fgvTraps: [
      'Confundir déficit em conta corrente ($STC < 0$) com poupança externa negativa: déficit externo significa entrada líquida de poupança externa POSITIVA ($S_{\\text{ext}} > 0$).',
      'Inverter Laspeyres (base fixa -> superestima inflação) com Paasche (base corrente -> subestima inflação).',
      'Achar que valor de bens intermediários ou ganhos de capital/transferências previdenciárias entra na soma direta do PIB.',
    ],
    studyChecklist: [
      'Resolver 15 exercícios rápidos de identidade de contas nacionais e RLEE/PNB sem errar sinais.',
      'Saber comparar PIB real via índice encadeado do IBGE, IPCA e Deflator do PIB.',
    ],
    relatedFgvQuestionIds: [10],
    relatedFgvDiscursiveIds: ['fgv-q12'],
  },
  {
    id: 'mac-1',
    subjectId: 'macroeconomia',
    modulo: 'II',
    code: 'Macro 2',
    title: 'Modelos Macro, Solow, Ramsey-Cass-Koopmans e Escolha Intertemporal',
    status2024: 'ampliado',
    editalDescription:
      '2. Principais modelos macroeconômicos: clássico, novo-keynesiano, IS-LM, DA/OA; modelos de crescimento (Solow e Ramsey); modelos de escolha intertemporal (consumo, investimento, gastos do governo e conta corrente).',
    level: 'Avancado',
    estimatedHours: 18,
    prerequisites: [
      'Derivadas parciais e estado estacionário em modelos dinâmicos',
      'IS-LM, DA-OA e otimização intertemporal de dois períodos (equação de Euler)',
    ],
    summary:
      'Um dos itens mais ampliados de 2026/27: além de **Solow**, o edital passou a citar expressamente o **Modelo de Ramsey (Cass-Koopmans)** e modelos de escolha intertemporal para consumo (renda permanente / ciclo de vida), investimento (Q de Tobin), gasto público (Equivalência Ricardiana) e conta corrente (suavização intertemporal).',
    coreConcepts: [
      'Solow com progresso tecnológico ($A$): no steady-state, $y$ (por trabalhador) e $k$ crescem à taxa $g$, e $Y$ agregado cresce a $n + g$. Poupança ($s$) altera o NÍVEL do estado estacionário, não a taxa de crescimento de longo prazo.',
      'Regra de Ouro (Solow): maximiza o consumo per capita $c^*$ quando $PMgK(k^*_{GR}) = n + g + \\delta$. Se $s > \\alpha$ ($k^* > k^*_{GR}$), há INEFICIÊNCIA DINÂMICA (sobreacumulação de capital).',
      'Ramsey-Cass-Koopmans: taxa de poupança ENDÓGENA escolhida por famílias maximizando $\\sum \\beta^t u(c_t)$. Regra de Keynes-Ramsey: $\\dot{c}/c = \\sigma^{-1}(r - \\rho)$, e no steady state $PMgK(k^*_{Ramsey}) = \\delta + n + \\rho + \\theta g > n + g + \\delta$ (**Regra de Ouro Modificada**, sempre abaixo da Regra de Ouro!).',
      'Escolha intertemporal em Economia Aberta: choques temporários negativos de renda reduzem o saldo em Conta Corrente (tomando emprestado para suavizar consumo), enquanto choques permanentes exigem ajuste imediato no consumo ($\\Delta STC \\approx 0$).',
    ],
    keyFormulas: [
      { label: 'Equação de Euler / Keynes-Ramsey', latex: '\\frac{\\dot{c}_t}{c_t} = \\frac{1}{\\theta}\\Big(f\'(k_t) - \\delta - \\rho\\Big), \\quad f\'(k^*_{MOD}) = \\delta + \\rho + \\theta g' },
      { label: 'Steady-State de Solow (Cobb-Douglas)', latex: '\\tilde{k}^* = \\left(\\frac{s}{n + g + \\delta}\\right)^{\\frac{1}{1-\\alpha}}' },
    ],
    fgvProfile:
      'A FGV testa comparações precisas entre Solow (poupança exógena, possível ineficiência dinâmica) e Ramsey (poupança endógena, equilíbrio ótimo de Pareto sem superacumulação), além da estática comparativa algébrica.',
    fgvTraps: [
      'Achar que no modelo de Ramsey existe ineficiência dinâmica (no Ramsey com otimizador infinito, $k^*_{MOD} < k^*_{GR}$ garante eficiência dinâmica!).',
      'Confundir efeito da poupança sobre crescimento transitório (cresce temporariamente na transição) com efeito sobre crescimento de longo prazo (permanece $g$, ou zero sem progresso tecnológico).',
      'Esquecer que na Equivalência Ricardiana de Barro, corte tributário financiado por dívida NÃO eleva consumo agregado porque famílias internalizam impostos futuros.',
    ],
    studyChecklist: [
      'Saber derivar e comparar numericamente $k^*_{Solow}$, $k^*_{GR}$ (Regra de Ouro) e $k^*_{MOD}$ (Ramsey).',
      'Dominar resposta da Conta Corrente a choques temporários vs. permanentes na renda/termos de troca.',
    ],
    relatedFgvQuestionIds: [],
    relatedFgvDiscursiveIds: ['fgv-q10'],
  },
  {
    id: 'mac-2',
    subjectId: 'macroeconomia',
    modulo: 'II',
    code: 'Macro 3',
    title: 'Política Monetária: Regras vs. Discricionariedade, Regra de Taylor, QE e Metas',
    status2024: 'base_2024',
    editalDescription:
      '3. Política monetária: regras versus discricionariedade; credibilidade e inconsistência temporal; regra de Taylor, políticas convencionais e não convencionais; objetivos e instrumentos; canais de transmissão; regimes de metas para a inflação.',
    level: 'Avancado',
    estimatedHours: 16,
    prerequisites: [
      'Multiplicador monetário e operações de mercado aberto do BCB (Selic)',
      'Modelo Novo-Keynesiano de 3 equações (IS dinâmica, Curva de Phillips NK e Regra de Taylor)',
    ],
    summary:
      'Tema nº 1 do Banco Central tanto na objetiva quanto na discursiva! Domine o Princípio de Taylor ($\\phi_\\pi > 1$ na forma nominal), viés inflacionário de Kydland-Prescott / Barro-Gordon, os 5 canais de transmissão da Selic, análise de Poole (juros vs. moeda) e políticas não convencionais no limite zero dos juros.',
    coreConcepts: [
      'Inconsistência Temporal (Kydland-Prescott / Barro-Gordon): tentação de gerar surpresa inflacionária para empurrar produto acima do natural ($Y^* > \\bar{Y}$) produz equilíbrio com mesma inflação mais alta e zero ganho real ($\\pi > \\pi^*$, $u = u_n$).',
      'Princípio de Taylor: na equação $i_t = r^* + \\pi_t + \\alpha(\\pi_t - \\pi^*) + \\beta x_t$, o coeficiente total sobre a inflação é $(1 + \\alpha) > 1$ para elevar a taxa de juros REAL quando a inflação sobe e garantir unicidade/estabilidade do equilíbrio.',
      'Cinco canais de transmissão: (1) Juros (custo de capital e consumo intertemporal), (2) Crédito (balanço/empréstimos), (3) Câmbio, (4) Preço dos Ativos (efeito riqueza/Q de Tobin) e (5) Expectativas.',
      'Políticas Não Convencionais no Effective Lower Bound (ELB): Quantitative Easing / compra de títulos longos (comprime prêmio de prazo) e Forward Guidance (Odyssean vs. Delphic — comprometer juros baixos por mais tempo).',
    ],
    keyFormulas: [
      { label: 'Regra de Taylor (Forma Nominal)', latex: 'i_t = r^* + \\pi^* + \\phi_\\pi(\\pi_t - \\pi^*) + \\phi_y(y_t - y^*), \\quad \\phi_\\pi > 1' },
      { label: 'Multiplicador Monetário', latex: 'm = \\frac{1}{c + r(1 - c)} \\implies M1 = m\\cdot B' },
    ],
    fgvProfile:
      'Na FGV, questões de Política Monetária exigem cálculo numérico da taxa Selic via Regra de Taylor (cuidando para distinguir se $\\pi_t$ já foi somado antes!), análise de Poole e discussão rigorosa da perda de credibilidade.',
    fgvTraps: [
      'Aplicar Regra de Taylor esquecendo o $r^*$ + $\\pi^*$ (ou somando $2 \\times \\pi_t$ ao confundir $\\phi_\\pi = 1,5$ com excesso sobre $\\pi_t$).',
      'Confundir análise de Poole: quando choques na demanda por moeda (LM) dominam, fixar JUROS estabiliza o produto; quando choques reais na IS dominam, fixar MOEDA estabiliza melhor.',
      'Achar que o BCB emite títulos próprios para compromissadas (proibido pela LRF art. 34 — opera com títulos do Tesouro).',
    ],
    studyChecklist: [
      'Treinar contas numéricas da Regra de Taylor e do multiplicador monetário.',
      'Dominar os 5 canais de transmissão + QE/Forward Guidance para objetiva e discursivas.',
    ],
    relatedFgvQuestionIds: [11, 14],
    relatedFgvDiscursiveIds: ['fgv-q1', 'fgv-q11'],
  },
  {
    id: 'mac-4',
    subjectId: 'macroeconomia',
    modulo: 'II',
    code: 'Macro 4',
    title: 'Política Fiscal, Sustentabilidade da Dívida e Dominância Fiscal',
    status2024: 'ampliado',
    editalDescription:
      '4. Política fiscal. Restrição orçamentária do governo. Déficit e dívida pública. Resultado primário e resultado nominal. Multiplicadores fiscais. Dinâmica e sustentabilidade da dívida pública. Interação entre políticas fiscal e monetária. Dominância fiscal.',
    level: 'Avancado',
    estimatedHours: 14,
    prerequisites: [
      'Resultado primário (T − G não financeiro) vs. resultado nominal (primário − juros)',
      'Diferença DBGG × DLSP e senhoriagem',
    ],
    summary:
      'Tópico super valorizado para Auditor de Política Econômica! Além de calcular a variação da relação Dívida/PIB e o superávit primário estabilizador, a FGV destaca a **interação entre política fiscal e monetária** e o regime de **Dominância Fiscal** (Sargent-Wallace e FTPL).',
    coreConcepts: [
      'Dinâmica da dívida/PIB: $\\Delta b_t = -s_t + \\frac{r - g}{1 + g}\\,b_{t-1} - \\text{senhoriagem}$. Se $r > g$, é necessário superávit primário $s^* = \\frac{r - g}{1+g}b$ apenas para estabilizar $b$.',
      'Interação Estratégica (Leeper 1991): Regime Monetário Ativo + Fiscal Passivo (ortodoxia/metas funciona) vs. Fiscal Ativo + Monetário Passivo (**Dominância Fiscal**).',
      'Aritmética Desagradável de Sargent & Wallace + Dominância via Prêmio de Risco (Blanchard): alta agressiva da Selic em dívida alta/pós-fixada aumenta serviço da dívida, eleva prêmio de risco país, deprecia o câmbio e pode gerar MAIS inflação.',
      'Multiplicadores Fiscais: $\\frac{1}{1-c(1-t)}$ maior quando há ociosidade (hiato negativo), juros no ELB, economia fechada/câmbio fixo e restrição de liquidez nas famílias.',
    ],
    keyFormulas: [
      { label: 'Superávit Primário Estabilizador', latex: 's^* = \\frac{r - g}{1 + g}\\,b_{t-1}, \\quad \\Delta b_t = \\frac{r - g}{1 + g}\\,b_{t-1} - s_t' },
      { label: 'Equação Fiscal Geral (com Senhoriagem)', latex: 'd_t + r_t b_{t-1} = s_t\\text{ ou } \\Delta b_t + \\frac{\\Delta M_t}{P_t Y_t}' },
    ],
    fgvProfile:
      'Questões da FGV cobram contas diretas de superávit primário estabilizador $s^*$ em função de $r$, $g$ e $b$, além da mecânica perversa da Dominância Fiscal (alta de juros depreciando câmbio via prêmio de risco soberano).',
    fgvTraps: [
      'Esquecer o fator $(1+g)$ no denominador da fórmula discreta exata vs. fórmula contínua $(r-g)b$.',
      'Achar que alta da taxa Selic automaticamente valoriza o câmbio sob Dominância Fiscal (o efeito fiscal/risco soberano pode inverter a UIP e depreciar o câmbio!).',
      'Esquecer que compromissadas do BCB entram na Dívida Bruta do Governo Geral (DBGG) na metodologia BCB.',
    ],
    studyChecklist: [
      'Praticar contas exatas de dinâmica dívida/PIB e decomposição DLSP × DBGG.',
      'Escrever parágrafo estruturado sobre Sargent-Wallace, Leeper e canal cambial da Dominância Fiscal.',
    ],
    relatedFgvQuestionIds: [15],
    relatedFgvDiscursiveIds: ['fgv-q3'],
  },
  {
    id: 'mac-5',
    subjectId: 'macroeconomia',
    modulo: 'II',
    code: 'Macro 5',
    title: 'Economia Aberta: Mundell-Fleming, CIP/UIP, PPC e Pass-Through Cambial',
    status2024: 'ampliado',
    editalDescription:
      '5. Macroeconomia de economias abertas. Balanço de pagamentos. Modelo Mundell-Fleming. Paridades coberta e descoberta de juros. Regimes cambiais, termos de troca, PPC. Transmissão cambial para a inflação (exchange rate pass-through).',
    level: 'Avancado',
    estimatedHours: 16,
    prerequisites: [
      'Estrutura BP = Conta Corrente + Conta Capital + Conta Financeira (reservas = Variação de Reservas)',
      'Deslocamentos IS, LM e BP com mobilidade imperfeita e perfeita de capitais',
    ],
    summary:
      'Bloco de altíssima frequência na FGV e presença garantida na discursiva! Além de Mundell-Fleming nos regimes cambiais (Trindade Impossível), o Edital 2026 deu destaque explícito a **Exchange Rate Pass-Through (ERPT)**, Paridades CIP/UIP e Balassa-Samuelson na PPC.',
    coreConcepts: [
      'Mundell-Fleming ($i = i^*$): Câmbio Flutuante torna Política MONETÁRIA eficaz (juros caem -> saída capital -> deprecia $E$ -> $\\Delta NX > 0$) e Política FISCAL ineficaz (crowding out cambial completo). Câmbio Fixo inverte: FISCAL super eficaz e MONETÁRIA nula.',
      'Paridades de Juros: CIP ($\\frac{F-S}{S} \\approx i - i^*$, arbitragem sem risco cambial) vs. UIP ($i - i^* \\approx \\frac{E^e - S}{S} + \\rho_{\\text{risco}}$). Desvio da UIP explica carry trade (Forward Premium Puzzle).',
      'Condição de Marshall-Lerner ($\\eta_X + \\eta_M > 1$) e Curva J: no curto prazo contratos rígidos pioram a balança após depreciação, melhorando apenas no médio prazo.',
      'PPC Absoluta ($P = EP^*$), PPC Relativa ($\\Delta e \\approx \\pi - \\pi^*$), efeito Balassa-Samuelson (países ricos têm preços relativos de serviços/não-comercializáveis mais altos) e ERPT (pass-through cai quando o regime de metas tem alta credibilidade).',
    ],
    keyFormulas: [
      { label: 'Paridade Descoberta c/ Risco País (UIP)', latex: 'i_t = i_t^* + \\frac{E_t[e_{t+1}] - e_t}{e_t} + \\rho_t' },
      { label: 'Taxa de Câmbio Real', latex: '\\varepsilon = \\frac{E \\cdot P^*}{P}' },
    ],
    fgvProfile:
      'A FGV mistura Mundell-Fleming com contas de câmbio real/efetivo e questões analíticas sobre por que depreciação cambial não gera sempre repasse 1-para-1 ao IPCA (credibilidade, ciclo econômico, poder de mercado / pricing-to-market).',
    fgvTraps: [
      'Inverter a eficácia de Mundell-Fleming ou esquecer que com mobilidade IMPERFEITA a curva BP tem inclinação positiva (política fiscal gera alguma eficácia mesmo em câmbio flutuante!).',
      'Achar que valorização nominal SEMPRE gera valorização real sem olhar $\\pi$ doméstica vs. $\\pi^*$ externa.',
      'Tratar déficit em Transações Correntes como sinônimo de déficit do Balanço de Pagamentos (superávit na Conta Financeira pode mais que compensar e acumular reservas!).',
    ],
    studyChecklist: [
      'Montar matriz 2×2 completa do Mundell-Fleming (Câmbio Fixo/Flutuante × Política Fiscal/Monetária × Mobilidade Perfeita/Imperfeita).',
      'Estudar determinantes micro e macroeconômicos do Exchange Rate Pass-Through (ERPT).',
    ],
    relatedFgvQuestionIds: [13],
    relatedFgvDiscursiveIds: ['fgv-q2', 'fgv-q12'],
  },
  {
    id: 'mac-6',
    subjectId: 'macroeconomia',
    modulo: 'II',
    code: 'Macro 6',
    title: 'Curva de Phillips, Expectativas Racionais e Inflação',
    status2024: 'base_2024',
    editalDescription:
      '6. Curva de Phillips e suas diferentes formulações, expectativas racionais e inflação.',
    level: 'Avancado',
    estimatedHours: 10,
    prerequisites: [
      'Equação da Curva de Phillips original vs. aceleracionista (Friedman-Phelps)',
      'Crítica de Lucas e Expectativas Racionais (Muth / Lucas / Sargent)',
    ],
    summary:
      'Comparação estruturada das 4 formulações clássicas da Curva de Phillips: Original (trade-off estável), Aceleracionista / Expectativas Adaptativas (LP vertical na NAIRU, custo de desinflação = taxa de sacrifício), Expectativas Racionais (desinflação sem custo se 100% crível — Sargent) e Novo-Keynesiana Híbrida (forward + backward looking com rigidez de preços Calvo).',
    coreConcepts: [
      'Phillips Aceleracionista: $\\pi_t = \\pi_t^e - \\alpha(u_t - u_n) + \\nu_t$. Para manter $u < u_n$ indefinidamente, a inflação precisa acelerar sempre!',
      'Taxa de Sacrifício: pontos de PIB perdidos por cada 1 p.p. de queda permanente da inflação ($1/(\\alpha \\cdot \\text{Okun})$); quanto menor a credibilidade (maior peso $\\pi_{t-1}$), maior o custo.',
      'Curva de Phillips Novo-Keynesiana (NKPC): $\\pi_t = \\beta E_t[\\pi_{t+1}] + \\kappa x_t + u_t$ derivada de preços escalonados (Calvo).',
      'Desancoragem de expectativas: quando choques de oferta ($\\nu_t$) contaminam $\\pi^e$, elevando a inércia inflacionária e exigindo postura mais contracionista do BC.',
    ],
    keyFormulas: [
      { label: 'NKPC Híbrida (Foco BC)', latex: '\\pi_t = \\gamma_b \\pi_{t-1} + \\gamma_f E_t[\\pi_{t+1}] + \\kappa (y_t - y^*) + \\varepsilon_t' },
      { label: 'Phillips Aceleracionista', latex: '\\pi_t = \\pi_{t-1} - \\alpha(u_t - u_n) + \\nu_t' },
    ],
    fgvProfile:
      'Questões teóricas finas comparando Novo-Clássicos (apenas inflação não antecipada afeta $y$) com Novo-Keynesianos (contratos escalonados fazem até desinflação anunciada gerar algum custo transitório no produto) e cálculos simples de taxa de sacrifício.',
    fgvTraps: [
      'Dizer que sob Expectativas Racionais a Curva de Phillips de curto prazo tem inclinação vertical (apenas no longo prazo ou na ausência completa de rigidez nominal ela é vertical; choques não antecipados movem $y$ no CP!).',
      'Ignorar o choque de oferta ($\\nu_t$): choque de petróleo/energia eleva inflação E desemprego ao mesmo tempo (estagflação).',
    ],
    studyChecklist: [
      'Contrastar as 4 curvas em tabela: determinante de $\\pi^e$, trade-off CP vs. LP e taxa de sacrifício.',
      'Ligar a dinâmica da NKPC com a Regra de Taylor em questões discursivas.',
    ],
    relatedFgvQuestionIds: [],
    relatedFgvDiscursiveIds: ['fgv-q1'],
  },
  {
    id: 'mac-7',
    subjectId: 'macroeconomia',
    modulo: 'II',
    code: 'Macro 7',
    title: 'Teoria dos Ciclos Econômicos Reais (RBC)',
    status2024: 'base_2024',
    editalDescription: '7. Teoria dos ciclos econômicos reais.',
    level: 'Intermediario',
    estimatedHours: 7,
    prerequisites: [
      'Função de produção neoclássica com choque de PTF ($A_t$)',
      'Substituição intertemporal da oferta de trabalho',
    ],
    summary:
      'No modelo RBC (Kydland & Prescott; Long & Plosser), flutuações econômicas são respostas ÓTIMAS de agentes racionais em mercados perfeitamente competitivos e com preços 100% flexíveis a choques reais — sobretudo choques de produtividade total dos fatores (PTF). Política monetária é superneutra/neutra e ciclos NÃO indicam falha de mercado.',
    coreConcepts: [
      'Preços e salários totalmente flexíveis -> dicotomia clássica válida inclusive no curto prazo; moeda é endógena/passiva (causalidade inversa: PIB sobe -> demanda por moeda sobe).',
      'Mecanismo central no trabalho: choque positivo TEMPORÁRIO de produtividade ($A_t \\uparrow$) eleva $w_t$ e $r_t$ hoje em relação ao futuro -> trabalhadores fazem substituição intertemporal, oferecendo MAIS trabalho hoje e menos lazer.',
      'Corolários empíricos básicos: consumo mais suave que PIB, investimento bem mais volátil que PIB, salário real e produtividade PROCÍCLICOS.',
      'Contraste direto RBC vs. Novo-Keynesianos: RBC não requer rigidez nominal e rejeita políticas estabilizadoras discricionárias de demanda agregada.',
    ],
    keyFormulas: [
      { label: 'Choque de Produtividade (PTF)', latex: 'Y_t = A_t\\,F(K_t, L_t), \\quad \\ln A_t = \\rho\\ln A_{t-1} + \\varepsilon_t' },
    ],
    fgvProfile:
      'A FGV compara sistematicamente as previsões sobre salário real, desemprego (sempre voluntário/friccional no RBC!), papel da moeda e resposta a choques entre RBC e modelos Novo-Keynesianos.',
    fgvTraps: [
      'Dizer que existe desemprego involuntário no modelo RBC puro (toda variação de emprego é escolha ótima de oferta intertemporal de trabalho!).',
      'Confundir choque permanente vs. temporário no RBC: choque temporário eleva mais a oferta de trabalho hoje (efeito substituição domina o efeito riqueza).',
    ],
    studyChecklist: [
      'Construir quadro comparativo Clássico × Keynesiano × Monetarista × Novo-Clássico × RBC × Novo-Keynesiano.',
    ],
    relatedFgvQuestionIds: [],
    relatedFgvDiscursiveIds: ['fgv-q11'],
  },
  {
    id: 'mac-8',
    subjectId: 'macroeconomia',
    modulo: 'II',
    code: 'Macro 8',
    title: 'Mercado de Trabalho, Salários de Eficiência e NAIRU',
    status2024: 'base_2024',
    editalDescription:
      '8. Mercado de trabalho — determinação dos salários nos modelos clássico e novo-keynesiano e taxa natural de desemprego. Taxa de desemprego não aceleradora da inflação (NAIRU).',
    level: 'Intermediario',
    estimatedHours: 8,
    prerequisites: [
      'Demanda por trabalho ($PMgL = W/P$) vs. oferta de trabalho',
      'Curva de Beveridge / fricções de busca e pareamento',
    ],
    summary:
      'Como surgem salários acima do equilíbrio concorrencial e desemprego involuntário nos modelos Novo-Keynesianos? Via rigidez de salários nominais/reais: **Salários de Eficiência (Shapiro-Stiglitz)**, modelos Insider-Outsider e Barganha Sindical. O edital dá nome explícito à **NAIRU** (inclusive instabilidade e incerteza em tempo real na estimação!).',
    coreConcepts: [
      'Modelo Clássico (market clearing): salário real ajusta instantaneamente para igualar $L^d = L^s$; desemprego é apenas friccional ou voluntário.',
      'Salários de Eficiência: firmas pagam salário real acima do market clearing ($w > w^*$) para evitar shirking (fazer corpo mole), reduzir turnover, melhorar seleção e aumentar produtividade — gerando fila de desempregados involuntários.',
      'Fixação de salários e preços ($W = P^e F(u, z)$ e $P = (1+\\mu)W/A$): determina a taxa natural de desemprego / NAIRU.',
      'Determinantes da NAIRU e histerese: choques persistentes de desemprego podem elevar a própria NAIRU via perda de capital humano e efeito insider-outsider; estimativa de NAIRU em tempo real carrega alta incerteza.',
    ],
    keyFormulas: [
      { label: 'Equação Salários × Preços (NAIRU)', latex: 'F(u_n, z) = \\frac{1}{1 + \\mu}, \\quad \\frac{W}{P} = \\frac{A}{1+\\mu}' },
    ],
    fgvProfile:
      'Questões da FGV avaliam por que cortar salários nem sempre é ótimo para a firma (salário de eficiência!), além dos efeitos de mudanças no poder de barganha ($z$), markup das firmas ($\\mu$) ou produtividade ($A$) sobre a NAIRU.',
    fgvTraps: [
      'Achar que maior poder de barganha sindical ($z \\uparrow$) ou maior markup ($\\mu \\uparrow$) REDUZ a NAIRU (ambos AUMENTAM a taxa natural/NAIRU!).',
      'Tratar NAIRU como parâmetro constante observável diretamente — é variável latente não observável que varia no tempo.',
    ],
    studyChecklist: [
      'Memorizar efeitos de $\\mu$, $z$, produtividade e histerese sobre salário real de equilíbrio e NAIRU.',
      'Relacionar NAIRU em tempo real com risco de erro de dosagem na Regra de Taylor (tema da discursiva Q11!).',
    ],
    relatedFgvQuestionIds: [],
    relatedFgvDiscursiveIds: ['fgv-q11'],
  },

  // ==================== MÓDULO II — MICROECONOMIA (10 PTS) ====================
  {
    id: 'mic-1',
    subjectId: 'microeconomia',
    modulo: 'II',
    code: 'Micro 1',
    title: 'Teoria do Consumidor (Slutsky/Dualidade) e Teoria da Firma (Produção e Custos)',
    status2024: 'base_2024',
    editalDescription: '1. Teoria do consumidor. Teoria da firma.',
    level: 'Avancado',
    estimatedHours: 14,
    prerequisites: [
      'Otimização com restrição (Lagrangeano), TMS = P1/P2 e TMST = w/r',
      'Elasticidades-preço, renda e cruzada',
    ],
    summary:
      'Em Microeconomia da FGV, contas rápidas de equilíbrio ótimo do consumidor (Cobb-Douglas, Leontief, substitutos perfeitos e quase-lineares) dividem espaço com decomposição de **Slutsky / Hicks**, dualidade (Roy, Lema de Shephard) e maximização de lucro / minimização de custo da firma.',
    coreConcepts: [
      'Utilidades padrão: Cobb-Douglas $U = x^a y^b \\implies x^* = \\frac{a}{a+b}\\frac{R}{p_x}$; Leontief $U=\\min(ax, by)$ (sempre no vértice $ax=by$); Substitutos perfeitos $ax+by$ (solução de canto).',
      'Dualidade: Demanda Marshalliana $x(p, R)$ (maximiza U) vs. Hicksiana $h(p, \\bar{U})$ (minimiza gasto $e(p, \\bar{U})$); Lema de Shephard ($\\partial e/\\partial p_i = h_i$) e Identidade de Roy.',
      'Equação de Slutsky: efeito total = efeito substituição ($\\le 0$ sempre!) + efeito renda. Bem de Giffen exige bem inferior com $|ER| > |ES|$.',
      'Firma: curto prazo ($CMg$ corta $CVMe$ e $CTMe$ em seus pontos mínimos; decisão de fechar se $p < \\min CVMe$) vs. longo prazo (retornos constantes/crescentes/decrescentes de escala e envoltória de custos).',
    ],
    keyFormulas: [
      { label: 'Equação de Slutsky', latex: '\\frac{\\partial x_i}{\\partial p_i} = \\frac{\\partial h_i}{\\partial p_i} - x_i \\frac{\\partial x_i}{\\partial R}' },
      { label: 'Condição de Custo Mínimo (Firma)', latex: '\\text{TMST}_{L,K} = \\frac{\\text{PMg}_L}{\\text{PMg}_K} = \\frac{w}{r}' },
    ],
    fgvProfile:
      'Questões clássicas de cálculo rápido: dada $U(x,y)$ ou $F(K,L)$ e preços, encontrar a cesta ótima, custo marginal mínimo ou decompor numericamente variação de preço em ES e ER.',
    fgvTraps: [
      'Afirmar que o efeito substituição pode ser positivo em um bem de Giffen (ES próprio nunca é positivo — o que é positivo e domina é o ER!).',
      'Confundir retornos crescentes de escala (multiplicar TODOS os insumos) com produto marginal crescente (variar só 1 insumo).',
      'Usar condição interior $TMS = p_x/p_y$ quando as preferências são substitutos perfeitos ou complementares perfeitos!',
    ],
    studyChecklist: [
      'Resolver 15 exercícios algébricos rápidos de consumidor (Cobb-Douglas/Leontief/Slutsky) e firma ($CMg, CMe, CVMe$).',
      'Revisar por que transferência lump-sum domina subsídio de preço pelo lado do bem-estar.',
    ],
    relatedFgvQuestionIds: [12, 16],
    relatedFgvDiscursiveIds: ['fgv-q13'],
  },
  {
    id: 'mic-2',
    subjectId: 'microeconomia',
    modulo: 'II',
    code: 'Micro 2–3',
    title: 'Competição Imperfeita (Cournot e Bertrand), Teoria dos Jogos e Leilões',
    status2024: 'base_2024',
    editalDescription:
      '2. Modelos de competição imperfeita: monopólio, concorrência monopolística e oligopólio (Cournot e Bertrand). 3. Teoria dos jogos e leilões. Equilíbrio de Nash.',
    level: 'Avancado',
    estimatedHours: 14,
    prerequisites: [
      'Receita marginal de monopolista linear ($RMg = a - 2bQ$) e índice de Lerner',
      'Representação normal (matriz) e extensiva (árvore/indução retroativa)',
    ],
    summary:
      'Questões de cálculo certeiro na FGV! Monopólio com discriminação de preços (1º, 2º e 3º graus), comparação exata entre **Cournot** (competição em quantidades -> preço acima de CMg), **Bertrand** (preços homogêneos -> $P = CMg$ paradoxo) e **Stackelberg** (líder-seguidor), além de matriz de Nash (estratégias puras/mistas) e **Leilões**.',
    coreConcepts: [
      'Monopólio e Discriminação de 3º Grau: cobra preço MENOR no mercado com maior elasticidade ($|E_p|$ maior) segundo Regra do Inverso da Elasticidade: $\\frac{P - CMg}{P} = \\frac{1}{|\\varepsilon_p|}$.',
      'Cournot simétrico linear ($P = a - b(q_1+q_2)$, custo $c$): função de reação $q_1(q_2) = \\frac{a-c}{2b} - \\frac{1}{2}q_2$, equilíbrio $q^* = \\frac{a-c}{3b}$, $Q = \\frac{2}{3}Q_{comp}$.',
      'Bertrand: bens homogêneos com mesmo CMg constante levam a $P = CMg$ com apenas 2 firmas; diferenciação de produto ou restrição de capacidade restaura margens positivas.',
      'Teoria dos Jogos e Leilões: Eliminação iterada de estratégias dominadas, Nash em matriz 2×2 (puras e mistas), Dilema dos Prisioneiros, Leilão de 1º Preço vs. 2º Preço (Vickrey — estratégia dominante é dar lance igual ao próprio valor $v_i$) e Teorema da Equivalência de Receitas.',
    ],
    keyFormulas: [
      { label: 'Índice de Lerner', latex: 'L = \\frac{P - \\text{CMg}}{P} = \\frac{1}{|\\varepsilon_p|} \\quad (\\text{Monopólio})' },
      { label: 'Equilíbrio de Cournot (N firmas iguais)', latex: 'q_i^* = \\frac{a - c}{b(N + 1)}, \\quad P^* = \\frac{a + Nc}{N + 1}' },
    ],
    fgvProfile:
      'A FGV cobra questões numéricas diretas: calcular quantidades e preços de Cournot ou discriminação de preços em dois mercados, encontrar Equilíbrio de Nash (inclusive em estratégias mistas!) e identificar estratégia dominante no Leilão de Vickrey.',
    fgvTraps: [
      'Dizer que monopolista cobra preço mais alto no mercado mais ELÁSTICO (o correto é no mercado mais INELÁSTICO!).',
      'Esquecer o fator $1/2$ na inclinação da curva de reação de Cournot ou trocar $2Q/3$ (Cournot) por $Q/2$ (monopólio/cartel).',
      'Achar que no Leilão de 1º Preço a estratégia ótima é revelar $b_i = v_i$ (há bid shading: $b_i < v_i$; apenas no 2º Preço / Vickrey revelar $v_i$ é fracamente dominante!).',
    ],
    studyChecklist: [
      'Treinar contas completas de Cournot (2 e N firmas), Bertrand, Stackelberg e Lerner em menos de 4 min.',
      'Saber resolver equilíbrio de Nash em estratégias mistas 2×2 e comparar os 4 leilões clássicos.',
    ],
    relatedFgvQuestionIds: [17],
    relatedFgvDiscursiveIds: ['fgv-q4', 'fgv-q14'],
  },
  {
    id: 'mic-3',
    subjectId: 'microeconomia',
    modulo: 'II',
    code: 'Micro 4',
    title: 'Falhas de Mercado: Assimetria de Informação, Externalidades e Bens Públicos',
    status2024: 'base_2024',
    editalDescription:
      '4. Falhas de mercado: informação assimétrica, seleção adversa e risco moral (moral hazard). Externalidades e bens públicos.',
    level: 'Intermediario',
    estimatedHours: 10,
    prerequisites: [
      'Distinção entre ex-ante (característica oculta) e ex-post (ação oculta)',
      'Critério de rivalidade e exclusividade dos bens',
    ],
    summary:
      'Núcleo microeconômico de altíssima relevância para regulação bancária e intervenção do Estado! Separe perfeitamente **Seleção Adversa** (pré-contratual — mercado de limões de Akerlof, sinalização de Spence) de **Risco Moral** (pós-contratual — seguro/resgate bancário *too big to fail*), além de **Pigou vs. Coase** e **Regra de Samuelson**.',
    coreConcepts: [
      'Seleção Adversa (ex-ante): característica oculta antes do contrato; mitigada por sinalização cara (Spence), triagem (screening / franquias), histórico e Open Finance.',
      'Risco Moral (ex-post): ação não observável após o contrato (tomada excessiva de risco quando protegido por seguro/FGC/emprestador); mitigado por monitoramento, dedutíveis e cocusteio/incentivos.',
      'Externalidades: solução pública via Imposto/Subsídio Pigouviano ($t = DMg_{ext}$) vs. solução privada via **Teorema de Coase** (direitos de propriedade bem definidos + baixos custos de transação -> alocação eficiente independe de quem detém o direito inicial!).',
      'Bens Públicos (não-rivais e não-excludentes): soma VERTICAL das demandas individuais -> Condição de Samuelson $\\sum_{i=1}^n TMS_i = TMT$; problema do carona (*free-rider*) causa subprovisão privada.',
    ],
    keyFormulas: [
      { label: 'Condição de Samuelson (Bem Público)', latex: '\\sum_{i=1}^n \\text{TMS}_{G,x}^i = \\text{TMT}_{G,x} = \\text{CMg}_G' },
      { label: 'Ótimo Social com Externalidade Negativa', latex: '\\text{BMg} = \\text{CMg}_{\\text{priv}} + \\text{DMg}_{\\text{ext}} = \\text{CMg}_{\\text{social}}' },
    ],
    fgvProfile:
      'A FGV testa identificação precisa de Seleção Adversa vs. Risco Moral em situações financeiras e empresariais, condições de validade do Teorema de Coase e cálculo simples da provisão ótima de bem público (soma vertical de disposições a pagar).',
    fgvTraps: [
      'Confundir soma HORIZONTAL (bens privados — somar quantidades $Q = \\sum q_i$ para um mesmo preço) com soma VERTICAL para bem público (somar preços/TMS $\\sum p_i = CMg$ para a mesma quantidade $G$).',
      'Dizer que no Teorema de Coase a distribuição de renda/riqueza independe da atribuição de direitos (a EFICIÊNCIA alocativa independe, mas quem recebe o pagamento varia conforme quem detém o direito!).',
      'Inverter seleção adversa (ex-ante) com moral hazard (ex-post).',
    ],
    studyChecklist: [
      'Saber classificar os 4 tipos de bens (privado, público puro, bem de clube, recurso comum/tragédia dos comuns).',
      'Resolver cálculo numérico com imposto de Pigou e condição de Samuelson.',
    ],
    relatedFgvQuestionIds: [18],
    relatedFgvDiscursiveIds: ['fgv-q14'],
  },
  {
    id: 'mic-4',
    subjectId: 'microeconomia',
    modulo: 'II',
    code: 'Micro 5',
    title: 'Equilíbrio Geral, Lei de Walras, Caixa de Edgeworth e Teoremas do Bem-Estar',
    status2024: 'base_2024',
    editalDescription:
      '5. Equilíbrio geral, lei de Walras e eficiência de Pareto. Teoremas fundamentais da economia do bem-estar.',
    level: 'Avancado',
    estimatedHours: 8,
    prerequisites: [
      'Condição de eficiência na troca ($TMS_A = TMS_B$), produção ($TMST_X = TMST_Y$) e combinação ($TMS = TMT$)',
    ],
    summary:
      'Equilíbrio Geral Walrasiano e Caixa de Edgeworth explicam simultaneamente por que mercados competitivos alocam recursos eficientemente (**1º Teorema**) e quando eficiência e equidade se separam (**2º Teorema**).',
    coreConcepts: [
      'Caixa de Edgeworth e Curva de Contrato: locus das alocações eficientes no sentido de Pareto ($TMS^A_{1,2} = TMS^B_{1,2}$ ou soluções de canto); Núcleo (*Core*) é o subconjunto da curva de contrato preferível às dotações iniciais.',
      'Lei de Walras: o valor total dos excessos de demanda soma zero para QUAISQUER preços positivos ($\\sum_{k=1}^L p_k z_k(p) \\equiv 0$). Se $L-1$ mercados estão em equilíbrio, o $L$-ésimo também está!',
      '1º Teorema do Bem-Estar: todo equilíbrio competitivo walrasiano (com preferências localmente não-saciadas e mercados completos/sem externalidades) é Pareto-eficiente.',
      '2º Teorema do Bem-Estar: toda alocação Pareto-eficiente (sob preferências e tecnologias **convexas**) pode ser sustentada como equilíbrio competitivo após redistribuição prévia de dotações iniciais via transferências *lump-sum* (sem distorcer preços!).',
    ],
    keyFormulas: [
      { label: 'Lei de Walras', latex: '\\sum_{k=1}^L p_k\\,z_k(\\mathbf{p}) = 0 \\quad \\forall\\,\\mathbf{p} > 0' },
      { label: 'Eficiência Geral (Troca × Produção)', latex: '\\text{TMS}^A_{x,y} = \\text{TMS}^B_{x,y} = \\frac{p_x}{p_y} = \\text{TMT}_{x,y}' },
    ],
    fgvProfile:
      'A FGV testa o uso da Lei de Walras para determinar o equilíbrio no mercado residual, a hipótese matemática crítica do 2º Teorema (convexidade!) e a preferência por impostos/transferências lump-sum em relação a subsídios sobre preços.',
    fgvTraps: [
      'Achar que o 1º Teorema garante equidade ou justiça distributiva (ele garante apenas eficiência de Pareto — um ditador com tudo pode ser Pareto-eficiente!).',
      'Esquecer que o 2º Teorema EXIGE convexidade de preferências e conjuntos de produção (além de exigir transferências não-distorcivas/lump-sum na prática, raras sem assimetria informacional).',
      'Dizer que a Lei de Walras só vale nos preços de equilíbrio (ela é uma IDENTIDADE contábil válida para quaisquer preços!).',
    ],
    studyChecklist: [
      'Saber encontrar a curva de contrato e os preços relativos walrasianos em uma Caixa de Edgeworth 2×2 Cobb-Douglas.',
      'Contrastar as hipóteses exatas exigidas pelo 1º vs. 2º Teorema do Bem-Estar.',
    ],
    relatedFgvQuestionIds: [],
    relatedFgvDiscursiveIds: ['fgv-q13'],
  },
  {
    id: 'mic-6',
    subjectId: 'microeconomia',
    modulo: 'II',
    code: 'Micro 6',
    title: 'Bem-Estar Social: Funções de Bentham, Rawls, Nash e Teorema de Arrow',
    status2024: 'ampliado',
    editalDescription: '6. Bem-estar social.',
    level: 'Intermediario',
    estimatedHours: 6,
    prerequisites: [
      'Equilíbrio Geral e Eficiência de Pareto (Micro 5)',
      'Preferências ordinais vs. comparabilidade interpessoal de utilidade',
    ],
    summary:
      'O Edital nº 1/2026 autonomizou "6. Bem-estar social" como item próprio do Módulo II do Perfil 2! Domine a passagem da eficiência de Pareto (que não ordena alocações sobre a fronteira) para Funções de Bem-Estar Social (FBS) e os limites da agregação democrática via **Teorema da Impossibilidade de Arrow**.',
    coreConcepts: [
      'Função Utilitarista / Benthamita ($W = \\sum U_i$): curva de indiferença social linear (inclinação $-1$); maximiza a soma de utilidades sem aversão intrínseca à desigualdade (exceto via utilidade marginal decrescente).',
      'Função Rawlsiana / Maximin ($W = \\min_i\\{U_i\\}$): curvas de indiferença em "L" (Leontief); maximiza apenas a utilidade do indivíduo em pior situação (aversão extrema à desigualdade).',
      'Função de Nash / Bernoulli-Nash ($W = \\prod U_i$ ou $\\sum \\ln U_i$): compromisso intermediário sensível a ganhos proporcionais.',
      'Teorema da Impossibilidade de Arrow (1951): nenhuma regra de agregação de preferências ordinais individuais satisfaz simultaneamente: (1) Domínio Irrestrito, (2) Unanimidade (Pareto fraco), (3) Independência de Alternativas Irrelevantes (IIA) e (4) Não-Ditadura (sempre falha ao tentar manter transitividade sob $\\ge 3$ alternativas).',
    ],
    keyFormulas: [
      { label: 'Bentham vs. Rawls', latex: 'W_{\\text{Bentham}} = \\sum_{i=1}^n U_i, \\qquad W_{\\text{Rawls}} = \\min_{i}\\,\\{U_i\\}' },
    ],
    fgvProfile:
      'A FGV pede comparação geométrica e filosófica entre as FBS de Bentham e Rawls (sobre a fronteira de possibilidades de utilidade) e o reconhecimento exato dos 4 axiomas do Teorema de Arrow e o Paradoxo da Votação de Condorcet.',
    fgvTraps: [
      'Confundir o Paradoxo de Condorcet / Arrow (preferências ordinais) afirmando que é impossível com apenas 2 alternativas (com 2 alternativas, regra da maioria simples satisfaz todos os axiomas! O problema surge com $\\ge 3$ alternativas).',
      'Achar que o critério rawlsiano é idêntico ao igualitarismo estrito se puder piorar todo mundo apenas para igualar (ele busca a maior utilidade mínima alcançável sem desperdício).',
    ],
    studyChecklist: [
      'Desenhar as curvas de indiferença social de Bentham, Nash e Rawls sobre a Fronteira de Possibilidades de Utilidade.',
      'Memorizar os axiomas exatos de Arrow (Unanimidade, Domínio Irrestrito, IIA, Não-Ditadura) e a saída via utilidade cardinal.',
    ],
    relatedFgvQuestionIds: [],
    relatedFgvDiscursiveIds: ['fgv-q13'],
  },

  // ==================== MÓDULO II — FINANÇAS (10 PTS · 3 NOVOS BLOCOS) ====================
  {
    id: 'fin-1',
    subjectId: 'financas',
    modulo: 'II',
    code: 'Fin 1',
    title: 'Instrumentos Financeiros, Derivativos e Mercados Primário/Secundário',
    status2024: 'ampliado',
    editalDescription:
      '1. Instrumentos e operações dos mercados financeiros e de capitais (títulos públicos e privados, securitização, compromissadas, DI, ações, fundos, futuros, termo, swaps, opções, derivativos de crédito). Mercados primário e secundário; balcão/organizado.',
    level: 'Intermediario',
    estimatedHours: 10,
    prerequisites: [
      'Conceito de taxa pré-fixada, pós-fixada (Selic/DI) e indexada à inflação (IPCA+)',
      'Payoff básico de Call/Put, Swap e Futuro (ajuste diário)',
    ],
    summary:
      'Reúne os ativos tradicionais do SFN brasileiro (LFT, LTN, NTN-B, CDB, LCI/LCA, debêntures, FIDCs/CRIs/CRAs, compromissadas) com destaque novo da FGV para **Derivativos de Crédito** (CDS — *Credit Default Swap*, TRS) e infraestrutura de mercados organizados/contraparte central vs. balcão.',
    coreConcepts: [
      'Títulos Públicos Federais: LFT (Tesouro Selic — duration $\\approx 0$, pós-fixado), LTN/NTN-F (pré-fixados — alto risco de juros), NTN-B (Tesouro IPCA+ — juro real + IPCA).',
      'Operações Compromissadas (Repo): venda com compromisso de recompra em data futura (financiamento colateralizado de curtíssimo prazo; instrumento central da mesa do BCB).',
      'Termo vs. Futuro vs. Swap vs. Opções: Futuro tem ajuste diário (marcação a mercado diária na bolsa) e menor risco de contraparte; Opção Call ($\\max(S_T - K, 0)$) e Put ($\\max(K - S_T, 0)$) têm assimetria de payoff; paridade Put-Call.',
      'Derivativos de Crédito (CDS): comprador de proteção paga prêmio periódicamente (*spread*) ao vendedor e recebe indenização se ocorrer evento de crédito/default do emissor de referência.',
    ],
    keyFormulas: [
      { label: 'Paridade Put-Call (Europeia sem div.)', latex: 'C_0 + K\\,e^{-rT} = P_0 + S_0' },
      { label: 'Preço Futuro / Paridade Coberta Simples', latex: 'F_0 = S_0\\,(1 + r_d - q)^T' },
    ],
    fgvProfile:
      'Questões da FGV testam comportamento de títulos (o que ocorre com preço de LTN vs. LFT quando a Selic sobe?), diferenças operacionais Termo vs. Futuro (ajuste diário!) e funcionamento econômico de NDFs cambiais e CDS.',
    fgvTraps: [
      'Achar que uma LFT (Tesouro Selic) perde muito valor de mercado se a taxa Selic sobe amanhã (sua taxa acompanha a Selic, logo sua duration é quase zero!).',
      'Confundir contrato a termo (sem ajuste diário, liquidação no vencimento, maior risco de crédito) com futuro padronizado (ajuste diário e câmera de compensação).',
      'Errar posição comprada vs. vendida em Swap Cambial do BCB (no swap tradicional do BCB, o BC paga variação cambial + cupom e recebe Selic — funciona como venda de dólar futuro sem gasto de reservas!).',
    ],
    studyChecklist: [
      'Dominar tabela completa de Títulos Públicos Federais e derivativos (NDF, Swap DI×Dólar, Futuro DI1, Opções e CDS).',
      'Praticar Paridade Put-Call e estratégias simples de hedge.',
    ],
    relatedFgvQuestionIds: [],
    relatedFgvDiscursiveIds: ['fgv-q15'],
  },
  {
    id: 'fin-2',
    subjectId: 'financas',
    modulo: 'II',
    code: 'Fin 2',
    title: 'Eficiência dos Mercados (HME), Limites à Arbitragem e Finanças Comportamentais',
    status2024: 'ampliado',
    editalDescription:
      '2. Eficiência dos mercados financeiros: hipóteses de eficiência (fraca, semiforte e forte); formação de preços; arbitragem e limites à arbitragem; anomalias; estratégias de investimento; finanças comportamentais.',
    level: 'Intermediario',
    estimatedHours: 8,
    prerequisites: [
      'Diferença entre informação passada, pública e privada/privilegiada',
      'Teoria da Perspectiva (Kahneman & Tversky) — antes em Micro, agora aqui!',
    ],
    summary:
      'O Edital 2026 unificou HME, Anomalias/Limites à Arbitragem e **Finanças Comportamentais** dentro de Finanças 2! Domine os conjuntos de informação de Fama (1970), por que anomalias persistem (Shleifer & Vishny — *noise trader risk* e risco fundamental) e os principais vieses cognitivos.',
    coreConcepts: [
      'Três formas da HME (Fama): **Fraca** (preços refletem todo histórico de preços/volumes -> análise técnica não gera alfa consistente); **Semiforte** (preços refletem instantaneamente toda informação PÚBLICA -> balanços, juros, notícias); **Forte** (reflete inclusive informação privada/insider).',
      'Aninhamento lógico: Forma Forte $\\implies$ Semiforte $\\implies$ Fraca. Se análise gráfica gera lucro anormal persistente, viola as três!',
      'Limites à Arbitragem (Shleifer-Vishny): arbitragem real é arriscada e intensiva em capital — *noise traders* podem ampliar desvios antes da convergência, gerando chamadas de margem e resgates forçados de fundos.',
      'Finanças Comportamentais: Teoria da Perspectiva (**aversão à perda** — função valor em S côncava para ganhos e convexa para perdas ~2× mais íngreme!), efeito disposição (vender vencedoras cedo e segurar perdedoras), ancoragem, excesso de confiança e efeito manada.',
    ],
    keyFormulas: [],
    fgvProfile:
      'Questões situacionais clássicas da FGV descrevendo estratégia de investimento (ex.: estudo de eventos pós-divulgação de balanço ou uso de médias móveis) pedindo qual forma da HME está sendo violada, além de identificar vieses comportamentais em decisões de portfólio.',
    fgvTraps: [
      'Inverter a hierarquia: achar que violar a forma FRACA ainda permite satisfazer a forma SEMIFORTE (impossível — histórico de preços é um subconjunto da informação pública!).',
      'Confundir HME com "preços nunca erram" ou "preços sempre sobem": HME diz que erros são não-viesados e não há retornos anormais previsíveis ajustados ao risco.',
      'Achar que na Teoria da Perspectiva agentes são avessos ao risco tanto em ganhos quanto em perdas (no domínio das PERDAS tornam-se propensos ao risco — buscam "recuperar no dobro ou nada"!).',
    ],
    studyChecklist: [
      'Classificar 10 anomalias clássicas (momentum, efeito tamanho, reação pós-anúncio PEAD, insider trading) na forma da HME correspondente.',
      'Relacionar desvios persistentes (ex.: desvios da CIP pós-2008) com limites à arbitragem e restrições de balanço.',
    ],
    relatedFgvQuestionIds: [],
    relatedFgvDiscursiveIds: ['fgv-q15'],
  },
  {
    id: 'fin-3',
    subjectId: 'financas',
    modulo: 'II',
    code: 'Fin 3',
    title: 'Teoria de Carteiras: Markowitz, Diversificação e Separação de Tobin',
    status2024: 'base_2024',
    editalDescription:
      '3. Teoria de carteiras: relação risco e retorno; retorno esperado; variância, desvio-padrão e covariância; critério média-variância; diversificação; fronteira eficiente; aversão ao risco; ativo livre de risco.',
    level: 'Intermediario',
    estimatedHours: 8,
    prerequisites: [
      'Variância de soma ponderada $\\text{Var}(w_A R_A + w_B R_B)$ e correlação $\\rho \\in [-1, 1]$',
      'Função de utilidade média-variância $U = E[R] - \\frac{1}{2}A\\sigma^2$',
    ],
    summary:
      'A combinação de ativos reduz a variância da carteira sempre que a correlação $\\rho < 1$, eliminando o risco idiossincrático (não sistemático) em carteiras bem diversificadas. Ao incluir o ativo livre de risco ($R_f$), a Fronteira Eficiente torna-se a linha reta tangente (**CAL / CML**).',
    coreConcepts: [
      'Variância para 2 ativos: $\\sigma_p^2 = w_A^2\\sigma_A^2 + w_B^2\\sigma_B^2 + 2w_Aw_B\\rho_{AB}\\sigma_A\\sigma_B$. Se $\\rho = -1$, existe combinação de risco ZERO!',
      'Efeito diversificação (N ativos iguais): à medida que $N \\to \\infty$, a variância tende à **covariância média** dos ativos (risco sistemático irredutível), nunca a zero quando $\\overline{\\text{Cov}} > 0$.',
      'Fronteira Eficiente de Markowitz e Portfólio de Variância Mínima Global (GMVP).',
      'Teorema da Separação de Tobin: com ativo livre de risco $R_f$, TODOS os investidores combinam o MESMO portfólio ótimo de risco (Carteira Tangente de máximo Índice de Sharpe) com $R_f$, variando apenas a proporção $y^*$ conforme a aversão ao risco ($A$).',
    ],
    keyFormulas: [
      { label: 'Variância de Portfólio (2 Ativos)', latex: '\\sigma_p^2 = w_A^2\\sigma_A^2 + w_B^2\\sigma_B^2 + 2w_Aw_B\\,\\sigma_A\\sigma_B\\,\\rho_{AB}' },
      { label: 'Índice de Sharpe / Alocação Ótima em Risco', latex: 'S_p = \\frac{E[R_p] - R_f}{\\sigma_p}, \\qquad y^* = \\frac{E[R_T] - R_f}{A\\,\\sigma_T^2}' },
    ],
    fgvProfile:
      'Questões numéricas de cálculo do desvio-padrão para $\\rho = -1, 0, +1$, Índice de Sharpe, alocação ótima dado $A$ e limites da diversificação em crises financeiras (quando correlações saltam para perto de $+1$).',
    fgvTraps: [
      'Tirar a média ponderada dos desvios-padrão ($w_A\\sigma_A + w_B\\sigma_B$) achando que é sempre $\\sigma_p$ (isso só vale quando $\\rho = +1$!).',
      'Dizer que diversificação elimina TODO o risco de um mercado acionário quando $N \\to \\infty$ (elimina apenas o risco não-sistemático/idiossincrático; o risco sistemático persiste!).',
    ],
    studyChecklist: [
      'Praticar cálculo numérico rápido de $\\sigma_p$, GMVP ($w_A^* = (\\sigma_B^2 - \\text{Cov}) / (\\sigma_A^2 + \\sigma_B^2 - 2\\text{Cov})$) e $y^*$.',
      'Entender a quebra de correlação em estresse de mercado (*correlation breakdown*).',
    ],
    relatedFgvQuestionIds: [],
    relatedFgvDiscursiveIds: ['fgv-q16'],
  },
  {
    id: 'fin-4',
    subjectId: 'financas',
    modulo: 'II',
    code: 'Fin 4',
    title: 'Precificação de Ativos: CAPM, Beta, SML, APT e Multifatores',
    status2024: 'base_2024',
    editalDescription:
      '4. Precificação de ativos financeiros: Capital Asset Pricing Model (CAPM) e extensões; risco sistemático, beta e prêmio de risco; Arbitrage Pricing Theory (APT); modelos multifatoriais.',
    level: 'Intermediario',
    estimatedHours: 8,
    prerequisites: [
      'Distinção CML (carteiras eficientes vs. desvio-padrão) vs. SML (qualquer ativo vs. Beta)',
      'Definição estatística de Beta: $\\beta_i = \\text{Cov}(R_i, R_m) / \\text{Var}(R_m)$',
    ],
    summary:
      'Questões clássicas de cálculo imediato na FGV: aplicar a Security Market Line (SML), calcular o Beta do ativo ou de uma carteira (média ponderada dos betas individuais!), identificar **Alfa de Jensen** (ativo subvalorizado acima da SML) e diferenciar **CAPM** (equilíbrio, 1 fator mercado) do **APT** (não-arbitragem, múltiplos fatores macro/estatísticos).',
    coreConcepts: [
      'CAPM (SML): $E[R_i] = R_f + \\beta_i(E[R_m] - R_f)$. Apenas o risco sistemático ($\\beta_i$) é precificado pelo mercado; ativos fora da SML revelam $\\alpha_i = E[R_i^{\\text{esp}}] - E[R_i^{\\text{CAPM}}]$.',
      'Leitura gráfica da SML: ativo ACIMA da SML possui $\\alpha > 0$ (retorno esperado acima do exigido pelo seu risco -> está SUBVALORIZADO / barato -> comprar!); ABAIXO da SML tem $\\alpha < 0$ (CARO / sobrevalorizado).',
      'CML vs. SML: a CML só vale para carteiras EFICIENTES (eixo X = $\\sigma_p$); a SML vale para QUALQUER ativo ou carteira em equilíbrio (eixo X = $\\beta_i$).',
      'APT (Ross) & Multifatores (Fama-French): dispensa hipótese de utilidade quadrática/normalidade e carteira de mercado observável; exige apenas inexistência de arbitragem em mercados grandes com $K$ fatores sistemáticos ($E[R_i] = R_f + \\sum \\beta_{ik}\\lambda_k$).',
    ],
    keyFormulas: [
      { label: 'CAPM / Security Market Line', latex: 'E[R_i] = R_f + \\beta_i\\,(E[R_m] - R_f), \\qquad \\beta_i = \\frac{\\text{Cov}(R_i, R_m)}{\\sigma_m^2}' },
      { label: 'Modelo APT (K Fatores)', latex: 'E[R_i] = R_f + \\sum_{k=1}^K \\beta_{ik}\\,\\lambda_k' },
    ],
    fgvProfile:
      'A FGV fornece $\\rho_{im}, \\sigma_i, \\sigma_m, R_f, E[R_m]$ e pede $\\beta_i$ e o retorno justo, ou pergunta se um ativo com $\\alpha > 0$ está subvalorizado ou sobrevalorizado na SML.',
    fgvTraps: [
      'Trocar subvalorizado por sobrevalorizado na SML: retorno esperado MAIOR que o do CAPM significa preço ATUAL baixo (subvalorizado)!',
      'Usar prêmio de risco do mercado ($R_m - R_f$) no lugar de $R_m$ sem subtrair $R_f$ (leia atentamente: "prêmio de risco é 6%" vs. "retorno esperado do mercado é 14%").',
      'Calcular $\\beta$ dividindo $\\text{Cov}(R_i, R_m)$ por $\\sigma_m$ sem elevar ao quadrado ($\\sigma_m^2$)!',
    ],
    studyChecklist: [
      'Praticar cálculo de $\\beta_i = \\rho_{im}(\\sigma_i/\\sigma_m)$, beta de carteira $\\sum w_i\\beta_i$ e Alfa de Jensen.',
      'Resolver questão FGV #19 e discursiva Q16.',
    ],
    relatedFgvQuestionIds: [19],
    relatedFgvDiscursiveIds: ['fgv-q16'],
  },
  {
    id: 'fin-5',
    subjectId: 'financas',
    modulo: 'II',
    code: 'Fin 5',
    title: 'Estrutura a Termo das Taxas de Juros (ETTJ): Spot, Forward e Teorias',
    status2024: 'base_2024',
    editalDescription:
      '5. Estrutura a termo das taxas de juros: teorias da ETTJ; taxas à vista (spot) e a termo (forward); taxas nominais e reais; inclinação e deslocamentos; prêmio de risco/prazo; expectativas de política monetária.',
    level: 'Avancado',
    estimatedHours: 8,
    prerequisites: [
      'Capitalização composta anual e conversão entre juros nominais e reais (Equação de Fisher)',
    ],
    summary:
      'Na prova da FGV, a ETTJ aparece tanto no cálculo exato da **taxa forward implícita** quanto na leitura econômica da **curva de juros** pelo Banco Central: extrair expectativas da trajetória futura da Selic separando-as do prêmio de prazo (*term premium*).',
    coreConcepts: [
      'Taxa Spot ($s_n$) vs. Taxa Forward implícita ($f_{1,2}$): $(1+s_2)^2 = (1+s_1)(1+f_{1,2})$. Se a curva é ascendente ($s_2 > s_1$), então $f_{1,2} > s_2 > s_1$.',
      'Quatro teorias da ETTJ: (1) **Expectativas Puras** (forward = expectativa da taxa curta futura sem viés; inclinação indica expectativa de alta/queda da Selic); (2) **Preferência pela Liquidez** (investidores exigem prêmio de prazo positivo $L_n > 0$ -> curva é normalmente positiva mesmo se juro esperado for constante!); (3) **Segmentação de Mercados**; (4) **Habitat Preferido**.',
      'Decomposição de juros nominais (DI pré vs. NTN-B): inflação implícita (breakeven inflation) = expectativa de inflação + prêmio de risco inflacionário.',
      'Fatores de deslocamento da ETTJ (Litterman-Scheinkman): Nível (paralelo), Inclinação (*steepening / flattening*) e Curvatura (*butterfly*).',
    ],
    keyFormulas: [
      { label: 'Taxa Forward Implícita (Spot n vs. n-1)', latex: '(1 + s_n)^n = (1 + s_{n-1})^{n-1}(1 + f_{n-1,n})' },
      { label: 'Equação de Fisher / Inflação Implícita', latex: '(1 + i_{\\text{nom}}) = (1 + r_{\\text{real}})(1 + \\pi_{\\text{implícita}})' },
    ],
    fgvProfile:
      'A FGV pede cálculo numérico direto de taxa forward entre anos 1 e 2 (ou 2 e 3) e interpretações econômicas de curva invertida (expectativa forte de cortes da Selic / desaceleração) vs. Prêmio de Liquidez positivo.',
    fgvTraps: [
      'Fazer média aritmética simples para forward ($f \\approx 2s_2 - s_1$) quando a diferença em pontos decimais importa — usar sempre a fórmula composta exata!',
      'Interpretar curva levemente inclinada para cima como expectativa obrigatória de alta da Selic — na teoria da Preferência pela Liquidez, pode refletir apenas prêmio de prazo positivo!',
    ],
    studyChecklist: [
      'Calcular taxas forward e inflação implícita (NTN-F vs. NTN-B) com precisão decimal.',
      'Resolver questão FGV #21 e discursiva Q7.',
    ],
    relatedFgvQuestionIds: [21],
    relatedFgvDiscursiveIds: ['fgv-q7'],
  },
  {
    id: 'fin-6',
    subjectId: 'financas',
    modulo: 'II',
    code: 'Fin 6–7',
    title: 'Renda Fixa (Duration e Convexidade) e Riscos Financeiros (VaR vs. ES)',
    status2024: 'base_2024',
    editalDescription:
      '6. Mercado de renda fixa: precificação, valor presente, marcação a mercado, duration e convexidade. 7. Risco nos mercados financeiros: volatilidade, mercado, crédito e liquidez, VaR, Expected Shortfall, stress test e cenários.',
    level: 'Avancado',
    estimatedHours: 12,
    prerequisites: [
      'Cálculo do preço (PU) de título de renda fixa via fluxo descontado',
      'Conceito de quantil de distribuição e perda na cauda',
    ],
    summary:
      'Cálculo clássico garantido em provas da FGV: converter Duration de Macaulay em **Duration Modificada** para estimar $\\Delta P/P$, corrigir o erro linear pelo ajuste positivo de **Convexidade**, e comparar **Value at Risk (VaR)** com **Expected Shortfall (ES / CVaR)** na mensuração de risco de cauda.',
    coreConcepts: [
      'Duration de Macaulay ($D_{\\text{Mac}}$ = prazo médio ponderado pelo VP dos fluxos): igual ao prazo de vencimento em títulos zero-cupom ($T$); cai quando o cupom ou a yield sobe.',
      'Duration Modificada ($D_{\\text{Mod}} = \\frac{D_{\\text{Mac}}}{1 + y/k}$): mede sensibilidade linear $\\frac{\\Delta P}{P} \\approx -D_{\\text{Mod}}\\cdot\\Delta y + \\frac{1}{2}\\cdot\\text{Convexidade}\\cdot(\\Delta y)^2$.',
      'Convexidade positiva (títulos sem opção embutida): quando os juros SOBEM, o preço cai MENOS do que a reta da duration prevê; quando os juros CAEM, o preço sobe MAIS! Convexidade negativa ocorre em debêntures resgatáveis (*callable*).',
      'VaR vs. Expected Shortfall (ES): VaR informa o limiar mínimo de perda no pior quantil ($1-\\alpha$), mas ignora a magnitude na cauda e NÃO é subaditivo (pode punir diversificação em caudas pesadas!). ES = perda média condicional além do VaR ($E[L \\mid L > \\text{VaR}]$) -> sempre $\\ge \\text{VaR}$ e medida coerente de risco (Artzner), complementada por Stress Tests.',
    ],
    keyFormulas: [
      { label: 'Duration Modificada & Aproximação com Convexidade', latex: '\\frac{\\Delta P}{P} \\approx -\\frac{D_{\\text{Mac}}}{1+y}\\,\\Delta y + \\frac{1}{2}\\,C\\,(\\Delta y)^2' },
      { label: 'Expected Shortfall (Coerente)', latex: '\\text{ES}_\\alpha = \\mathbb{E}[L \\mid L \\ge \\text{VaR}_\\alpha] \\ge \\text{VaR}_\\alpha' },
    ],
    fgvProfile:
      'Questões da FGV cobram aplicação numérica da Duration Modificada (inclusive em títulos com cupom simples) + efeito da convexidade e falhas técnicas do VaR diante de distribuições não-normais (subaditividade e cegueira de cauda).',
    fgvTraps: [
      'Usar Duration de Macaulay sem dividir por $(1 + y)$ ao estimar variação percentual de preço em capitalização discreta!',
      'Dizer que o VaR informa a "perda máxima possível" (ele NÃO dá teto de perda — perdas piores que o VaR ocorrem $\\alpha\\%$ das vezes!) ou achar que VaR sempre cai ao diversificar carteiras.',
      'Esquecer que o termo de convexidade $+\\frac{1}{2}C(\\Delta y)^2$ é POSITIVO tanto para alta quanto para queda de juros.',
    ],
    studyChecklist: [
      'Resolver FGV #20 passo a passo e calcular $D_{\\text{Mac}}, D_{\\text{Mod}}$ e VaR paramétrico normal ($\\mu - z\\sigma$).',
      'Comparar VaR vs. ES vs. Stress Testing em situações de gestão de reservas internacionais / dívida.',
    ],
    relatedFgvQuestionIds: [20],
    relatedFgvDiscursiveIds: ['fgv-q7'],
  },
  {
    id: 'fin-8',
    subjectId: 'financas',
    modulo: 'II',
    code: 'Fin 8',
    title: 'NOVO — Intermediação Financeira, Spread Bancário, Racionamento e Acelerador',
    status2024: 'novo_2026',
    editalDescription:
      '8. Intermediação financeira e mercado de crédito: oferta/demanda; spread bancário (componentes e determinantes); assimetria, seleção adversa, risco moral; racionamento de crédito, garantias; concorrência/concentração; canal de crédito, empréstimos e balanço; acelerador financeiro.',
    level: 'Avancado',
    estimatedHours: 12,
    prerequisites: [
      'Seleção adversa e risco moral em contratos (Micro 4)',
      'Canais de transmissão monetária (Macro 3)',
    ],
    summary:
      'NOVO item de altíssimo peso institucional do BCB em 2026/27! Integra microeconomia bancária e macroeconomia monetária: decomposição oficial do **Spread Bancário** (Relatório de Economia Bancária do BCB), **racionamento de equilíbrio de Stiglitz-Weiss** e os mecanismos amplificadores do **Acelerador Financeiro (Bernanke-Gertler)**.',
    coreConcepts: [
      'Decomposição do Spread Bancário (ICC/Spread BCB): (1) Inadimplência (perdas/PDD), (2) Custos Administrativos, (3) Tributos diretos/indiretos e Compulsórios/FGC e (4) Margem Líquida dos bancos.',
      'Racionamento de Crédito (Stiglitz & Weiss 1981): elevar a taxa de juros além de $r^*$ reduz o retorno esperado do banco porque piora a carteira via seleção adversa (bons tomadores saem) e risco moral (tomadores escolhem projetos mais arriscados) -> equilíbrio com excesso de demanda por crédito!',
      'Papel das garantias (colateral) e restrições financeiras na atenuação do risco de crédito.',
      'Canal Amplo de Crédito (Bernanke & Gertler): (a) **Canal de Empréstimos Bancários** (aperto monetário enxuga funding bancário) e (b) **Canal do Balanço Patrimonial / Acelerador Financeiro**: alta de juros cai preços de ativos e patrimônio líquido dos tomadores ($NW \\downarrow$) -> sobe o prêmio de financiamento externo -> corta investimento -> amplifica a recessão.',
    ],
    keyFormulas: [
      { label: 'Prêmio de Financiamento Externo (BGG)', latex: 'E[R^k_{t+1}] - R_{t+1} = s\\!\\left(\\frac{N_{t+1}}{Q_t K_{t+1}}\\right), \\qquad s\'(\\cdot) < 0' },
    ],
    fgvProfile:
      'Como o tema entrou pela primeira vez em 2026, a FGV deve cobrar questões conceituais densas sobre Stiglitz-Weiss (por que o juro não sobe até zerar a fila de crédito), os componentes do spread brasileiro e o papel pró-cíclico do colateral no acelerador financeiro.',
    fgvTraps: [
      'Achar que aumento na taxa de juros sempre eleva o lucro esperado do emprestador (no modelo Stiglitz-Weiss há uma curva Laffer de retorno esperado do banco com máximo interno $r^*$!).',
      'Confundir Canal de Empréstimos Bancários (oferta pelos bancos via reservas/depósitos) com Canal do Balanço Patrimonial (qualidade creditícia e patrimônio líquido dos tomadores/empresas).',
    ],
    studyChecklist: [
      'Ler o capítulo de decomposição do ICC/Spread no Relatório de Economia Bancária (REB) do BCB.',
      'Treinar explicação completa de Stiglitz-Weiss e Bernanke-Gertler na questão discursiva Q5.',
    ],
    relatedFgvQuestionIds: [],
    relatedFgvDiscursiveIds: ['fgv-q5'],
  },
  {
    id: 'fin-9',
    subjectId: 'financas',
    modulo: 'II',
    code: 'Fin 9',
    title: 'NOVO — Mercados Financeiros Internacionais, Fluxos de Capitais e Contágio',
    status2024: 'novo_2026',
    editalDescription:
      '9. Mercados financeiros internacionais: câmbio e formação; fluxos de capitais (portfólio e direto); CIP/UIP; diferenciais de juros e prêmios de risco; alocação internacional; integração; condições financeiras globais; volatilidade, crises internacionais e contágio.',
    level: 'Avancado',
    estimatedHours: 10,
    prerequisites: [
      'Paridades CIP e UIP e Balanço de Pagamentos (Macro 5)',
      'Gestão de risco de carteiras e VaR (Finanças 3 e 7)',
    ],
    summary:
      'NOVO tópico ligando Economia Aberta a Finanças Globais! Explora vulnerabilidade externa (**IDP vs. Portfólio / dívida de curto prazo**), **Sudden Stops** (Calvo), **desvios persistentes da CIP** (*cross-currency basis*) por restrições de balanço de bancos globais, canais de **contágio financeiro** e o **Dilema Financeiro Global de Hélène Rey**.',
    coreConcepts: [
      'Composição de fluxos: Investimento Direto no País (IDP — horizonte longo, resiliente e transferência tecnológica) vs. Portfólio/Curto Prazo (*hot money* — alta reversibilidade em choques globais -> *sudden stops*).',
      'Carry Trade & Forward Premium Puzzle: tomar em moeda de juro baixo (ex.: iene) e aplicar em moeda de juro alto viola empiricamente a UIP na média — porém exibe cauda esquerda severa (*crash risk* em choques globais).',
      'Desvios da Paridade Coberta (CIP / Cross-Currency Basis pós-2008): quando o balanço patrimonial de bancos globais sofre restrições regulatórias ou de capital (custo de balanço), arbitragem livre de risco via FX swaps não fecha totalmente.',
      'Ciclo Financeiro Global (Hélène Rey): apetite global ao risco (VIX / política monetária do Fed) sincroniza preços de ativos e alavancagem no mundo, transformando o Trilema em **Dilema** (câmbio flutuante sozinho NÃO isola o ciclo de crédito doméstico sem medidas macroprudenciais/fluxo de capitais).',
      'Canais de contágio: (1) Canal comercial/desvalorização competitiva, (2) Investidor comum / desalavancagem via restrições de VaR (*fire sales*) e (3) *Wake-up call* / reavaliação de fundamentos.',
    ],
    keyFormulas: [
      { label: 'Desvio da Paridade Coberta (CIP Basis b)', latex: '1 + i_d = \\frac{F}{S}\\,(1 + i^* + b_{t}) \\quad (\\text{ideal } b_t = 0)' },
    ],
    fgvProfile:
      'A FGV conecta a arquitetura financeira internacional pós-2008 com o Brasil: impactos de altas de juros no Fed/EUA sobre o fluxo emergente, papel das reservas cambiais + swaps cambiais no *sudden stop* e distinção dos 3 canais de contágio.',
    fgvTraps: [
      'Confundir o Trilema Clássico de Mundell-Fleming (taxa de juros curta tem autonomia com câmbio flutuante) com a tese do Dilema de Rey (condições financeiras globais e taxas longas/crédito ainda importam o ciclo do centro mesmo com câmbio flutuante!).',
      'Achar que contágio se explica apenas por comércio bilateral entre dois países — o canal financeiro de investidor comum / chamadas de margem afeta países sem comércio relevante entre si!',
    ],
    studyChecklist: [
      'Dominar os 3 canais de contágio e diferenciar contágio puro vs. choque comum vs. interdependência fundamental.',
      'Treinar discursivas Q15 (CIP/NDFs) e Q17 (Ciclo Global, Sudden Stops e Dilema de Rey).',
    ],
    relatedFgvQuestionIds: [],
    relatedFgvDiscursiveIds: ['fgv-q15', 'fgv-q17'],
  },
  {
    id: 'fin-10',
    subjectId: 'financas',
    modulo: 'II',
    code: 'Fin 10',
    title: 'NOVO — Inovação Digital: Fintechs, Open Finance, Cripto, Stablecoins e Drex',
    status2024: 'novo_2026',
    editalDescription:
      '10. Inovação e transformação digital nos mercados financeiros: fintechs, instituições de pagamento e plataformas; Open Finance; criptoativos, stablecoins e tokenização; CBDCs (Drex); efeitos sobre concorrência, inclusão, intermediação e transmissão monetária.',
    level: 'Intermediario',
    estimatedHours: 10,
    prerequisites: [
      'Spread bancário, assimetria informacional e transmissão monetária (Macro 3 e Finanças 8)',
    ],
    summary:
      'Tema assinatura da agenda BC# e inovação regulatória no Edital nº 1/2026! Observe a lente **econômica** do Perfil 2: não são siglas operacionais/TI, mas sim o impacto de **Fintechs, Open Finance, Stablecoins, Tokenização e Drex** sobre concorrência (*lock-in* e custos de troca), inclusão, desintermediação bancária, risco de corrida digital e **transmissão da Selic**.',
    coreConcepts: [
      'Fintechs, IPs e Mercados de Dois Lados: redução de custos de transação e contestabilidade bancária (quebrando barreiras de agências físicas), efeitos de rede e economia de dados (*big techs*).',
      'Open Finance: compartilhamento padronizado de dados financeiros com consentimento transfere a propriedade dos dados ao cliente -> reduz *informational hold-up* (monopólio de histórico pelo banco incumbente), diminui seleção adversa e comprime spreads.',
      'Criptoativos não-lastreados vs. **Stablecoins** vs. Tokenização (*DvP atômico* / contratos programáveis): stablecoins prometem paridade $1:1$, mas carregam risco de corrida e opacidade de reservas se mal lastreadas ("shadow narrow banking" / substituição monetária).',
      'CBDCs e **Drex** (atacado tokenizado + infraestrutura programável): impacto potencial na eficiência da liquidação; riscos teóricos de uma CBDC de varejo remunerada/sem limites — **desintermediação bancária** (migração rápida de depósitos à vista para o BCB em crises -> eleva custo de funding dos bancos ou exige teto de saldo/remuneração zero!).',
    ],
    keyFormulas: [],
    fgvProfile:
      'Excelente alvo para múltiplas escolhas conceituais e discursivas inéditas! A FGV contrasta os benefícios de competição/inclusão e programabilidade do Open Finance e Drex contra riscos de corrida digital em CBDCs e stablecoins.',
    fgvTraps: [
      'Dizer que o Drex no modelo adotado pelo BCB (atacado/interbancário com tokens bancários) substitui integralmente os bancos comerciais ou elimina a intermediação de crédito (a arquitetura preserva o sistema de dois níveis via depósitos tokenizados!).',
      'Confundir criptoativo sem lastro (alta volatilidade -> não cumpre bem reserva de valor nem unidade de conta) com stablecoins lastreadas ou moedas digitais de banco central (CBDC = passivo do BCB, sem risco de crédito do emissor).',
    ],
    studyChecklist: [
      'Saber explicar economicamente como Open Finance reduz assimetria de informação e custos de troca (*switching costs*).',
      'Treinar discursiva Q6 (Open Finance, Stablecoins, Drex e Transmissão Monetária).',
    ],
    relatedFgvQuestionIds: [],
    relatedFgvDiscursiveIds: ['fgv-q6'],
  },

  // ==================== MÓDULO II — ESTATÍSTICA E ECONOMETRIA (20 PTS · DOBROU!) ====================
  {
    id: 'ee-1',
    subjectId: 'estatistica_econometria',
    modulo: 'II',
    code: 'Est/Econ 1',
    title: 'Probabilidade, Momentos, Esperança Condicional e Teorema de Bayes',
    status2024: 'ampliado',
    editalDescription:
      '1. Distribuições de probabilidade, esperança matemática, momentos, esperança condicional e teorema de Bayes.',
    level: 'Avancado',
    estimatedHours: 10,
    prerequisites: [
      'Distribuições discretas (Bernoulli, Binomial, Poisson) e contínuas (Normal, t, Qui-quadrado, F, Exponencial)',
      'Probabilidade condicional $P(A|B) = P(A \\cap B)/P(B)$ e partição amostral',
    ],
    summary:
      'Com o peso de Estatística e Econometria **dobrando para 20 questões (1/3 do Módulo II)**, **Teorema de Bayes** e propriedades finas de esperança/variância condicionais passam a ser ponto obrigatório em contas rápidas da FGV!',
    coreConcepts: [
      'Teorema de Bayes: $P(H|E) = \\frac{P(E|H)P(H)}{P(E|H)P(H) + P(E|H^c)P(H^c)}$. Atenção à **falácia da taxa-base**: mesmo testes com 95% de sensibilidade têm valor preditivo positivo baixo se a prevalência $P(H)$ for pequena!',
      'Momentos e propriedades operacionais: $E[aX + bY] = aE[X] + bE[Y]$ (sempre); $\\text{Var}(aX \\pm bY) = a^2\\text{Var}(X) + b^2\\text{Var}(Y) \\pm 2ab\\,\\text{Cov}(X,Y)$; Função Geradora de Momentos ($M_X(t) = E[e^{tX}]$).',
      'Lei das Expectativas Iteradas (Torre): $E[Y] = E[E(Y|X)]$ e Teorema de Projeção ($\\text{Cov}(X, Y - E[Y|X]) = 0$).',
      'Lei da Variância Total (EVA): $\\text{Var}(Y) = E[\\text{Var}(Y|X)] + \\text{Var}(E[Y|X])$.',
    ],
    keyFormulas: [
      { label: 'Teorema de Bayes', latex: 'P(H\\mid E) = \\frac{P(E\\mid H)\\,P(H)}{P(E\\mid H)\\,P(H) + P(E\\mid H^c)\\,P(H^c)}' },
      { label: 'Esperança Iterada & Variância Total', latex: '\\mathbb{E}[Y] = \\mathbb{E}[\\mathbb{E}(Y\\mid X)], \\quad \\text{Var}(Y) = \\mathbb{E}[\\text{Var}(Y\\mid X)] + \\text{Var}(\\mathbb{E}[Y\\mid X])' },
    ],
    fgvProfile:
      'Questões clássicas da FGV em nível superior: calcular $P(\\text{evento}|\\text{sinal})$ via árvore de probabilidade ou Bayes, aplicar propriedades de variância com covariância não-nula e calcular $\\text{Var}(Y)$ via decomposição condicional.',
    fgvTraps: [
      'Confundir $P(E|H)$ (sensibilidade do alarme/teste) com $P(H|E)$ (probabilidade a posteriori dado que o alarme tocou!).',
      'Esquecer o sinal MAIS $+ b^2\\text{Var}(Y)$ em $\\text{Var}(X - Y) = \\text{Var}(X) + \\text{Var}(Y) - 2\\text{Cov}(X,Y)$!',
      'Assumir que $\\text{Cov}(X,Y) = 0$ implica independência (só vale para Normal Bivariada conjunta!).',
    ],
    studyChecklist: [
      'Praticar 10 problemas numéricos do Teorema de Bayes (incluindo detecção de fraudes/crises financeiras).',
      'Decorar média e variância das distribuições Binomial, Poisson, Uniforme, Exponencial, Qui-quadrado e t-Student.',
    ],
    relatedFgvQuestionIds: [],
    relatedFgvDiscursiveIds: ['fgv-q18'],
  },
  {
    id: 'ee-asympt',
    subjectId: 'estatistica_econometria',
    modulo: 'II',
    code: 'Est/Econ 2',
    title: 'Teoria Assintótica: LGN, TCL, Convergências, Slutsky e Método Delta',
    status2024: 'ampliado',
    editalDescription:
      '2. Teoria assintótica. Lei dos grandes números. Teorema Central do Limite. Convergência em probabilidade e em distribuição.',
    level: 'Avancado',
    estimatedHours: 10,
    prerequisites: [
      'Momentos amostrais, consistência vs. não-viesamento e Desigualdade de Markov/Chebyshev',
    ],
    summary:
      'Ganhou item isolado na reestruturação 2026! A FGV exige precisão formal na diferença entre **convergência em probabilidade ($\\xrightarrow{p}$ -> LGN / consistência)** e **convergência em distribuição ($\\xrightarrow{d}$ -> TCL / distribuição limite)**, além de **Teorema de Slutsky**, **Mapeamento Contínuo (Mann-Wald)** e **Desigualdade de Jensen**.',
    coreConcepts: [
      'Convergência em Probabilidade ($X_n \\xrightarrow{p} c$): para todo $\\varepsilon > 0$, $P(|X_n - c| > \\varepsilon) \\to 0$ (ex.: Lei Fraca dos Grandes Números $\\bar{X}_n \\xrightarrow{p} \\mu$). Implica convergência em distribuição!',
      'Convergência em Distribuição ($Z_n \\xrightarrow{d} Z$): as CDFs $F_n(x) \\to F(x)$ nos pontos de continuidade de $F$ (ex.: TCL $\\sqrt{n}(\\bar{X}_n - \\mu)/\\sigma \\xrightarrow{d} N(0,1)$ mesmo sem normalidade da população!). **Não implica** convergência em probabilidade (exceto se o limite for uma constante!).',
      'Teorema de Slutsky: se $X_n \\xrightarrow{d} X$ e $Y_n \\xrightarrow{p} c$ (constante), então $X_n + Y_n \\xrightarrow{d} X + c$, $X_n Y_n \\xrightarrow{d} c X$ e $X_n / Y_n \\xrightarrow{d} X/c$ ($c \\neq 0$) — permite trocar $\\sigma$ desconhecido por $S_n$ consistente!',
      'Teorema do Mapeamento Contínuo (se $g$ contínua e $\\hat{\\theta}_n \\xrightarrow{p} \\theta \\implies g(\\hat{\\theta}_n) \\xrightarrow{p} g(\\theta)$) e **Método Delta** ($\\sqrt{n}(g(\\hat{\\theta}) - g(\\theta)) \\xrightarrow{d} N(0, [g\'(\\theta)]^2\\sigma^2)$).',
      'Desigualdade de Jensen: $S_n^2$ é não-viesado para $\\sigma^2$, mas como $\\sqrt{\\cdot}$ é estritamente côncava, $E[S_n] < \\sigma$ (viés em amostra finita, mas consistente assintoticamente!).',
    ],
    keyFormulas: [
      { label: 'LGN vs. TCL', latex: '\\bar{X}_n \\xrightarrow{p} \\mu \\quad (\\text{LGN}), \\qquad \\sqrt{n}(\\bar{X}_n - \\mu) \\xrightarrow{d} \\mathcal{N}(0, \\sigma^2) \\quad (\\text{TCL})' },
      { label: 'Método Delta', latex: '\\sqrt{n}\\big(g(\\bar{X}_n) - g(\\mu)\\big) \\xrightarrow{d} \\mathcal{N}\\big(0,\\; [g\'(\\mu)]^2\\,\\sigma^2\\big)' },
    ],
    fgvProfile:
      'A FGV testa armadilhas conceituais sutis: "TCL diz que $\\bar{X}_n$ fica Normal com variância fixa?" (NÃO — $\\bar{X}_n$ colapsa em probabilidade para $\\mu$; quem converge em distribuição não degenerada é $\\sqrt{n}(\\bar{X}_n - \\mu)$!) e relação entre viés finito e consistência.',
    fgvTraps: [
      'Achar que não-viesamento implica consistência ou vice-versa (um estimador pode ter viés em $n$ finito, ex.: MQ2E ou $S_n$, e ser consistente! Outro pode ser não-viesado, ex.: $X_1$, e INCONSISTENTE porque $\\text{Var}(X_1)$ não zera!).',
      'Afirmar que se $X_n \\xrightarrow{d} X$ e $Y_n \\xrightarrow{d} Y$, sempre vale $X_n + Y_n \\xrightarrow{d} X + Y$ (Slutsky exige que pelo menos UM convirja em probabilidade para uma CONSTANTE!).',
    ],
    studyChecklist: [
      'Construir exemplos de (1) não-viesado inconsistente ($X_1$), (2) viesado consistente ($\\frac{1}{n}\\sum(X_i - \\bar{X})^2$) e (3) Jensen em $S_n$.',
      'Saber aplicar Método Delta e Slutsky na derivação da variância assintótica.',
    ],
    relatedFgvQuestionIds: [],
    relatedFgvDiscursiveIds: ['fgv-q18'],
  },
  {
    id: 'ee-2',
    subjectId: 'estatistica_econometria',
    modulo: 'II',
    code: 'Est/Econ 3',
    title: 'Inferência: Estimação Pontual (EMV/MM), Intervalos, Testes, Poder e p-valor',
    status2024: 'ampliado',
    editalDescription:
      '3. Inferência: Estimação pontual e intervalar. Intervalos de confiança; Testes de hipóteses.',
    level: 'Avancado',
    estimatedHours: 14,
    prerequisites: [
      'Derivada de log-verossimilhança, tabelas críticas da Normal padrão ($z = 1,96$) e t-Student',
    ],
    summary:
      'Domine o pipeline completo de inferência paramétrica na FGV: encontrar estimadores de **Máxima Verossimilhança (EMV)** e **Método dos Momentos**, usar invariância do EMV e Limite Inferior de Crámer-Rao, calcular margens de erro/tamanho de amostra de IC e interpretar corretamente **Erro Tipo I ($\\alpha$), Erro Tipo II ($\\beta$), Poder ($1-\\beta$) e *p*-valor**.',
    coreConcepts: [
      'EMV + Propriedade da Invariância: se $\\hat{\\theta}_{\\text{EMV}}$ maximiza $L(\\theta)$, então $g(\\hat{\\theta}_{\\text{EMV}})$ é o EMV de $g(\\theta)$. Sob regularidade, EMV é consistente, assintoticamente normal e atinge Crámer-Rao.',
      'Intervalo de Confiança: $\\bar{X} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}$. Para cortar a largura pela METADE, é preciso **QUADRUPLICAR** $n$! Interpretação frequentista: em repetidas amostras, $95\\%$ dos intervalos construídos contêm o parâmetro fixo $\\theta$ (NÃO "há 95% de chance de $\\theta$ variar dentro desse intervalo").',
      'Erros & Poder: $\\alpha = P(\\text{Rejeitar } H_0 \\mid H_0 \\text{ verdadeira})$; $\\beta = P(\\text{Não rejeitar } H_0 \\mid H_1 \\text{ verdadeira})$; **Poder $= 1 - \\beta$** cresce com $n$, com $\\alpha$ e com a distância $|\\mu_1 - \\mu_0|$.',
      '*p*-valor: menor nível de significância $\\alpha$ no qual $H_0$ seria rejeitada — é $P(T \\ge t_{\\text{obs}} \\mid H_0)$, **JAMAIS** $P(H_0 \\text{ verdadeira} \\mid \\text{dados})$!',
    ],
    keyFormulas: [
      { label: 'Largura do IC e Tamanho de Amostra', latex: 'n \\ge \\left(\\frac{z_{\\alpha/2}\\,\\sigma}{E}\\right)^2' },
      { label: 'EMV Assintótico / Crámer-Rao', latex: '\\text{Var}(\\hat{\\theta}) \\ge \\frac{1}{\\mathcal{I}_n(\\theta)}, \\quad \\mathcal{I}_n(\\theta) = -n\\,\\mathbb{E}\\!\\left[\\frac{\\partial^2 \\ln f(X;\\theta)}{\\partial\\theta^2}\\right]' },
    ],
    fgvProfile:
      'FGV mistura cálculos curtos de $n$ para margem de erro dada, testes de média/proporção e questões conceituais cirúrgicas sobre o significado exato do *p*-valor, IC de 95% e relação inversa entre $\\alpha$ e $\\beta$.',
    fgvTraps: [
      'Interpretar *p*-valor $= 0,03$ como "3% de probabilidade de $H_0$ ser verdadeira" (ERRO GRAVE clássico testado em objetiva e na discursiva Q18!).',
      'Achar que "não rejeitar $H_0$" prova que $H_0$ é verdadeira (pode apenas refletir baixo poder estatístico / amostra pequena!).',
      'Dizer que para reduzir a margem de erro do IC à metade basta dobrar $n$ (a raiz quadrada exige $4\\times n$!).',
    ],
    studyChecklist: [
      'Derivar EMV e variância de Bernoulli, Exponencial, Poisson e Normal ($\\mu$ e $\\sigma^2$ — lembrando que EMV de $\\sigma^2$ divide por $n$, sendo viesado mas consistente!).',
      'Dominar erros frequentes de interpretação de *p*-valor, IC e Poder.',
    ],
    relatedFgvQuestionIds: [],
    relatedFgvDiscursiveIds: ['fgv-q18'],
  },
  {
    id: 'ee-3',
    subjectId: 'estatistica_econometria',
    modulo: 'II',
    code: 'Est/Econ 4',
    title: 'Econometria Clássica: MQO, Gauss-Markov, Omitted Variable, GLS, VI e MQ2E',
    status2024: 'ampliado',
    editalDescription:
      '4. Econometria. Regressão simples e múltipla: MQO e inferência. Pressupostos e problemas: heterocedasticidade, autocorrelação, multicolinearidade e endogeneidade. Outros métodos: MQG (GLS), variáveis instrumentais (VI) e MQ2E (2SLS).',
    level: 'Avancado',
    estimatedHours: 18,
    prerequisites: [
      'Álgebra matricial $(X\'X)^{-1}X\'y$ e propriedades de esperança condicional $E[u|X]=0$',
      'Sinal do viés de variável omitida e testes t / F',
    ],
    summary:
      'Coração prático da Econometria na FGV (alta incidência!). Domine Gauss-Markov (MELNT/BLUE), o impacto exato da violação de cada hipótese (o que dá **viés em $\\hat{\\beta}$** vs. o que só invalida **erros-padrão / testes t e F**) e resolução de endogeneidade via **MQG/WLS**, **Variáveis Instrumentais (VI)** e **MQ2E (2SLS)**.',
    coreConcepts: [
      'Gauss-Markov: sob linearidade, amostra aleatória, posto completo (sem colinearidade perfeita), $E(u|X)=0$ e homocedasticidade $\\text{Var}(u|X)=\\sigma^2 I$, MQO é MELNT (BLUE). Note que Normalidade dos erros NÃO entra no Gauss-Markov — serve para inferência exata t/F em amostra finita!',
      'Heterocedasticidade & Autocorrelação: $\\hat{\\beta}_{MQO}$ continua **não-viesado e consistente**! Porém deixa de ser eficiente e os erros-padrão usuais ficam errados -> usar **White (HC)** para heterocedasticidade, **Newey-West (HAC)** para séries temporais ou **MQG (GLS/FGLS)** para ganhar eficiência.',
      'Multicolinearidade imperfeita: NÃO gera viés nem viola Gauss-Markov! Apenas infla $\\text{Var}(\\hat{\\beta}_j)$ (VIF alto), reduzindo estatística $t$ enquanto o teste $F$ conjunto permanece significativo.',
      'Endogeneidade ($\\text{Cov}(X,u) \\neq 0$ — variável omitida, simultaneidade ou erro de medida em $X$): torna MQO **viesado e inconsistente**! Sinal do Viés de Variável Omitida: $\\text{plim}\\,\\hat{\\beta}_1 = \\beta_1 + \\beta_2\\frac{\\text{Cov}(X_1, X_2)}{\\text{Var}(X_1)}$.',
      'VI & MQ2E (2SLS): instrumento $Z$ precisa de **Relevância** ($\\text{Cov}(Z, X) \\neq 0$, 1º estágio forte: $F > 10$) e **Exogeneidade** ($\\text{Cov}(Z, u) = 0$). Estimador IV/Wald simples: $\\hat{\\beta}_{IV} = \\text{Cov}(Z, y)/\\text{Cov}(Z, X)$.',
    ],
    keyFormulas: [
      { label: 'Viés de Variável Omitida & MQO', latex: '\\hat{\\beta} = (X\'X)^{-1}X\'y, \\qquad \\text{Viés}(\\hat{\\beta}_1) = \\beta_2\\,\\frac{\\text{Cov}(x_1, x_2)}{\\text{Var}(x_1)}' },
      { label: 'Estimador IV / 2SLS', latex: '\\hat{\\beta}_{\\text{IV}} = (Z\'X)^{-1}Z\'y, \\qquad \\hat{\\beta}_{\\text{2SLS}} = (X\'P_Z X)^{-1}X\'P_Z y' },
    ],
    fgvProfile:
      'Questões da FGV cobram contas diretas do sinal e magnitude do viés de variável omitida, cálculo numérico de estimador de Wald / IV, diagnóstico de tabela (F alto + t individuais baixos = multicolinearidade) e distinção rigorosa de heterocedasticidade vs. endogeneidade.',
    fgvTraps: [
      'Afirmar que heterocedasticidade ou autocorrelação deixam $\\hat{\\beta}_{MQO}$ VIESADO ou INCONSISTENTE (não causam viés — o problema é variância errada e perda de eficiência!).',
      'Esquecer que erros de medida clássicos apenas na variável DEPENDENTE ($y$) NÃO geram viés em $\\hat{\\beta}$, enquanto erros de medida na variável EXPLICATIVA ($X$) causam **viés de atenuação** para zero!',
      'Achar que o 1º estágio de 2SLS pode ser ignorado ou que instrumento fraco não prejudica (instrumentos fracos explodem a variância e viés em direção ao MQO!).',
    ],
    studyChecklist: [
      'Memorizar a tabela "Problema Econométrico × Efeito em $\\hat{\\beta}$ × Efeito em EP(t/F) × Remédio" para os 4 problemas clássicos.',
      'Treinar FGV #22, cálculo de estimador de Wald e interpretação de teste de Sargan/Hansen (sobreidentificação).',
    ],
    relatedFgvQuestionIds: [22],
    relatedFgvDiscursiveIds: ['fgv-q8'],
  },
  {
    id: 'ee-5',
    subjectId: 'estatistica_econometria',
    modulo: 'II',
    code: 'Est/Econ 5',
    title: 'Econometria de Dados em Painel: Efeitos Fixos, Aleatórios e Teste de Hausman',
    status2024: 'ampliado',
    editalDescription:
      '5. Econometria de dados em painel: modelos de efeitos fixos e aleatórios. Testes de especificação e seleção de modelos.',
    level: 'Avancado',
    estimatedHours: 10,
    prerequisites: [
      'Regressão múltipla MQO e endogeneidade por variável não observada constante no tempo $c_i$',
    ],
    summary:
      'Tema obrigatório em econometria aplicada no BCB (bancos $i$ ao longo de trimestres $t$)! Domine a mecânica algébrica da transformação **Within (Efeitos Fixos)** vs. **Primeiras Diferenças**, a modelagem **GLS (Efeitos Aleatórios)** e os testes de seleção **Hausman** e **Breusch-Pagan (LM)**.',
    coreConcepts: [
      'Estrutura: $y_{it} = X_{it}\\beta + a_i + u_{it}$, onde $a_i$ é heterogeneidade individual não observada fixa no tempo.',
      '**Efeitos Fixos (FE / Within / FD):** permite $\\text{Cov}(a_i, X_{it}) \\neq 0$! Ao subtrair a média temporal $\\bar{y}_i$ (ou tomar $\\Delta y_{it}$), elimina-se $a_i$ (junto com qualquer variável invariante no tempo como sexo, região ou setor). Exige exogeneidade estrita $E[u_{it} | X_{i1},\\dots,X_{iT}, a_i] = 0$.',
      '**Efeitos Aleatórios (RE / GLS):** assume $\\text{Cov}(a_i, X_{it}) = 0$ (efeito individual não correlacionado com os regressores!). Usa transformação quasi-demeaned $\\theta \\in (0, 1)$, preservando coeficientes de variáveis constantes no tempo e sendo mais eficiente que FE se a hipótese valer.',
      '**Seleção de Modelos:** (1) Teste F para dummies individuais (Pooled vs. FE); (2) Teste LM de Breusch-Pagan ($H_0: \\sigma_a^2 = 0$, Pooled vs. RE); (3) **Teste de Hausman** ($H_0: \\text{Cov}(a_i, X_{it}) = 0$, onde RE é consistente e eficiente). Se $p\\text{-valor} < 0,05$, rejeita-se $H_0$ e escolhe-se **FE**!',
    ],
    keyFormulas: [
      { label: 'Transformação Within (FE)', latex: 'y_{it} - \\bar{y}_i = (X_{it} - \\bar{X}_i)\\beta + (u_{it} - \\bar{u}_i)' },
      { label: 'Estatística de Hausman', latex: 'H = (\\hat{\\beta}_{FE} - \\hat{\\beta}_{RE})\'\\big[\\widehat{\\text{Var}}(\\hat{\\beta}_{FE}) - \\widehat{\\text{Var}}(\\hat{\\beta}_{RE})\\big]^{-1}(\\hat{\\beta}_{FE} - \\hat{\\beta}_{RE}) \\sim \\chi^2_k' },
    ],
    fgvProfile:
      'FGV apresenta uma saída ou cenário com bancos/municípios, dá o resultado do Teste de Hausman ($p < 0,01$) e pergunta qual estimador usar e o que acontece com variáveis invariantes no tempo (como região do banco) no modelo FE.',
    fgvTraps: [
      'Inverter a hipótese nula do Teste de Hausman: $H_0$ defende Efeitos ALEATÓRIOS ($\\text{Cov}(a_i, X) = 0$)! Logo REJEITAR $H_0$ manda usar **Efeitos Fixos (FE)**.',
      'Achar que Efeitos Fixos resolve viés de variáveis omitidas QUE VARIAM NO TEMPO ($w_{it}$) ou causalidade reversa contemporânea ($u_{it}$ corr. $X_{it}$).',
      'Tentar estimar o efeito de uma variável invariante no tempo (ex.: distância até a capital) usando o estimador FE tradicional.',
    ],
    studyChecklist: [
      'Dominar decisão completa entre Pooled OLS, Efeitos Fixos (Within vs. FD) e Efeitos Aleatórios via testes F, Breusch-Pagan e Hausman.',
      'Resolver FGV #24 e discursiva Q8.',
    ],
    relatedFgvQuestionIds: [24],
    relatedFgvDiscursiveIds: ['fgv-q8'],
  },
  {
    id: 'ee-4',
    subjectId: 'estatistica_econometria',
    modulo: 'II',
    code: 'Est/Econ 6',
    title: 'Séries Temporais: ARMA/ARIMA, Raiz Unitária, VECM, VAR e Previsão',
    status2024: 'ampliado',
    editalDescription:
      '6. Econometria de séries temporais. Processos estocásticos. Modelos ARMA e ARIMA. Estacionariedade e cointegração. Testes de raiz unitária e VECM. Modelo VAR: estimação, inferência, causalidade de Granger e IRF. Previsão econométrica e avaliação de previsões.',
    level: 'Avancado',
    estimatedHours: 18,
    prerequisites: [
      'Operador defasagem $L$, ruído branco e regressão linear',
      'Conceito de passeio aleatório $Y_t = Y_{t-1} + \\varepsilon_t$',
    ],
    summary:
      'Item MASSIVAMENTE detalhado no Edital nº 1/2026! Cobre toda a cadeia moderna de séries temporais no Banco Central: processos **ARMA/ARIMA (FAC/FACP)**, estacionariedade vs. **raiz unitária (ADF/KPSS)**, regressão espúria vs. **cointegração e VECM**, **VAR** (identificação por Cholesky, Causalidade de Granger, Função de Resposta ao Impulso — IRF e decomposição da variância) e **avaliação de previsões** (**RMSE, MAE, viés de Mincer-Zarnowitz e Teste de Diebold-Mariano**).',
    coreConcepts: [
      'Box-Jenkins (ARMA/ARIMA): em **AR(p)**, a FAC decai exponencial/senoidal e a **FACP (parcial) zera após o lag p**; em **MA(q)**, ocorre o inverso — **FAC zera após o lag q** e a FACP decai. Condição de estacionariedade de AR(1): $|\\phi_1| < 1$.',
      'Raiz Unitária & Testes: **ADF** testa $H_0$: **existe raiz unitária** (não estacionária -> rejeitar $H_0$ indica estacionariedade!); **KPSS** inverte: $H_0$ é **estacionariedade**! Duas séries $I(1)$ independentes regredidas em nível geram **regressão espúria** ($R^2$ e $t$ altos ilusoriamente, $DW \\approx 0$).',
      'Cointegração (Engle-Granger / Johansen) e VECM: quando $Y_t, X_t \\sim I(1)$, mas existe combinação linear $u_t = Y_t - \\beta X_t \\sim I(0)$ (equilíbrio de longo prazo!). O **VECM** inclui o termo de correção de erro $\\alpha(Y_{t-1} - \\beta X_{t-1})$ com $\\alpha < 0$ em $\\Delta Y_t$ para restaurar o equilíbrio.',
      'VAR(p): sistema simétrico onde todas as variáveis dependem de $p$ defasagens próprias e das demais; exige séries estacionárias (ou VEC se cointegradas). **Causalidade de Granger**: teste F conjunto se defasagens de $X$ melhoram previsão de $Y$ (previsibilidade temporal, não necessariamente causalidade estrutural!); **IRF com Cholesky** depende da ordenação recursiva das variáveis (da mais exógena para a mais endógena contemporaneamente).',
      'Avaliação de Previsões (NOVO destaque): **RMSE** ($\\sqrt{\\text{EQM}}$, penaliza erros grandes quadráticos — ótimo sob perda quadrática), **MAE** (robusto a outliers), **Teste de Diebold-Mariano** para comparar acurácia preditiva fora da amostra entre dois modelos rivais.',
    ],
    keyFormulas: [
      { label: 'Estacionariedade AR(1) & VECM', latex: 'Y_t = c + \\phi_1 Y_{t-1} + \\varepsilon_t\\;(|\\phi_1| < 1); \\quad \\Delta y_t = \\Pi y_{t-1} + \\sum_{i=1}^{p-1}\\Gamma_i\\Delta y_{t-i} + \\varepsilon_t' },
      { label: 'Critério RMSE vs. MAE', latex: '\\text{RMSE} = \\sqrt{\\frac{1}{H}\\sum_{h=1}^H (y_{t+h} - \\hat{y}_{t+h})^2}, \\qquad \\text{MAE} = \\frac{1}{H}\\sum_{h=1}^H |y_{t+h} - \\hat{y}_{t+h}|' },
    ],
    fgvProfile:
      'FGV adora identificar modelos AR(p) vs. MA(q) pela FAC/FACP, inverter $H_0$ dos testes ADF vs. KPSS em tabelas de resultados, explicar regressão espúria vs. VECM e cobrar a sensibilidade da IRF de Cholesky à ordenação das variáveis.',
    fgvTraps: [
      'Inverter $H_0$ do ADF e do KPSS: no ADF, $p < 0,05$ significa estacionária (rejeitou raiz unitária); no KPSS, $p < 0,05$ significa NÃO-estacionária (rejeitou estacionariedade)!',
      'Achar que Causalidade de Granger significa causalidade econômica estrutural (ela testa apenas precedência temporal/poder preditivo incremental!).',
      'Diferenciar variáveis cointegradas em um VAR em primeiras diferenças sem o Termo de Correção de Erro (gera erro de especificação ao jogar fora a relação de equilíbrio de longo prazo!).',
    ],
    studyChecklist: [
      'Decorar padrão teórico exato de FAC e FACP para AR(p), MA(q) e ARMA(p,q).',
      'Dominar ADF vs. KPSS, Engle-Granger/Johansen/VECM, Cholesky no VAR e Diebold-Mariano.',
    ],
    relatedFgvQuestionIds: [23],
    relatedFgvDiscursiveIds: ['fgv-q9'],
  },

  // ==================== TURNO DA TARDE — DISCURSIVA FGV (40 PTS · ITEM 11) ====================
  {
    id: 'disc-fgv',
    subjectId: 'discursivas_fgv',
    modulo: 'Discursiva',
    code: 'Disc 11.1–11.9',
    title: 'Prova Discursiva Padrão FGV (2 Questões × 30 Linhas · Só Módulo II)',
    status2024: 'ampliado',
    editalDescription:
      'Item 11.1: 2 questões discursivas, até 30 linhas cada, até 20 pontos cada, tendo por objeto apenas Conhecimentos Específicos (Módulo II), adequadas às atribuições do cargo (Item 11.7). Mínimo de 10,00 pts em CADA questão (Item 11.9). Turno da tarde: 16h–20h.',
    level: 'Avancado',
    estimatedHours: 14,
    prerequisites: [
      'Domínio integrado de Macroeconomia, Microeconomia, Finanças e Econometria (Módulo II)',
      'Clareza técnica e capacidade de síntese estruturada por alíneas (a), (b) e (c) dentro de 30 linhas',
    ],
    summary:
      'Na prova real do dia 11/04/2027 (16h–20h), a Prova Discursiva FGV vale **40,00 pontos** (~28,6% de todos os 140 pts do certame, mais que todo o Módulo I de Gerais!) e elimina quem fizer menos de **10,00 pontos em qualquer uma das duas questões** (Item 11.9). Diferente do modelo antigo de redação longa, aqui são **2 questões técnicas de estudo de caso** exclusivamente do Anexo I Específico do Perfil 2 conectadas às funções do Auditor do BCB (Lei nº 9.650/1998).',
    coreConcepts: [
      'Regra de Corte Eliminatório: apenas **30 candidatos da Ampla Concorrência** (com equalização de gênero $\\ge 50\\%$ se aplicável — Item 11.10) terão a discursiva corrigida no Perfil 2 (Brasília/DF).',
      'Estrutura vencedora em até 30 linhas: dedicar ~8–10 linhas objetivas por alínea ((a), (b), (c)), usando explicitamente os marcadores "(a)", "(b)" e "(c)" para facilitar o espelho do examinador FGV.',
      'Vínculo com o Cargo (Item 11.7 & Lei 9.650/98 Art. 3º): sempre fechar a análise conectando o modelo teórico à formulação/execução de política monetária, cambial, creditícia, dívida pública ou estabilidade do SFN no Banco Central.',
      'Item 11.7.2 & 11.2–11.4: zero pontuação ou desconto pesado para abordagem tangencial, divagação filosófica, colagem do enunciado, caneta fora do padrão transparente azul/preta ou qualquer assinatura/rubrica identificadora na folha definitiva.',
    ],
    keyFormulas: [
      { label: 'Pontuação Total & Corte Mínimo', latex: '\\text{Discursiva} = Q_1 + Q_2 \\le 40,00\\text{ pts} \\quad (\\text{exige } Q_1 \\ge 10,00 \\text{ e } Q_2 \\ge 10,00)' },
    ],
    fgvProfile:
      'A FGV corrige por checklist técnico estrito (espelho de termos-chave por alínea) somado à fluência e coerência da exposição — premiando densidade técnica objetiva em 25–29 linhas e punindo severamente "encher linguiça".',
    fgvTraps: [
      'Escrever introdução genérica de 6 linhas repetindo o enunciado (desperdiça espaço precioso das 30 linhas e aciona desconto por colagem do Item 11.7.2!).',
      'Ir bem em uma questão (17/20) e zerar ou tirar 9,5 na outra — o mínimo de 10,00 pontos do Item 11.9 vale em CADA questão isoladamente!',
      'Assinar ou fazer qualquer sinal identificador na Folha de Textos Definitivos (eliminação automática — Item 11.4).',
    ],
    studyChecklist: [
      'Treinar no mínimo 1 questão por semana cronometrada (max. 90 min rascunho + transcrição) na folha FGV impressa de 30 linhas.',
      'Usar os 18 estudos de caso da aba Discursivas (Q1 a Q18) no modo sem spoiler e checar todos os termos-chave do espelho após concluir.',
    ],
    relatedFgvQuestionIds: [],
    relatedFgvDiscursiveIds: ['fgv-q1', 'fgv-q3', 'fgv-q6', 'fgv-q10', 'fgv-q17'],
  },
];

/**
 * Mapeia IDs legados (usados por benchmarks 2024 / questoes 2024) para o tópico
 * correspondente no novo Edital nº 1/2026 (Perfil 2 · Banca FGV).
 */
export const LEGACY_TO_2026_TOPIC_MAP: Record<string, string> = {
  'fe-1': 'mac-contab',
  'fe-2': 'mac-2',
  'fe-3': 'mic-1',
  'fe-4': 'mic-1',
  'le-1': 'rlm-1',
  'le-2': 'rlm-3',
  'le-3': 'rlm-2',
  'da-1': 'leg-1',
  'da-2': 'leg-2',
  'da-3': 'leg-1',
  'da-4': 'leg-3',
  'mac-3': 'mac-2',
  'mic-5': 'fin-2',
  'fin-7': 'fin-6',
  'ee-6': 'ee-asympt',
  'disc-p3': 'disc-fgv',
  'disc-p4': 'disc-fgv',
};

export function resolve2026TopicTarget(
  subjectId?: string,
  topicId?: string
): { subjectId: Syllabus2026SubjectId | 'all'; topicId: string | null } {
  const mappedTopicId = topicId ? LEGACY_TO_2026_TOPIC_MAP[topicId] ?? topicId : null;
  if (mappedTopicId) {
    const found = SYLLABUS_2026_TOPICS.find((t) => t.id === mappedTopicId);
    if (found) {
      return { subjectId: found.subjectId, topicId: found.id };
    }
  }

  const subjectMap: Record<string, Syllabus2026SubjectId> = {
    logica_estatistica: 'rlm',
    direito_adm: 'legislacao_etica',
    fundamentos_econ: 'macroeconomia',
    discursivas: 'discursivas_fgv',
  };

  if (subjectId && subjectId !== 'all') {
    const normalizedSubj = (subjectMap[subjectId] ?? subjectId) as Syllabus2026SubjectId;
    const valid = SYLLABUS_2026_SUBJECTS.some((s) => s.id === normalizedSubj);
    if (valid) {
      const first = SYLLABUS_2026_TOPICS.find((t) => t.subjectId === normalizedSubj);
      return { subjectId: normalizedSubj, topicId: first?.id ?? null };
    }
  }

  return { subjectId: 'all', topicId: SYLLABUS_2026_TOPICS[0]?.id ?? null };
}

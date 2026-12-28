import { FgvQuestionItem } from '../types';

export const FGV_QUESTIONS: FgvQuestionItem[] = [
  // ==================== LÍNGUA PORTUGUESA (P1) ====================
  {
    id: 1,
    prova: 'P1',
    subjectId: 'portugues',
    topicId: 'pt-1',
    editalRef: 'Português 1–2 · Inferência lógica e argumentação (Estilo FGV)',
    contextText:
      '“Em regimes de metas para a inflação, a credibilidade da autoridade monetária não decorre apenas da fixação de juros básicos elevados em episódios críticos, mas sobretudo da consistência entre o diagnóstico comunicado ao público e as decisões efetivamente tomadas. Quando essa coerência se rompe, o custo da desinflação tende a crescer, porque os agentes passam a incorporar prêmios de risco adicionais ao formar preços e salários.”',
    command:
      'Com base estritamente na estrutura argumentativa do texto acima, é INCORRETO afirmar que:',
    options: [
      {
        letter: 'A',
        text: 'A comunicação consistente com as decisões é condição relevante para a credibilidade do banco central.',
        trapNote: 'Inferência válida e literal ("sobretudo da consistência entre o diagnóstico comunicado... e as decisões").',
      },
      {
        letter: 'B',
        text: 'A elevação isolada da taxa básica de juros em momentos críticos é insuficiente, por si só, para assegurar plena credibilidade.',
        trapNote: 'Correta segundo o trecho: "não decorre apenas da fixação de juros básicos elevados".',
      },
      {
        letter: 'C',
        text: 'A perda de coerência comunicacional pode encarecer o processo de redução da inflação por meio do comportamento defensivo dos agentes.',
        trapNote: 'Correta: traduz "o custo da desinflação tende a crescer, porque os agentes passam a incorporar prêmios...".',
      },
      {
        letter: 'D',
        text: 'Caso a autoridade monetária mantenha plena coerência comunicacional, os prêmios de risco desaparecerão integralmente de preços e salários.',
        trapNote: 'GABARITO (INCORRETO afirmar). Clássica falácia de negação do antecedente / extrapolação extrema da FGV: dizer que romper X aumenta prêmios não garante que manter X zere todo prêmio de risco.',
      },
      {
        letter: 'E',
        text: 'A formação de salários e preços responde à percepção dos agentes quanto à postura da autoridade monetária.',
        trapNote: 'Correta: explicitada no fechamento ("os agentes passam a incorporar prêmios de risco adicionais ao formar preços e salários").',
      },
    ],
    correctOption: 'D',
    requiredLevel: 'Intermediario',
    prerequisites: [
      'Distinção entre condição necessária/suficiente na interpretação de texto',
      'Leitura atenta de comandos negativos ("INCORRETO", "EXCETO")',
    ],
    quickVerdict:
      'Alternativa D — comete extrapolação absoluta ("desaparecerão integralmente") e falácia lógica a partir da condicional "quando se rompe".',
    solutionSteps: [
      'Sublinhe o comando negativo: o examinador pede a assertiva INCORRETA.',
      'Observe as expressões atenuantes do texto: "não decorre apenas", "tende a crescer", "prêmios de risco adicionais".',
      'A alternativa D converte uma relação de agravamento ("se romper coerência -> cresce custo e surgem prêmios adicionais") em garantia absoluta inversa ("coerência -> zero prêmio"), o que o texto jamais sustenta.',
    ],
    fgvTrapAlert:
      'FGV adora misturar alternativas economicamente plausíveis com conclusões lógicas exageradas ("integralmente", "sempre", "elimina").',
    tags: ['Interpretação FGV', 'Comando Negativo', 'Extrapolação'],
  },
  {
    id: 2,
    prova: 'P1',
    subjectId: 'portugues',
    topicId: 'pt-2',
    editalRef: 'Português 4–6 · Semântica de conectores e preposições (Estilo FGV)',
    contextText:
      'Considere o período: “Conquanto os indicadores de liquidez bancária permanecessem confortáveis, o comitê de estabilidade decidiu calibrar o colchão contracíclico, à medida que o crédito corporativo acelerava acima da tendência histórica.”',
    command:
      'Assinale a reescrita em que foram preservados simultaneamente a correção gramatical e o sentido lógico original dos conectores destacados.',
    options: [
      {
        letter: 'A',
        text: 'Uma vez que os indicadores de liquidez bancária permanecessem confortáveis, o comitê decidiu calibrar o colchão, na medida em que o crédito corporativo acelerava.',
        trapNote: 'Duplo erro típico FGV: trocou concessão ("conquanto" = embora) por causa ("uma vez que") e proporção ("à medida que") por causa ("na medida em que").',
      },
      {
        letter: 'B',
        text: 'Embora os indicadores de liquidez bancária permanecessem confortáveis, o comitê de estabilidade decidiu calibrar o colchão contracíclico, à proporção que o crédito corporativo acelerava acima da tendência histórica.',
        trapNote: 'GABARITO! "Embora" preserva exatamente o valor concessivo de "conquanto", e "à proporção que" preserva a gradação proporcional de "à medida que".',
      },
      {
        letter: 'C',
        text: 'Posto que os indicadores de liquidez bancária permanecem confortáveis, o comitê calibrava o colchão, dado que o crédito corporativo acelerou.',
        trapNote: 'Embora "posto que" seja concessivo na norma culta, a troca de "à medida que" (proporcionalidade contínua) por "dado que" (causa pontual) e a mudança dos tempos verbais alteram o sentido.',
      },
      {
        letter: 'D',
        text: 'À vista de indicadores confortáveis de liquidez bancária, o comitê decidiu calibrar o colchão contracíclico, conquanto o crédito corporativo acelerasse.',
        trapNote: 'Inverteu o conector concessivo de oração: transformou o fato que justificou o aperto (aceleração do crédito) em concessão.',
      },
      {
        letter: 'E',
        text: 'Caso os indicadores de liquidez bancária permanecessem confortáveis, o comitê decidiria calibrar o colchão, segundo o crédito corporativo acelerava.',
        trapNote: 'Trocou concessão real por hipótese condicional ("Caso... decidiria") e usou "segundo" (conformidade) no lugar de proporção.',
      },
    ],
    correctOption: 'B',
    requiredLevel: 'Intermediario',
    prerequisites: [
      'Conjunções concessivas (embora, conquanto, posto que, ainda que)',
      'Diferença entre "à medida que" (proporcional) e "na medida em que" (causal)',
    ],
    quickVerdict:
      'Alternativa B — "conquanto" = concessão ("embora") e "à medida que" = proporcionalidade ("à proporção que").',
    solutionSteps: [
      'Identifique o valor semântico de "conquanto": é sinônimo exato de "embora / ainda que / mesmo que" (concessão), exigindo subjuntivo.',
      'Identifique "à medida que": expressa simultaneidade proporcional (quanto mais acelera o crédito, mais calibra o colchão), equivalente a "à proporção que".',
      'Elimine A ("na medida em que" = causa), C/D (trocam causa/concessão) e E (introduz condição hipotética "Caso").',
    ],
    fgvTrapAlert:
      'Em Português FGV, "à medida que" (proporção) vs. "na medida em que" (causa = visto que) e "conquanto / posto que" (concessão) caem repetidamente.',
    tags: ['Conectores', 'Reescrita FGV', 'Semântica'],
  },
  {
    id: 3,
    prova: 'P1',
    subjectId: 'portugues',
    topicId: 'pt-4',
    editalRef: 'Português 5–6 · Sintaxe, voz verbal e precisão semântica (Estilo FGV)',
    command:
      'Assinale a frase redigida de acordo com a norma culta e que NÃO apresenta ambiguidade estrutural nem alteração indevida de sentido na voz verbal.',
    options: [
      {
        letter: 'A',
        text: 'O analista informou o diretor sobre o relatório que redigiu em seu gabinete antes da reunião.',
        trapNote: 'Ambiguidade clássica FGV: "em seu gabinete" refere-se ao gabinete do analista ou do diretor? ("seu" ambíguo).',
      },
      {
        letter: 'B',
        text: 'Analisou-se cuidadosamente as séries históricas de inadimplência do sistema financeiro nacional.',
        trapNote: 'Erro de concordância na voz passiva sintética: o verbo deve concordar com o sujeito paciente plural ("Analisaram-se cuidadosamente as séries").',
      },
      {
        letter: 'C',
        text: 'Visando o equilíbrio das contas externas, o banco central ajustou as intervenções cambiais que lhe cabiam.',
        trapNote: 'Erro de regência: no sentido de "ter por objetivo / almejar", o verbo "visar" é transitivo indireto na norma padrão culta ("Visando ao equilíbrio").',
      },
      {
        letter: 'D',
        text: 'Os dados macroeconômicos cujos impactos o comitê avaliou ontem embasaram a decisão sobre a taxa básica.',
        trapNote: 'GABARITO! "Cujos" concorda com o termo seguinte ("impactos") sem artigo nem ambiguidade ("impactos dos dados"), verbo concordando corretamente e redação clara.',
      },
      {
        letter: 'E',
        text: 'Haviam cerca de doze variáveis defasadas no modelo econométrico apresentado à diretoria.',
        trapNote: 'Erro de impessoalidade do verbo "haver" no sentido de existir ("Havia cerca de doze variáveis", invariável no singular).',
      },
    ],
    correctOption: 'D',
    requiredLevel: 'Intermediario',
    prerequisites: [
      'Uso do pronome relativo "cujo" (posse, sem artigo posposto)',
      'Concordância com voz passiva sintética ("se") e verbo "haver" impessoal',
    ],
    quickVerdict:
      'Alternativa D — única sem erro gramatical ("Analisou-se as séries", "Visando o", "Haviam") nem ambiguidade pronominal ("seu gabinete").',
    solutionSteps: [
      'Em A, o possessivo "seu" gera dupla referência possível (do analista ou do diretor).',
      'Em B, "as séries históricas" é sujeito paciente de voz passiva sintética -> exige "Analisaram-se".',
      'Em C, "visar" = objetivar pede preposição "a" ("Visando ao equilíbrio").',
      'Em E, "haver" = existir é impessoal -> "Havia cerca de...".',
      'Resta D: "cujos impactos" equivale a "os impactos dos dados", com regência e concordância perfeitas.',
    ],
    fgvTrapAlert:
      'FGV testa ambiguidade de possessivos ("seu/sua") e concordância de voz passiva sintética lado a lado na mesma questão.',
    tags: ['Ambiguidade', 'Concordância', 'Pronome Relativo'],
  },

  // ==================== LÓGICA E ESTATÍSTICA (P1) ====================
  {
    id: 4,
    prova: 'P1',
    subjectId: 'logica_estatistica',
    topicId: 'le-1',
    editalRef: 'Lógica e Estatística 1.1–1.3 · Lógica Proposicional (Estilo FGV)',
    command:
      'Considere a afirmação: “Se o Banco Central eleva a taxa básica de juros, então a demanda agregada desacelera e as expectativas de inflação convergem à meta.” A negação lógica equivalente a essa proposição é:',
    options: [
      {
        letter: 'A',
        text: 'Se o Banco Central não eleva a taxa básica de juros, então a demanda agregada não desacelera ou as expectativas de inflação não convergem à meta.',
        trapNote: 'Erro clássico: a negação de uma condicional NUNCA é outra condicional ("Se... então...").',
      },
      {
        letter: 'B',
        text: 'O Banco Central eleva a taxa básica de juros, e a demanda agregada não desacelera ou as expectativas de inflação não convergem à meta.',
        trapNote: 'GABARITO! $\\neg(P \\rightarrow (Q \\land R)) \\equiv P \\land \\neg(Q \\land R) \\equiv P \\land (\\neg Q \\lor \\neg R)$ (regra do "MANÉ" + De Morgan).',
      },
      {
        letter: 'C',
        text: 'O Banco Central eleva a taxa básica de juros, e a demanda agregada não desacelera e as expectativas de inflação não convergem à meta.',
        trapNote: 'Falhou em aplicar a Lei de De Morgan sobre a conjunção $(Q \\land R)$: manteve "e" em vez de trocar para "ou".',
      },
      {
        letter: 'D',
        text: 'O Banco Central não eleva a taxa básica de juros, e a demanda agregada desacelera ou as expectativas de inflação convergem à meta.',
        trapNote: 'Negou o antecedente em vez de mantê-lo verdadeiro.',
      },
      {
        letter: 'E',
        text: 'Se a demanda agregada não desacelera ou as expectativas não convergem à meta, então o Banco Central não eleva a taxa básica de juros.',
        trapNote: 'Esta é a CONTRAPOSITIVA ($\\neg(Q \\land R) \\rightarrow \\neg P$), isto é, a EQUIVALÊNCIA da frase original — e não a sua negação!',
      },
    ],
    correctOption: 'B',
    requiredLevel: 'Basico',
    prerequisites: [
      'Tabela-verdade da condicional $P \\rightarrow X$',
      'Negação da condicional e Leis de De Morgan',
    ],
    quickVerdict:
      'Alternativa B — nega-se $P \\rightarrow (Q \\land R)$ mantendo $P$ e negando $(Q \\land R)$ por De Morgan: $P \\land (\\neg Q \\lor \\neg R)$.',
    solutionSteps: [
      'Represente simbolicamente: $P$ = "BC eleva juros", $Q$ = "demanda desacelera", $R$ = "expectativas convergem". Original: $P \\rightarrow (Q \\land R)$.',
      'A negação da condicional $A \\rightarrow B$ ocorre apenas quando $A$ é verdadeiro e $B$ é falso: $A \\land \\neg B$.',
      'Logo, $\\neg[P \\rightarrow (Q \\land R)] \\equiv P \\land \\neg(Q \\land R)$.',
      'Pela Lei de De Morgan, $\\neg(Q \\land R) \\equiv (\\neg Q \\lor \\neg R)$. Portanto: $P \\land (\\neg Q \\lor \\neg R)$.',
    ],
    formulaLatex: '\\neg\\big(P \\rightarrow (Q \\land R)\\big) \\equiv P \\land (\\neg Q \\lor \\neg R)',
    fgvTrapAlert:
      'Em 2024 o Cebraspe não cobrou Lógica Formal na P1; na FGV essa é praticamente presença obrigatória. Atenção extra à alternativa E (confundir negação com contrapositiva).',
    tags: ['Lógica Proposicional', 'De Morgan', 'Ponto Cego 2024'],
  },
  {
    id: 5,
    prova: 'P1',
    subjectId: 'logica_estatistica',
    topicId: 'le-3',
    editalRef: 'Lógica e Estatística 2.5–2.6 · Probabilidade Condicional e Teorema de Bayes',
    command:
      'Em uma supervisão bancária, 20% das operações de uma carteira pertencem à faixa de alto risco ($R$) e 80% à faixa de baixo risco ($\\bar{R}$). Um algoritmo de alerta antecipado dispara sinal ($A$) para 90% das operações de alto risco e para 15% das operações de baixo risco. Selecionada ao acaso uma operação que disparou alerta ($A$), a probabilidade de ela ser efetivamente de alto risco é igual a:',
    options: [
      { letter: 'A', text: '30%.', trapNote: '30% é a probabilidade marginal $P(A) = 0,18 + 0,12 = 0,30$, não a condicional $P(R|A)$.' },
      { letter: 'B', text: '45%.', trapNote: 'Distrator numérico comum ao errar ponderação da base.' },
      { letter: 'C', text: '60%.', trapNote: 'GABARITO! $P(R|A) = \\frac{0,20 \\times 0,90}{0,20 \\times 0,90 + 0,80 \\times 0,15} = \\frac{0,18}{0,30} = 0,60 = 60\\%$.' },
      { letter: 'D', text: '75%.', trapNote: 'Distrator que ignora o peso menor (20%) da classe de alto risco na carteira.' },
      { letter: 'E', text: '90%.', trapNote: 'Confunde $P(R|A)$ com a sensibilidade do teste $P(A|R) = 90\\%$ (falácia da inversa!).' },
    ],
    correctOption: 'C',
    requiredLevel: 'Intermediario',
    prerequisites: [
      'Probabilidade condicional $P(R|A) = P(R \\cap A)/P(A)$',
      'Teorema da Probabilidade Total e Teorema de Bayes',
    ],
    quickVerdict:
      'Alternativa C (60%) — aplica diretamente o Teorema de Bayes ponderando falsos positivos nos 80% de baixo risco.',
    solutionSteps: [
      'Calcule a parcela de alertas verdadeiros (alto risco com sinal): $P(A \\cap R) = 0,20 \\times 0,90 = 0,18$.',
      'Calcule os falsos positivos (baixo risco com sinal): $P(A \\cap \\bar{R}) = 0,80 \\times 0,15 = 0,12$.',
      'Probabilidade total de alerta: $P(A) = 0,18 + 0,12 = 0,30$.',
      'Aplicando Bayes: $P(R|A) = \\frac{0,18}{0,30} = 0,60 = 60\\%$.',
    ],
    formulaLatex: 'P(R \\mid A) = \\frac{P(A \\mid R)P(R)}{P(A \\mid R)P(R) + P(A \\mid \\bar{R})P(\\bar{R})} = \\frac{0{,}18}{0{,}18 + 0{,}12} = 0{,}60',
    fgvTrapAlert:
      'A FGV quase sempre coloca $P(A|R) = 90\\%$ ou $P(A) = 30\\%$ entre as alternativas como armadilhas imediatas.',
    tags: ['Teorema de Bayes', 'Probabilidade Condicional'],
  },
  {
    id: 6,
    prova: 'P1',
    subjectId: 'logica_estatistica',
    topicId: 'le-2',
    editalRef: 'Lógica e Estatística 1 & 2 · Combinatória + Propriedades de Dispersão',
    command:
      'Uma diretoria do BCB possui 5 auditores sêniores e 4 analistas juniores. Deseja-se formar uma comissão técnica de 4 membros que conte com PELO MENOS 3 auditores sêniores. O número total de comissões distintas que podem ser formadas é:',
    options: [
      { letter: 'A', text: '15.', trapNote: 'Considerou apenas C(5,3) + C(5,4) sem combinar com a escolha do júnior.' },
      { letter: 'B', text: '40.', trapNote: 'Calculou apenas o caso de exatamente 3 sêniores ($10 \\times 4 = 40$), esquecendo o caso de 4 sêniores.' },
      { letter: 'C', text: '45.', trapNote: 'GABARITO! $(3\\text{ sêniores} + 1\\text{ júnior}) = C(5,3)\\cdot C(4,1) = 40$, somado a $(4\\text{ sêniores}) = C(5,4) = 5 \\Rightarrow 45$.' },
      { letter: 'D', text: '126.', trapNote: 'É $C(9,4)$ — total de comissões sem restrição alguma.' },
      { letter: 'E', text: '245.', trapNote: 'Multiplicou onde deveria somar ou aplicou arranjo com ordem.' },
    ],
    correctOption: 'C',
    requiredLevel: 'Basico',
    prerequisites: [
      'Combinação simples $C(n,p) = \\frac{n!}{p!(n-p)!}$',
      'Partição de casos disjuntos ("pelo menos 3")',
    ],
    quickVerdict:
      'Alternativa C (45) — em "pelo menos 3", particiona-se em casos disjuntos: exatamente 3 sêniores (40) + exatamente 4 sêniores (5).',
    solutionSteps: [
      'A ordem na comissão não importa, logo usamos combinações simples.',
      'Caso 1 (3 sêniores e 1 júnior): $C(5,3) \\times C(4,1) = 10 \\times 4 = 40$.',
      'Caso 2 (4 sêniores e 0 júnior): $C(5,4) \\times C(4,0) = 5 \\times 1 = 5$.',
      'Total = $40 + 5 = 45$ comissões.',
    ],
    formulaLatex: '\\binom{5}{3}\\binom{4}{1} + \\binom{5}{4}\\binom{4}{0} = 10\\cdot 4 + 5\\cdot 1 = 45',
    fgvTrapAlert:
      'Armadilha clássica FGV: a alternativa B (40) é exatamente o resultado de esquecer a expressão "PELO MENOS" e calcular apenas "exatamente 3".',
    tags: ['Análise Combinatória', 'Contagem'],
  },

  // ==================== DIREITO ADMINISTRATIVO (P1) ====================
  {
    id: 7,
    prova: 'P1',
    subjectId: 'direito_adm',
    topicId: 'da-1',
    editalRef: 'Direito Administrativo 2–3 · Autonomia do BCB (LC nº 179/2021)',
    command:
      'À luz da Lei Complementar nº 179/2021, que dispõe sobre os objetivos e a autonomia do Banco Central do Brasil, assinale a afirmativa CORRETA.',
    options: [
      {
        letter: 'A',
        text: 'O Banco Central permanece como autarquia vinculada ao Ministério da Fazenda, cabendo ao seu Presidente status formal de Ministro de Estado.',
        trapNote: 'Falso: a LC nº 179/2021 retirou a vinculação ministerial e extinguiu o status de Ministro de Estado.',
      },
      {
        letter: 'B',
        text: 'A estabilidade de preços e a suavização das flutuações econômicas possuem exatamente a mesma hierarquia legal entre os objetivos da autarquia.',
        trapNote: 'Falso: o objetivo FUNDAMENTAL é assegurar a estabilidade de preços; estabilidade financeira, suavização de flutuações e pleno emprego são objetivos acessórios ("sem prejuízo do objetivo fundamental").',
      },
      {
        letter: 'C',
        text: 'O Banco Central é autarquia de natureza especial dotada de autonomia técnica, operacional, administrativa e financeira, com mandatos fixos de 4 anos não coincidentes com o do Presidente da República.',
        trapNote: 'GABARITO! Reproduz fielmente os arts. 1º, 3º, 4º e 6º da LC nº 179/2021.',
      },
      {
        letter: 'D',
        text: 'Os dirigentes do Banco Central podem ser exonerados ad nutum pelo Presidente da República em caso de divergência quanto à condução da taxa Selic.',
        trapNote: 'Falso: não há exoneração imotivada; a demissão antes do término do mandato só ocorre nas hipóteses estritas do art. 5º (pedido, incapacidade permanente, condenação transitada ou insuficiência recorrente aprovada pelo Senado).',
      },
      {
        letter: 'E',
        text: 'Compete privativamente ao Banco Central fixar anualmente o centro e os intervalos de tolerância da meta de inflação no País.',
        trapNote: 'Falso: quem define as metas de inflação continua sendo o Conselho Monetário Nacional (CMN); o BCB executa a política monetária para cumpri-las.',
      },
    ],
    correctOption: 'C',
    requiredLevel: 'Basico',
    prerequisites: ['Administração Indireta (Autarquias)', 'LC nº 179/2021'],
    quickVerdict:
      'Alternativa C — sintetiza a natureza jurídica especial, os 4 pilares da autonomia e os mandatos fixos não coincidentes do BCB.',
    solutionSteps: [
      'Art. 6º da LC 179/2021: BCB é autarquia de natureza especial sem vinculação a Ministério e com autonomia técnica, operacional, administrativa e financeira.',
      'Art. 1º: Objetivo fundamental = estabilidade de preços. Sem prejuízo dele = zelar pela estabilidade/eficiência do SFN, suavizar flutuações e fomentar o pleno emprego.',
      'Arts. 3º e 4º: Diretoria Colegiada (9 membros, mandato de 4 anos, permitida 1 recondução), sabatina no Senado e início não coincidente.',
    ],
    fgvTrapAlert:
      'Na FGV, questões de Direito Administrativo no BCB cruzam princípios gerais de autarquia com a literalidade específica da LC 179/2021.',
    tags: ['LC 179/2021', 'Autarquia Especial', 'BCB'],
  },
  {
    id: 8,
    prova: 'P1',
    subjectId: 'direito_adm',
    topicId: 'da-2',
    editalRef: 'Direito Administrativo 4 & 6 · Atos e Improbidade (Lei nº 14.230/2021)',
    command:
      'Durante inspeção interna no setor de licitações, constatou-se que determinado agente público deixou de observar formalidade legal sem intenção de lesar o erário, causando prejuízo material meramente por negligência leve, sem comprovação de dolo específico. Considerando o regime jurídico vigente da Lei de Improbidade Administrativa (Lei nº 8.429/1992 com redação da Lei nº 14.230/2021), essa conduta:',
    options: [
      {
        letter: 'A',
        text: 'Configura ato de improbidade administrativa na modalidade culposa que causa lesão ao erário (art. 10).',
        trapNote: 'Desatualizado: a Lei nº 14.230/2021 aboliu a modalidade culposa inclusive no art. 10.',
      },
      {
        letter: 'B',
        text: 'Exige comprovação de dolo específico — vontade livre e consciente de alcançar o resultado ilícito — para configurar improbidade administrativa, podendo, sem dolo, gerar apenas responsabilização disciplinar ou civil ordinária.',
        trapNote: 'GABARITO! Pelo § 1º e § 2º do art. 1º da LIA reformada, apenas condutas dolosas tipificam improbidade; o mero exercício da função sem dolo específico afasta a LIA (sem prejuízo de eventual PAD/ressarcimento).',
      },
      {
        letter: 'C',
        text: 'Caracteriza automaticamente improbidade por violação a princípios administrativos, pois o art. 11 dispensa análise de elemento subjetivo.',
        trapNote: 'Falso: o art. 11 também exige dolo específico e passou a ter rol taxativo ("e somente nas hipóteses").',
      },
      {
        letter: 'D',
        text: 'Permite aplicação cumulativa das sanções de perda da função pública e suspensão dos direitos políticos diretamente pela comissão de sindicância do órgão.',
        trapNote: 'Falso: sanções da LIA dependem de ação judicial, não podendo ser aplicadas por comissão administrativa.',
      },
      {
        letter: 'E',
        text: 'Presume o dolo quando há prejuízo quantificável acima de cinco salários mínimos.',
        trapNote: 'Falso: a lei veda expressamente a presunção de dolo ou culpabilidade objetiva por mero dano ou ilegalidade.',
      },
    ],
    correctOption: 'B',
    requiredLevel: 'Intermediario',
    prerequisites: ['Reforma da LIA pela Lei nº 14.230/2021', 'Independência entre esferas administrativa, civil e de improbidade'],
    quickVerdict:
      'Alternativa B — após a Lei nº 14.230/2021 não existe improbidade culposa; exige-se dolo específico, restando eventual apuração disciplinar/civil comum.',
    solutionSteps: [
      'A FGV adora casos práticos cobrando jurisprudência e reformas recentes como a Lei nº 14.230/2021.',
      'Regra vigente (art. 1º, §§ 1º e 2º da LIA): exige-se dolo específico (vontade livre e consciente de alcançar o resultado ilícito tipificado nos arts. 9º, 10 ou 11).',
      'Mera culpa/negligência leve afasta a LIA, embora possa ser apurada em PAD (Lei 8.112/90) se violar dever funcional.',
    ],
    fgvTrapAlert:
      'Muitos candidatos ainda erram o art. 10 antigo que previa "ação ou omissão, dolosa ou culposa" — hoje só há improbidade com DOLO.',
    tags: ['Improbidade Administrativa', 'Lei 14.230/2021'],
  },
  {
    id: 9,
    prova: 'P1',
    subjectId: 'direito_adm',
    topicId: 'da-4',
    editalRef: 'Direito Administrativo 7–11 · LAI, LGPD e Conflito de Interesses',
    command:
      'Um ex-Diretor do Banco Central solicita, dois meses após deixar o cargo, autorização para prestar consultoria estratégica a uma instituição financeira privada que estava diretamente sujeita à regulação de sua diretoria. Com base na Lei nº 12.813/2013 (Conflito de Interesses) e na LGPD/LAI, assinale a opção CORRETA.',
    options: [
      {
        letter: 'A',
        text: 'Após a exoneração, não subsiste qualquer restrição temporal ao ex-dirigente, salvo em relação a sigilo fiscal da Receita Federal.',
        trapNote: 'Falso: o art. 6º da Lei nº 12.813/2013 impõe quarentena pós-cargo de 6 meses (e dever permanente quanto a informação privilegiada).',
      },
      {
        letter: 'B',
        text: 'A vedação de atuação privada relacionada à área de competência dura exatamente 12 meses contados da publicação da exoneração.',
        trapNote: 'Falso: na Lei nº 12.813/2013 (com redação federal geral), a quarentena legal é de 6 meses (não 12 meses).',
      },
      {
        letter: 'C',
        text: 'Subsiste período de impedimento (quarentena) de 6 meses após o desligamento para atuar perante o órgão ou prestar serviço a instituição regulada em matéria vinculada à competência da diretoria, sem prejuízo da vedação permanente de divulgar informação privilegiada.',
        trapNote: 'GABARITO! Combina exatamente o prazo de 6 meses (art. 6º, II) e a vedação sem prazo limite para uso de informação privilegiada (art. 6º, I).',
      },
      {
        letter: 'D',
        text: 'Nos termos da LAI, qualquer cidadão tem acesso imediato, sem restrição alguma, às notas preparatórias individuais de fiscalização bancária sobre riscos de liquidez de banco específico em monitoramento sigiloso.',
        trapNote: 'Falso: a LAI resguarda hipóteses legais de sigilo bancário, comercial e documentos preparatórios cujo sigilo é imprescindível à estabilidade financeira.',
      },
      {
        letter: 'E',
        text: 'Pela LGPD, o Banco Central depende sempre de consentimento prévio e expresso de cada correntista para receber relatórios cadastrais necessários à supervisão prudencial prevista em lei.',
        trapNote: 'Falso: art. 7º, II e III da LGPD dispensam consentimento para cumprimento de obrigação legal/regulatória e execução de políticas públicas pela administração pública.',
      },
    ],
    correctOption: 'C',
    requiredLevel: 'Intermediario',
    prerequisites: ['Lei nº 12.813/2013 (art. 6º)', 'Bases legais da LGPD e exceções de sigilo na LAI'],
    quickVerdict:
      'Alternativa C — quarentena de 6 meses + sigilo permanente sobre informação privilegiada.',
    solutionSteps: [
      'Art. 6º da Lei 12.813/2013: (I) A qualquer tempo (sem prazo), é proibido divulgar ou fazer uso de informação privilegiada obtida em razão do cargo; (II) No período de 6 meses após o desligamento, é vedado prestar serviço ou aceitar cargo em setor correlato com conflito potencial.',
      'Na LGPD, órgãos reguladores operam sob cumprimento de obrigação legal/regulatória e execução de políticas públicas, sem depender de consentimento.',
    ],
    fgvTrapAlert:
      'FGV frequentemente mistura prazos (6 meses vs. 12 meses) e cria falsos requisitos de consentimento na LGPD para órgãos públicos.',
    tags: ['Conflito de Interesses', 'Quarentena', 'LGPD', 'LAI'],
  },

  // ==================== FUNDAMENTOS DE MACRO E MICRO (P1) ====================
  {
    id: 10,
    prova: 'P1',
    subjectId: 'fundamentos_econ',
    topicId: 'fe-1',
    editalRef: 'Fundamentos Macro I.1 & I.5 · Contas Nacionais e Identidade de Poupança',
    command:
      'Em uma economia aberta hipotética, registraram-se os seguintes valores anuais (em bilhões): $PIB = 10.000$; Consumo das Famílias ($C$) $= 6.200$; Investimento Agregado ($I$) $= 1.800$; Gastos do Governo ($G$) $= 2.100$; e Tributos líquidos de transferências ($T$) $= 1.900$. Desprezando renda líquida do exterior adicional além do saldo comercial, é CORRETO afirmar que a poupança privada ($S_p$), a poupança pública ($S_g$) e a poupança externa ($S_{ext}$) são, respectivamente:',
    options: [
      { letter: 'A', text: '1.900; +200; −100.', trapNote: 'Errou o sinal de $S_g = T - G = 1.900 - 2.100 = -200$ e o sinal da poupança externa.' },
      { letter: 'B', text: '1.900; −200; +100.', trapNote: 'GABARITO! $S_p = 10.000 - 1.900 - 6.200 = 1.900$; $S_g = 1.900 - 2.100 = -200$; $NX = 10.000 - (6.200+1.800+2.100) = -100 \\Rightarrow S_{ext} = -NX = +100$. Confira: $S_p+S_g+S_{ext} = 1.800 = I$.' },
      { letter: 'C', text: '1.700; −200; +300.', trapNote: 'Confundiu poupança privada ($1.900$) com poupança doméstica total ($1.700$).' },
      { letter: 'D', text: '1.900; −200; −100.', trapNote: 'Colocou $NX = -100$ no lugar de $S_{ext} = M - X = -NX = +100$. Armadilha clássica de sinal!' },
      { letter: 'E', text: '2.100; −200; −100.', trapNote: 'Errou o cálculo da renda disponível ($Y - T$).' },
    ],
    correctOption: 'B',
    requiredLevel: 'Basico',
    prerequisites: [
      'Identidade da despesa $Y = C + I + G + NX$',
      'Decomposição da poupança total $I = S_p + S_g + S_{ext}$',
    ],
    quickVerdict:
      'Alternativa B (1.900; −200; +100) — déficit em conta corrente ($NX = -100$) significa poupança externa POSITIVA ($+100$) financiando o investimento doméstico.',
    solutionSteps: [
      'Poupança privada: $S_p = Y - T - C = 10.000 - 1.900 - 6.200 = 1.900$.',
      'Poupança do governo: $S_g = T - G = 1.900 - 2.100 = -200$ (déficit público).',
      'Poupança doméstica: $S = S_p + S_g = 1.900 - 200 = 1.700$.',
      'Como $I = 1.800$, faltam $100$ para financiar o investimento: $NX = Y - C - I - G = -100$, logo $S_{ext} = M - X = -NX = +100$.',
    ],
    formulaLatex: 'S_p + S_g + S_{\\text{ext}} = (Y - T - C) + (T - G) + (M - X) = I',
    fgvTrapAlert:
      'A FGV testa obsessivamente a troca de sinal entre Saldo em Transações Correntes ($NX = -100$) e Poupança Externa ($S_{ext} = +100$, alternativa D).',
    tags: ['Contas Nacionais', 'Poupança Externa', 'Identidade Macro'],
  },
  {
    id: 11,
    prova: 'P1',
    subjectId: 'fundamentos_econ',
    topicId: 'fe-2',
    editalRef: 'Fundamentos Macro I.2–I.4 · Multiplicador Monetário e Compulsório',
    command:
      'Suponha que o público mantenha razão papel-moeda em poder do público sobre meios de pagamento ($c = PMPP/M1$) constante igual a $0,20$, e os bancos mantenham encaixes totais (compulsório + voluntário) sobre depósitos à vista igual a $r = 0,25$. Se a base monetária for mantida constante em $B = \\text{R\\$ } 200\\text{ bi}$ e o BCB elevar $r$ para $0,50$, os meios de pagamento ($M1$) passarão de:',
    options: [
      { letter: 'A', text: 'R$ 500 bi para R$ 250 bi.', trapNote: 'Aplicou $m = 1/r$ ignorando $c = 0,20$ em poder do público.' },
      { letter: 'B', text: 'R$ 500 bi para R$ 333,33 bi.', trapNote: 'GABARITO! $m_1 = \\frac{1}{0,20 + 0,25(0,80)} = \\frac{1}{0,40} = 2,5 \\Rightarrow M1_1 = 500$; $m_2 = \\frac{1}{0,20 + 0,50(0,80)} = \\frac{1}{0,60} = 5/3 \\Rightarrow M1_2 = 1000/3 \\approx 333,33$.' },
      { letter: 'C', text: 'R$ 444,44 bi para R$ 285,71 bi.', trapNote: 'Usou $c$ sobre depósitos à vista em vez de $c = PMPP/M1$, errando a fórmula.' },
      { letter: 'D', text: 'R$ 800 bi para R$ 400 bi.', trapNote: 'Confundiu encaixe $r$ com $1/(1-r)$ ou multiplicou incorretamente.' },
      { letter: 'E', text: 'R$ 500 bi para R$ 400 bi.', trapNote: 'Errou a soma do denominador $0,20 + 0,50(0,80) = 0,60$.' },
    ],
    correctOption: 'B',
    requiredLevel: 'Intermediario',
    prerequisites: [
      'Identidades $B = PMPP + R$, $M1 = PMPP + DV$',
      'Fórmula do multiplicador $m = \\frac{1}{c + r(1 - c)}$',
    ],
    quickVerdict:
      'Alternativa B — $m$ cai de $2,50$ para $1,667$, reduzindo $M1$ de R\\$ 500 bi para R\\$ 333,33 bi sem alteração da base monetária.',
    solutionSteps: [
      'Com $c = PMPP/M1$ e $d = DV/M1 = 1 - c$: $B = [c + r(1-c)] M1 \\Rightarrow m = \\frac{1}{c + r(1-c)}$.',
      'Situação inicial ($r = 0,25$): $m_1 = \\frac{1}{0,20 + 0,25 \\times 0,80} = \\frac{1}{0,40} = 2,5 \\Rightarrow M1_1 = 2,5 \\times 200 = 500$.',
      'Após alta de $r$ para $0,50$: $m_2 = \\frac{1}{0,20 + 0,50 \\times 0,80} = \\frac{1}{0,60} = \\frac{5}{3} \\Rightarrow M1_2 = \\frac{5}{3} \\times 200 \\approx 333,33\\text{ bi}$.',
    ],
    formulaLatex: 'm = \\frac{1}{c + r(1-c)} \\implies M1 = m \\cdot B',
    fgvTrapAlert:
      'Atenção à definição de $c$ no enunciado FGV: quando $c = PMPP/M1$, usa-se $1/[c+r(1-c)]$; se fosse definido $c\' = PMPP/DV$, seria $(1+c\')/(c\'+r)$.',
    tags: ['Multiplicador Monetário', 'Base Monetária', 'M1'],
  },
  {
    id: 12,
    prova: 'P1',
    subjectId: 'fundamentos_econ',
    topicId: 'fe-4',
    editalRef: 'Fundamentos Micro II.2.1–2.6 · Efeito-Substituição, Efeito-Renda e Giffen',
    command:
      'Quando o preço de determinado bem $X$ sofre aumento expressivo e, ainda assim, observa-se elevação da quantidade demandada por $X$ (ceteris paribus), a decomposição microeconômica desse comportamento indica que:',
    options: [
      {
        letter: 'A',
        text: 'O efeito-substituição de Hicks foi positivo e superou o efeito-renda negativo.',
        trapNote: 'Falso: para preferências regulares, o efeito-substituição próprio é SEMPRE negativo (ou não positivo) em relação ao aumento de preço.',
      },
      {
        letter: 'B',
        text: 'Trata-se de um bem normal com elasticidade-renda superior à unidade (bem de luxo).',
        trapNote: 'Falso: em um bem normal, o efeito-renda reforça o efeito-substituição na queda de consumo quando o preço sobe.',
      },
      {
        letter: 'C',
        text: 'Trata-se necessariamente de um bem de Giffen, no qual o bem é inferior e o efeito-renda positivo supera, em magnitude, o efeito-substituição negativo.',
        trapNote: 'GABARITO! Definição exata de bem de Giffen: bem fortemente inferior em que $\\Delta x_{ER} > |\\Delta x_{ES}|$.',
      },
      {
        letter: 'D',
        text: 'A curva de Engel do bem possui inclinação positiva em toda a extensão da renda.',
        trapNote: 'Falso: se é bem inferior naquele intervalo de renda, a curva de Engel tem inclinação NEGATIVA (renda real menor eleva consumo!).',
      },
      {
        letter: 'E',
        text: 'O bem apresenta elasticidade-preço da demanda negativa e inelástica.',
        trapNote: 'Falso: se preço sobe e quantidade demandada sobe, a elasticidade-preço da demanda é POSITIVA.',
      },
    ],
    correctOption: 'C',
    requiredLevel: 'Basico',
    prerequisites: [
      'Equação de Slutsky e sinal do efeito-substituição',
      'Bem normal vs. bem inferior vs. bem de Giffen',
    ],
    quickVerdict:
      'Alternativa C — o efeito-substituição reduz $x$, porém o empobrecimento (queda de renda real) faz aumentar tanto o consumo desse bem inferior que $|ER| > |ES|$.',
    solutionSteps: [
      'Quando $p_X$ sobe, o bem $X$ fica relativamente mais caro -> o efeito-substituição (ES) reduz o consumo de $X$ ($ES \\le 0$).',
      'Como o poder de compra cai (renda real menor), para que o consumo total suba, o efeito-renda (ER) precisa aumentar o consumo de $X$ quando a renda cai -> logo $X$ é um bem INFERIOR.',
      'Além disso, esse aumento via ER tem que superar a queda via ES ($|ER| > |ES|$), o que caracteriza exatamente o bem de Giffen.',
    ],
    formulaLatex: '\\frac{\\partial x}{\\partial p_x} = \\underbrace{\\frac{\\partial x^h}{\\partial p_x}}_{ES \\le 0} - x\\underbrace{\\frac{\\partial x}{\\partial R}}_{< 0\\text{ (inferior)}} > 0',
    fgvTrapAlert:
      'FGV frequentemente coloca a alternativa A ("ES positivo") para testar se o candidato memorizou que o efeito-substituição próprio nunca tem o mesmo sinal do aumento de preço.',
    tags: ['Decomposição de Slutsky', 'Bem de Giffen', 'Bem Inferior'],
  },

  // ==================== MACROECONOMIA (P2) ====================
  {
    id: 13,
    prova: 'P2',
    subjectId: 'macroeconomia',
    topicId: 'mac-5',
    editalRef: 'Macroeconomia 5 · Modelo Mundell-Fleming (Câmbio Flutuante vs. Fixo)',
    command:
      'Considere uma pequena economia aberta descrita pelo modelo Mundell-Fleming, com perfeita mobilidade de capitais ($i = i^*$) e preços rígidos no curto prazo. Caso o governo implemente uma política fiscal expansionista em regime de CÂMBIO FLUTUANTE, no novo equilíbrio de curto prazo ocorrerá:',
    options: [
      {
        letter: 'A',
        text: 'Expansão permanente do produto agregado acompanhada de depreciação cambial e aumento das exportações líquidas.',
        trapNote: 'Falso: a entrada de capitais pressiona o câmbio para APRECIAÇÃO, reduzindo exportações líquidas.',
      },
      {
        letter: 'B',
        text: 'Deslocamento integral de exportações líquidas (crowding-out externo) via apreciação da moeda doméstica, retornando o produto ao nível original com déficit comercial maior.',
        trapNote: 'GABARITO! Com perfeita mobilidade e câmbio flutuante, a IS desloca à direita, pressiona juros locais acima de $i^*$, entra capital, a moeda aprecia (cai $e$), NX cai e a IS volta exatamente ao produto original!',
      },
      {
        letter: 'C',
        text: 'Expansão da oferta monetária pelo banco central para sustentar a paridade cambial, potencializando o efeito multiplicador fiscal.',
        trapNote: 'Isso ocorre no regime de CÂMBIO FIXO, não no flutuante!',
      },
      {
        letter: 'D',
        text: 'Elevação definitiva da taxa de juros doméstica acima da taxa internacional ($i > i^*$), mantendo o câmbio inalterado.',
        trapNote: 'Com perfeita mobilidade de capitais, $i > i^*$ no equilíbrio final é impossível devido à arbitragem instantânea de capitais.',
      },
      {
        letter: 'E',
        text: 'Contração da demanda por moeda e deslocamento da curva LM para a direita.',
        trapNote: 'Falso: no flutuante sem política monetária, a LM permanece parada.',
      },
    ],
    correctOption: 'B',
    requiredLevel: 'Intermediario',
    prerequisites: [
      'Tríade impossível (Mundell-Fleming)',
      'Deslocamentos IS-LM-BP com perfeita mobilidade de capitais',
    ],
    quickVerdict:
      'Alternativa B — com câmbio flutuante e perfeita mobilidade de capitais, política fiscal é ineficaz sobre o produto e gera apreciação cambial.',
    solutionSteps: [
      'Aumento de $G$ ou corte de $T$ desloca IS para a direita -> tende a elevar $Y$ e $i$.',
      'Como $i > i^*$, ocorre forte ingresso de capitais externos.',
      'Sob câmbio flutuante, o BCB não intervém -> o excesso de oferta de divisa externa aprecia a moeda doméstica ($e$ cai).',
      'A apreciação encarece exportações e barateia importações, reduzindo $NX$ e trazendo a IS de volta até que $i = i^*$ e $Y$ retorne ao inicial.',
    ],
    formulaLatex: '\\uparrow G \\implies \\text{IS}\\to \\implies i > i^* \\implies \\downarrow e\\text{ (apreciação)} \\implies \\downarrow NX \\implies Y\\text{ volta ao inicial}',
    fgvTrapAlert:
      'A FGV adora colocar o mecanismo exato do CÂMBIO FIXO (alternativa C) como distrator em questões sobre CÂMBIO FLUTUANTE — leia a premissa do regime cambial duas vezes!',
    tags: ['Mundell-Fleming', 'Política Fiscal', 'Câmbio Flutuante'],
  },
  {
    id: 14,
    prova: 'P2',
    subjectId: 'macroeconomia',
    topicId: 'mac-2',
    editalRef: 'Macroeconomia 2 & 6 · Regra de Taylor e Princípio de Taylor',
    command:
      'Um banco central segue uma regra de juros do tipo Taylor: $i_t = r^* + \\pi_t + \\alpha(\\pi_t - \\pi^*) + \\beta y_t$, em que $r^*$ é o juro real neutro, $\\pi^*$ é a meta de inflação e $y_t$ é o hiato do produto. Para que a taxa básica de juros atue de forma estabilizadora diante de desvios inflacionários (Princípio de Taylor), é condição necessária:',
    options: [
      {
        letter: 'A',
        text: 'Que $\\alpha < 0$, evitando que altas nominais da taxa Selic comprimam o investimento agregado.',
        trapNote: 'Falso: $\\alpha < 0$ significa responder menos que 1 para 1 à inflação, reduzindo o juro REAL quando a inflação sobe (instabilidade explosiva!).',
      },
      {
        letter: 'B',
        text: 'Que $\\alpha = 0$, mantendo a taxa de juros real constante independentemente da inflação observada.',
        trapNote: 'Falso: com $\\alpha = 0$ e $\\beta = 0$, $i_t - \\pi_t = r^*$, deixando a inflação sem âncora nominal (indeterminação de preços).',
      },
      {
        letter: 'C',
        text: 'Que $\\alpha > 0$, garantindo que o coeficiente total sobre a inflação ($1 + \\alpha$) supere a unidade e que um aumento de 1 p.p. na inflação eleve a taxa de juros REAL.',
        trapNote: 'GABARITO! Como $i_t$ já traz $\\pi_t$ somado a $\\alpha(\\pi_t - \\pi^*)$, o coeficiente de resposta total a $\\pi_t$ é $(1 + \\alpha) > 1$ sempre que $\\alpha > 0$, elevando $r_t = i_t - \\pi_t$.',
      },
      {
        letter: 'D',
        text: 'Que $\\beta > 1$ e $\\alpha = 0$, reagindo exclusivamente ao hiato do produto.',
        trapNote: 'Sem resposta ativa ao desvio inflacionário ($\\alpha > 0$), choques de expectativas não são ancorados.',
      },
      {
        letter: 'E',
        text: 'Que $0 < \\alpha < 0,5$ na forma $i_t = r^* + \\alpha \\pi_t$, respondendo menos que proporcionalmente à inflação para suavizar juros.',
        trapNote: 'Falso: se o coeficiente TOTAL sobre $\\pi_t$ for menor que $1$, um choque inflacionário reduz a taxa de juros real e alimenta ainda mais a inflação!',
      },
    ],
    correctOption: 'C',
    requiredLevel: 'Intermediario',
    prerequisites: [
      'Equação de Fisher ($r_t \\approx i_t - E_t \\pi_{t+1}$)',
      'Regra de Taylor e ancoragem de expectativas',
    ],
    quickVerdict:
      'Alternativa C — para estabilizar a inflação, o BC deve responder MAIS que 1 para 1 à alta da inflação, elevando o juro REAL ($1 + \\alpha > 1 \\iff \\alpha > 0$).',
    solutionSteps: [
      'Subtraia $\\pi_t$ dos dois lados da regra fornecida: $r_t = i_t - \\pi_t = r^* + \\alpha(\\pi_t - \\pi^*) + \\beta y_t$.',
      'Observe que o coeficiente sobre a inflação em $i_t$ é $(1 + \\alpha)$.',
      'Pelo Princípio de Taylor, quando $\\pi_t$ sobe $1\\text{ p.p.}$, $i_t$ deve subir MAIS que $1\\text{ p.p.}$ para que $r_t$ suba e contenha a demanda -> exige $(1+\\alpha) > 1$, ou seja, $\\alpha > 0$.',
    ],
    formulaLatex: 'r_t = i_t - \\pi_t = r^* + \\alpha(\\pi_t - \\pi^*) + \\beta y_t \\implies \\frac{\\partial i_t}{\\partial \\pi_t} = 1 + \\alpha > 1 \\iff \\alpha > 0',
    fgvTrapAlert:
      'Pegadinha algébrica clássica da FGV: verifique SEMPRE se a questão escreveu $i = r^* + \\pi + \\alpha(\\pi - \\pi^*)$ (pede $\\alpha > 0$) ou $i = r^* + \\phi_\\pi \\pi$ (pede $\\phi_\\pi > 1$).',
    tags: ['Regra de Taylor', 'Política Monetária', 'Taxa Neutra'],
  },
  {
    id: 15,
    prova: 'P2',
    subjectId: 'macroeconomia',
    topicId: 'mac-4',
    editalRef: 'Macroeconomia 4 · Dinâmica da Dívida Pública ($r - g$) e Superávit Primário',
    command:
      'Considere a equação dinâmica simplificada da razão dívida pública/PIB: $\\Delta b_t = \\frac{r - g}{1 + g} b_{t-1} - s_t$, em que $b_{t-1} = 80\\%$ do PIB, a taxa real de juros é $r = 6\\%$ a.a. e a taxa de crescimento real do PIB é $g = 2\\%$ a.a. Para manter a razão dívida/PIB constante ($\\Delta b_t = 0$), o superávit primário requerido $s_t$ (em % do PIB) é, aproximadamente:',
    options: [
      { letter: 'A', text: '1,60% do PIB.', trapNote: 'Dividiu incorretamente ou usou $b=0,40$.' },
      { letter: 'B', text: '3,14% do PIB.', trapNote: 'GABARITO! $s^* = \\frac{0,06 - 0,02}{1,02} \\times 80\\% = \\frac{0,04}{1,02} \\times 80\\% \\approx 3,137\\% \\approx 3,14\\%$ do PIB.' },
      { letter: 'C', text: '4,80% do PIB.', trapNote: 'Esqueceu de subtrair o crescimento do PIB ($g = 2\\%$), fazendo apenas $r \\cdot b = 0,06 \\times 80\\% = 4,80\\%$.' },
      { letter: 'D', text: '6,40% do PIB.', trapNote: 'Somou $(r+g)\\cdot b = 0,08 \\times 80\\% = 6,40\\%$, errando o sinal de $g$.' },
      { letter: 'E', text: '−3,14% do PIB (déficit primário).', trapNote: 'Inverteu o sinal: déficit só estabilizaria a dívida se $g > r$, aqui $r > g$ exige superávit primário.' },
    ],
    correctOption: 'B',
    requiredLevel: 'Intermediario',
    prerequisites: [
      'Restrição orçamentária do governo e solvência intertemporal',
      'Diferença entre déficit primário e déficit nominal',
    ],
    quickVerdict:
      'Alternativa B (3,14% do PIB) — com $r > g$, o efeito bola de neve $\\frac{0,04}{1,02}\\cdot 80\\%$ precisa ser compensado por superávit primário de ~3,14%.',
    solutionSteps: [
      'Iguale $\\Delta b_t = 0 \\implies s_t = \\frac{r - g}{1 + g} b_{t-1}$.',
      'Substitua os valores: $s_t = \\frac{0,06 - 0,02}{1 + 0,02} \\times 80\\% = \\frac{0,04}{1,02} \\times 80\\%$.',
      'Sem arredondar: $0,04 \\times 80 / 1,02 = 3,2 / 1,02 \\approx 3,137\\% \\approx 3,14\\%$ do PIB.',
    ],
    formulaLatex: '\\Delta b_t = 0 \\iff s_t = \\frac{r - g}{1 + g}b_{t-1} = \\frac{0{,}06 - 0{,}02}{1{,}02}\\cdot 80\\% \\approx 3{,}14\\%',
    fgvTrapAlert:
      'Provas FGV da STN/Senado quase sempre trazem o distrator $r \\cdot b$ (4,80% na alternativa C) para pegar quem ignora o efeito diluidor de $g$.',
    tags: ['Dívida Pública', 'Equação r−g', 'Política Fiscal'],
  },

  // ==================== MICROECONOMIA (P2) ====================
  {
    id: 16,
    prova: 'P2',
    subjectId: 'microeconomia',
    topicId: 'mic-1',
    editalRef: 'Microeconomia 1 · Otimização do Consumidor (Cobb-Douglas e Demanda Marshalliana)',
    command:
      'Um consumidor apresenta função utilidade $U(x, y) = x^{1/3} y^{2/3}$, renda disponível $R = 900$, preço inicial $p_x = 10$ e $p_y = 20$. Caso o preço do bem $x$ dobre para $p_x\' = 20$ (mantendo $R$ e $p_y$ constantes), o novo consumo ótimo de $x$ e $y$ será, respectivamente:',
    options: [
      { letter: 'A', text: '$x = 30$ e $y = 15$.', trapNote: 'Inverteu os bens ou os expoentes da Cobb-Douglas.' },
      { letter: 'B', text: '$x = 15$ e $y = 30$.', trapNote: 'GABARITO! Na Cobb-Douglas $x^{a}y^{1-a}$, o gasto ótimo é constante: $p_x x = \\frac{1}{3}R = 300$ e $p_y y = \\frac{2}{3}R = 600$. Com $p_x\'=20$, $x\' = 300/20 = 15$ e $y\' = 600/20 = 30$.' },
      { letter: 'C', text: '$x = 15$ e $y = 45$.', trapNote: 'Supôs que a economia de $x$ migraria integralmente para $y$ (erro em elasticidade-cruzada nula da Cobb-Douglas!).' },
      { letter: 'D', text: '$x = 20$ e $y = 25$.', trapNote: 'Não igualou a Taxa Marginal de Substituição à razão de preços.' },
      { letter: 'E', text: '$x = 10$ e $y = 35$.', trapNote: 'Cálculo incorreto da restrição orçamentária.' },
    ],
    correctOption: 'B',
    requiredLevel: 'Basico',
    prerequisites: [
      'Demandas marshallianas da Cobb-Douglas $x^* = \\frac{\\alpha}{\\alpha+\\beta}\\frac{R}{p_x}$',
      'Condição de tangência $TMS = p_x/p_y$',
    ],
    quickVerdict:
      'Alternativa B ($x=15, y=30$) — na Cobb-Douglas, frações constantes da renda ($1/3$ e $2/3$) vão para cada bem; alta de $p_x$ não altera $y^*$.',
    solutionSteps: [
      'Para $U(x,y) = x^\\alpha y^{1-\\alpha}$ com $\\alpha = 1/3$, as parcelas da renda gastas são fixas: $x^* = \\frac{\\alpha R}{p_x}$ e $y^* = \\frac{(1-\\alpha)R}{p_y}$.',
      'Calcule a parcela em $x$: $1/3 \\times 900 = 300$. Logo $x\' = 300 / 20 = 15$.',
      'Calcule a parcela em $y$: $2/3 \\times 900 = 600$. Logo $y\' = 600 / 20 = 30$ (inalterado, pois efeito-substituição e efeito-renda sobre $y$ se cancelam exatos na Cobb-Douglas!).',
    ],
    formulaLatex: 'x^* = \\frac{1}{3}\\frac{R}{p_x\'} = \\frac{300}{20} = 15, \\quad y^* = \\frac{2}{3}\\frac{R}{p_y} = \\frac{600}{20} = 30',
    fgvTrapAlert:
      'Memorize para ganhar minutos preciosos na FGV: em Cobb-Douglas, elasticidade-preço cruzada é ZERO — mudar $p_x$ nunca muda $y^*$!',
    tags: ['Cobb-Douglas', 'Consumidor', 'Elasticidade Cruzada'],
  },
  {
    id: 17,
    prova: 'P2',
    subjectId: 'microeconomia',
    topicId: 'mic-2',
    editalRef: 'Microeconomia 2–3 · Oligopólio de Stackelberg (Líder vs. Seguidora)',
    command:
      'Um mercado duopolista tem demanda inversa $P = 100 - Q$ (com $Q = q_1 + q_2$) e ambas as firmas operam com custo marginal constante igual a $c = 20$ e custo fixo nulo. No modelo sequencial de STACKELBERG, em que a firma 1 é a líder e a firma 2 é a seguidora, as quantidades de equilíbrio $(q_1^*, q_2^*)$ e o preço de mercado $P^*$ são:',
    options: [
      {
        letter: 'A',
        text: '$q_1^* = 26,67$; $q_2^* = 26,67$; $P^* = 46,67$.',
        trapNote: 'Equilíbrio SIMULTÂNEO de COURNOT ($80/3$), ignorando a vantagem estratégica da líder de Stackelberg!',
      },
      {
        letter: 'B',
        text: '$q_1^* = 40$; $q_2^* = 20$; $P^* = 40$.',
        trapNote: 'GABARITO! Função de reação da seguidora: $q_2 = 40 - 0,5 q_1$. Substituindo em $\\pi_1 = (40 - 0,5 q_1)q_1$, $CPO \\implies q_1^* = 40$, $q_2^* = 20$, $Q^* = 60$, $P^* = 40$.',
      },
      {
        letter: 'C',
        text: '$q_1^* = 40$; $q_2^* = 40$; $P^* = 20$.',
        trapNote: 'Equilíbrio competitivo / Bertrand ($P = CMg = 20$), dividindo a produção ao meio.',
      },
      {
        letter: 'D',
        text: '$q_1^* = 30$; $q_2^* = 30$; $P^* = 40$.',
        trapNote: 'Quantidade total correta ($60$), mas ignorou a assimetria líder/seguidora.',
      },
      {
        letter: 'E',
        text: '$q_1^* = 20$; $q_2^* = 40$; $P^* = 40$.',
        trapNote: 'Inverteu os papéis da líder e da seguidora.',
      },
    ],
    correctOption: 'B',
    requiredLevel: 'Intermediario',
    prerequisites: [
      'Indução retroativa em jogos sequenciais',
      'Função de melhor resposta no duopólio de Cournot/Stackelberg',
    ],
    quickVerdict:
      'Alternativa B ($q_1=40, q_2=20, P=40$) — a líder produz a quantidade de monopólio ($40$) antecipando a melhor resposta da seguidora ($20$).',
    solutionSteps: [
      'Passo 1 (Seguidora 2 maximiza dado $q_1$): $\\pi_2 = (100 - q_1 - q_2 - 20)q_2 = (80 - q_1)q_2 - q_2^2$. Derivando em $q_2$: $80 - q_1 - 2q_2 = 0 \\implies q_2^*(q_1) = 40 - \\frac{q_1}{2}$.',
      'Passo 2 (Líder 1 substitui $q_2^*(q_1)$ no próprio lucro): $\\pi_1 = (80 - q_1 - (40 - q_1/2))q_1 = (40 - q_1/2)q_1$.',
      'Derivando em $q_1$: $40 - q_1 = 0 \\implies q_1^* = 40$.',
      'Passo 3: $q_2^* = 40 - 40/2 = 20 \\implies Q^* = 60 \\implies P^* = 100 - 60 = 40$.',
    ],
    formulaLatex: 'q_2^*(q_1) = 40 - \\frac{q_1}{2} \\implies \\max_{q_1}\\left(40 - \\frac{q_1}{2}\\right)q_1 \\implies q_1^* = 40,\\ q_2^* = 20,\\ P^* = 40',
    fgvTrapAlert:
      'A FGV coloca quase sempre a solução de Cournot (A) e a de Bertrand (C) entre as opções para punir quem resolve pelo modelo errado.',
    tags: ['Stackelberg', 'Oligopólio', 'Teoria dos Jogos'],
  },
  {
    id: 18,
    prova: 'P2',
    subjectId: 'microeconomia',
    topicId: 'mic-3',
    editalRef: 'Microeconomia 4 · Informação Assimétrica no Mercado Financeiro e Bancário',
    command:
      'Em um sistema financeiro com seguro-depósito integral e ilimitado (rede de proteção governamental sem prêmio ajustado ao risco), administradores de um banco próximo à insolvência aumentam a alavancagem e direcionam empréstimos para projetos altamente arriscados visando maximizar o retorno dos acionistas em caso de sucesso, enquanto eventual perda é socializada. Na microeconomia da informação, esse fenômeno ilustra diretamente:',
    options: [
      {
        letter: 'A',
        text: 'Seleção adversa pré-contratual (modelo dos limões de Akerlof).',
        trapNote: 'Seleção adversa ocorre ANTES da contratação (ocultação de tipo), como tomadores de alto risco procurando mais empréstimo a juros altos.',
      },
      {
        letter: 'B',
        text: 'Risco moral (moral hazard), decorrente de alteração pós-contratual de incentivos sob informação ou ação oculta.',
        trapNote: 'GABARITO! A presença da garantia ex post altera o comportamento/tomada de risco depois do contrato/cobertura estabelecido.',
      },
      {
        letter: 'C',
        text: 'Sinalização eficiente no equilíbrio separador de Spence.',
        trapNote: 'Sinalização é mecanismo privado custoso para revelar qualidade, o oposto do problema descrito.',
      },
      {
        letter: 'D',
        text: 'Ineficiência alocativa causada exclusivamente por externalidade positiva de rede.',
        trapNote: 'Trata-se de externalidade negativa/assimetria de incentivos, não externalidade positiva.',
      },
      {
        letter: 'E',
        text: 'Equilíbrio de mercado completo na fronteira de eficiência de Walras.',
        trapNote: 'A existência de risco moral impede mercados completos e viola a eficiência de primeiro melhor.',
      },
    ],
    correctOption: 'B',
    requiredLevel: 'Basico',
    prerequisites: [
      'Seleção adversa (pré-contratual) vs. Risco moral (pós-contratual)',
      'Justificativa prudencial da regulação bancária',
    ],
    quickVerdict:
      'Alternativa B (Risco Moral) — seguro sem prêmio baseado em risco cria incentivos pós-contratuais para tomada excessiva de risco ("gambling for resurrection").',
    solutionSteps: [
      'Distinga o momento do problema informacional: pré-contratual (seleção adversa = quem entra no contrato?) vs. pós-contratual (risco moral = como age depois de coberto?).',
      'No caso narrado, o seguro-depósito já está vigente e induz o gestor bancário a assumir riscos excessivos sabendo que não arcará integralmente com o prejuízo extremo -> Risco Moral clássico.',
    ],
    fgvTrapAlert:
      'Em provas de CVM/BCB, a FGV alterna cenários de Risco Moral (ação oculta pós-seguro) com Seleção Adversa (Stiglitz-Weiss no racionamento de crédito).',
    tags: ['Risco Moral', 'Informação Assimétrica', 'Regulação Bancária'],
  },

  // ==================== FINANÇAS (P2) ====================
  {
    id: 19,
    prova: 'P2',
    subjectId: 'financas',
    topicId: 'fin-4',
    editalRef: 'Finanças 4 · CAPM, Beta e Alfa de Jensen',
    command:
      'Considere a taxa livre de risco $R_f = 10\\%$ a.a. e o retorno esperado da carteira de mercado $E(R_m) = 18\\%$ a.a. Um gestor apresenta um fundo de ações com beta $\\beta = 1,25$ cujo retorno esperado projetado pelo seu analista é de $22\\%$ a.a. Pelo modelo CAPM, o retorno exigido de equilíbrio do fundo e seu Alfa de Jensen ($\\alpha$) indicam que o ativo está:',
    options: [
      {
        letter: 'A',
        text: 'Exigindo $20,0\\%$ a.a., com $\\alpha = +2,0\\%$ (subvalorizado / acima da Linha do Mercado de Títulos — SML).',
        trapNote: 'GABARITO! $E(R)_{CAPM} = 10\\% + 1,25\\times(18\\% - 10\\%) = 20\\%$. Como projeta $22\\% > 20\\%$, $\\alpha = +2,0\\%$, logo está BARATO (subvalorizado) e acima da SML.',
      },
      {
        letter: 'B',
        text: 'Exigindo $20,0\\%$ a.a., com $\\alpha = +2,0\\%$ (sobrevalorizado / acima da SML).',
        trapNote: 'Armadilha clássica FGV/CVM! Retorno esperado MAIOR que o justo no CAPM significa preço ATUAL BAIXO, ou seja, ativo SUBVALORIZADO (não sobrevalorizado!).',
      },
      {
        letter: 'C',
        text: 'Exigindo $32,5\\%$ a.a., com $\\alpha = -10,5\\%$ (sobrevalorizado).',
        trapNote: 'Esqueceu de subtrair $R_f$ no prêmio de mercado, fazendo $10\\% + 1,25\\times 18\\% = 32,5\\%$.',
      },
      {
        letter: 'D',
        text: 'Exigindo $22,5\\%$ a.a., com $\\alpha = -0,5\\%$ (abaixo da SML).',
        trapNote: 'Erro aritmético na multiplicação do prêmio de risco $1,25 \\times 8\\% = 10\\%$.',
      },
      {
        letter: 'E',
        text: 'Exigindo $18,0\\%$ a.a., com $\\alpha = +4,0\\%$ (na CML).',
        trapNote: 'Ignorou o beta $\\beta = 1,25$.',
      },
    ],
    correctOption: 'A',
    requiredLevel: 'Basico',
    prerequisites: [
      'Equação da SML: $E(R_i) = R_f + \\beta_i[E(R_m) - R_f]$',
      'Interpretação de subvalorização vs. sobrevalorização na SML',
    ],
    quickVerdict:
      'Alternativa A — CAPM exige 20%, fundo oferece 22% ($\\alpha = +2\\%$), portanto paga mais pelo mesmo risco sistemático: está subvalorizado.',
    solutionSteps: [
      'Calcule o prêmio de risco do mercado: $E(R_m) - R_f = 18\\% - 10\\% = 8\\%$.',
      'Calcule o retorno justo pelo CAPM: $R_{CAPM} = 10\\% + 1,25 \\times 8\\% = 10\\% + 10\\% = 20,0\\%$.',
      'Calcule o Alfa de Jensen: $\\alpha = 22,0\\% - 20,0\\% = +2,0\\%$ a.a.',
      'Se o fundo rende MAIS do que o equilíbrio exigiria pelo seu beta, ele está barato em termos de preço hoje -> SUBVALORIZADO (acima da SML).',
    ],
    formulaLatex: 'E(R_i)_{\\text{CAPM}} = 10\\% + 1{,}25(18\\% - 10\\%) = 20\\%, \\quad \\alpha = 22\\% - 20\\% = +2\\%',
    fgvTrapAlert:
      'Entre A e B está a pegadinha nº 1 de Finanças da FGV: confundir $\\alpha > 0$ (acima da SML) com "sobrevalorizado". Preço e retorno esperado movem-se em direções OPOSTAS!',
    tags: ['CAPM', 'Alfa de Jensen', 'SML'],
  },
  {
    id: 20,
    prova: 'P2',
    subjectId: 'financas',
    topicId: 'fin-6',
    editalRef: 'Finanças 6 · Renda Fixa, Duration Modificada e Convexidade',
    command:
      'Uma LTN (título prefixado zero-cupom) negocia ao preço unitário $PU = \\text{R\\$ } 1.000,00$ com taxa de retorno efetiva anual $y = 10\\%$ a.a. e Duration de Macaulay $D = 4,4\\text{ anos}$. Considerando apenas a aproximação linear de 1ª ordem pela Duration Modificada para uma elevação paralela da curva de juros de $+50\\text{ pontos-base}$ ($+0,50\\%$), a variação percentual aproximada do PU e o efeito qualitativo se incluíssemos a convexidade positiva seriam:',
    options: [
      {
        letter: 'A',
        text: 'Queda aproximada de $-2,20\\%$; a convexidade acentuaria ainda mais essa perda.',
        trapNote: 'Duplo erro: usou Duration de Macaulay ($4,4$) sem dividir por $(1+y)$ e inverteu o efeito benéfico da convexidade.',
      },
      {
        letter: 'B',
        text: 'Queda aproximada de $-2,00\\%$; a inclusão da convexidade positiva suavizaria a perda (PU final ligeiramente acima de R$ 980,00).',
        trapNote: 'GABARITO! $D_{mod} = 4,4 / 1,10 = 4,0\\text{ anos}$. $\\Delta PU / PU \\approx -4,0 \\times 0,005 = -2,00\\%$. Como $\\frac{1}{2}C(\\Delta y)^2 > 0$, a convexidade atenua a queda quando os juros sobem.',
      },
      {
        letter: 'C',
        text: 'Queda aproximada de $-2,00\\%$; a inclusão da convexidade positiva ampliaria a queda para abaixo de R$ 975,00.',
        trapNote: 'Acertou $D_{mod}$, mas errou o sinal do termo quadrático $+\\frac{1}{2}C(\\Delta y)^2 > 0$ da convexidade.',
      },
      {
        letter: 'D',
        text: 'Alta aproximada de $+2,00\\%$; preço e taxa de juros variam na mesma direção.',
        trapNote: 'Falso: relação preço × yield em renda fixa prefixada é INVERSA.',
      },
      {
        letter: 'E',
        text: 'Queda aproximada de $-0,50\\%$, pois títulos zero-cupom têm duration modificada unitária.',
        trapNote: 'Falso: em títulos zero-cupom, a Duration de Macaulay é igual ao prazo até o vencimento, não a 1.',
      },
    ],
    correctOption: 'B',
    requiredLevel: 'Intermediario',
    prerequisites: [
      'Duration Modificada $D_{mod} = D_{Mac}/(1+y)$',
      'Expansão de Taylor de 2ª ordem para preço de título ($\\Delta P / P \\approx -D_{mod}\\Delta y + \\frac{1}{2}C(\\Delta y)^2$)',
    ],
    quickVerdict:
      'Alternativa B (−2,00%, com convexidade amenizando a queda) — divide Macaulay por $(1+y)$ para achar $D_{mod} = 4,0$ e usa $+\\frac{1}{2}C(\\Delta y)^2 > 0$.',
    solutionSteps: [
      'Converta Duration de Macaulay em Duration Modificada: $D_{mod} = \\frac{4,4}{1 + 0,10} = 4,0\\text{ anos}$.',
      'Aplique a aproximação de 1ª ordem com $\\Delta y = +50\\text{ bps} = +0,005$: $\\frac{\\Delta PU}{PU} \\approx -4,0 \\times 0,005 = -0,020 = -2,00\\%$.',
      'Lembre da convexidade positiva ($C > 0$): o termo $+\\frac{1}{2}C(\\Delta y)^2$ é SEMPRE positivo, tanto na alta quanto na queda dos juros -> faz o PU cair menos quando o juro sobe e subir mais quando o juro cai.',
    ],
    formulaLatex: 'D_{\\text{mod}} = \\frac{4{,}4}{1{,}10} = 4{,}0 \\implies \\frac{\\Delta PU}{PU} \\approx -4{,}0\\cdot(0{,}005) + \\underbrace{\\tfrac{1}{2}C(\\Delta y)^2}_{> 0}',
    fgvTrapAlert:
      'FGV frequentemente mistura cálculo numérico de $D_{mod}$ com questão conceitual sobre o sinal sempre favorável da convexidade positiva.',
    tags: ['Duration Modificada', 'Convexidade', 'Renda Fixa'],
  },
  {
    id: 21,
    prova: 'P2',
    subjectId: 'financas',
    topicId: 'fin-5',
    editalRef: 'Finanças 5 · Estrutura a Termo da Taxa de Juros (Taxa Forward Implícita)',
    command:
      'Na Estrutura a Termo das Taxas de Juros (ETTJ), o título público zero-cupom com vencimento em 1 ano negocia com taxa spot $i_1 = 10,00\\%$ a.a., e o vértice de 2 anos apresenta taxa spot $i_2 = 12,00\\%$ a.a. (capitalização anual). Pela condição de ausência de arbitragem (Hipótese das Expectativas Puras sem prêmio de liquidez), a taxa forward implícita esperada para o segundo ano ($f_{1,2}$) é aproximadamente:',
    options: [
      { letter: 'A', text: '12,00% a.a.', trapNote: 'Confunde a média geométrica de 2 anos com a taxa marginal apenas do 2º ano.' },
      { letter: 'B', text: '13,00% a.a.', trapNote: 'Fez conta linear aproximada errada (na média aritmética seria $14,00\\%$, não $13,00\\%$).' },
      { letter: 'C', text: '14,04% a.a.', trapNote: 'GABARITO! $(1+f_{1,2}) = \\frac{(1+i_2)^2}{1+i_1} = \\frac{1,12^2}{1,10} = \\frac{1,2544}{1,10} \\approx 1,14036 \\implies f_{1,2} \\approx 14,04\\%$ a.a.' },
      { letter: 'D', text: '15,50% a.a.', trapNote: 'Distrator sem base na capitalização composta.' },
      { letter: 'E', text: '22,00% a.a.', trapNote: 'Somou $i_1 + i_2$ indevidamente.' },
    ],
    correctOption: 'C',
    requiredLevel: 'Intermediario',
    prerequisites: [
      'Fator de acumulação composto em dois períodos',
      'Relação entre taxas à vista (spot) e taxas a termo (forward)',
    ],
    quickVerdict:
      'Alternativa C (14,04%) — compõe $(1+i_2)^2$ dividido por $(1+i_1)$: $1,2544 / 1,10 - 1 = 14,036\\%$.',
    solutionSteps: [
      'A arbitragem impõe equivalência entre investir direto por 2 anos à taxa $i_2$ e rolar 1 ano a $i_1$ + 1 ano a $f_{1,2}$: $(1+i_1)(1+f_{1,2}) = (1+i_2)^2$.',
      'Calcule $(1,12)^2 = 1,2544$.',
      'Divida por $1,10$: $1,2544 / 1,10 = 1,140363... \\implies f_{1,2} \\approx 14,04\\%$.',
    ],
    formulaLatex: '1 + f_{1,2} = \\frac{(1 + i_2)^2}{1 + i_1} = \\frac{1{,}12^2}{1{,}10} = \\frac{1{,}2544}{1{,}10} \\approx 1{,}1404 \\implies f_{1,2} \\approx 14{,}04\\%',
    fgvTrapAlert:
      'Observe que a aproximação aritmética $2(12\\%) - 10\\% = 14,00\\%$ já aproxima muito perto de $14,04\\%$, permitindo eliminar rapidamente $12\\%, 13\\%, 15,5\\%, 22\\%$ na prova cronometrada da FGV!',
    tags: ['ETTJ', 'Taxa Forward', 'Não Arbitragem'],
  },

  // ==================== ESTATÍSTICA E ECONOMETRIA (P2) ====================
  {
    id: 22,
    prova: 'P2',
    subjectId: 'estatistica_econometria',
    topicId: 'ee-3',
    editalRef: 'Econometria 4 · Viés de Variável Omitida e Propriedades do MQO',
    command:
      'O modelo verdadeiro de salários é $Y_i = \\beta_0 + \\beta_1 X_{1i} + \\beta_2 X_{2i} + u_i$, satisfazendo todas as hipóteses clássicas de Gauss-Markov, com $\\beta_2 > 0$. Um pesquisador estima por MQO o modelo curto $Y_i = \\tilde{\\beta}_0 + \\tilde{\\beta}_1 X_{1i} + v_i$, omitindo $X_2$. Sabendo que na população $\\text{Cov}(X_1, X_2) < 0$ e que os erros originais $u_i$ são também heterocedásticos no modelo completo ($\\text{Var}(u_i|X) = \\sigma_i^2$), conclui-se sobre $\\tilde{\\beta}_1$ que:',
    options: [
      {
        letter: 'A',
        text: 'Será não-viesado porque as demais variáveis permanecem exógenas.',
        trapNote: 'Falso: $X_2$ entra no termo de erro $v_i = \\beta_2 X_{2i} + u_i$, correlacionando-se com $X_1$ e gerando viés.',
      },
      {
        letter: 'B',
        text: 'Apresentará viés assintótico NEGATIVO (para baixo), subestimando $\\beta_1$ em relação ao verdadeiro parâmetro.',
        trapNote: 'GABARITO! $\\text{plim }\\tilde{\\beta}_1 - \\beta_1 = \\beta_2 \\frac{\\text{Cov}(X_1, X_2)}{\\text{Var}(X_1)}$. Como $\\beta_2 > 0$ e $\\text{Cov}(X_1, X_2) < 0$, o viés é NEGATIVO!',
      },
      {
        letter: 'C',
        text: 'Apresentará viés POSITIVO (para cima) apenas em função da heterocedasticidade presente em $u_i$.',
        trapNote: 'Duplo erro: heterocedasticidade NÃO causa viés no coeficiente MQO, e o sinal da covariância negativa gera viés negativo.',
      },
      {
        letter: 'D',
        text: 'Será consistente quando $n \\to \\infty$, corrigindo o viés assintoticamente.',
        trapNote: 'Falso: viés de variável omitida NÃO desaparece quando a amostra cresce (é inconsistente!).',
      },
      {
        letter: 'E',
        text: 'Tornará os erros-padrão robustos de White capazes de eliminar o viés no estimador pontual $\\tilde{\\beta}_1$.',
        trapNote: 'Erros-padrão robustos de White corrigem apenas a inferência (matriz de variância-covariância) sob heterocedasticidade, jamais corrigem viés de variável omitida!',
      },
    ],
    correctOption: 'B',
    requiredLevel: 'Intermediario',
    prerequisites: [
      'Fórmula do viés de variável omitida (OVB)',
      'Diferença entre viés pontual (inconsistência) e heterocedasticidade',
    ],
    quickVerdict:
      'Alternativa B — sinal do viés $= \\text{sinal}(\\beta_2)\\times \\text{sinal}(\\text{Cov}(X_1, X_2)) = (+)\\times(-) = (-)$, além de White não corrigir OVB.',
    solutionSteps: [
      'Fórmula do limite em probabilidade do estimador no modelo curto: $\\text{plim }\\tilde{\\beta}_1 = \\beta_1 + \\beta_2 \\frac{\\text{Cov}(X_1, X_2)}{\\text{Var}(X_1)}$.',
      'Dados: $\\beta_2 > 0$, $\\text{Cov}(X_1, X_2) < 0$ e $\\text{Var}(X_1) > 0$.',
      'Logo o termo adicional é estritamente negativo ($< 0$) -> $\\tilde{\\beta}_1$ subestima $\\beta_1$ (viés para baixo) mesmo assintoticamente.',
      'Erros de White ajustam variância/testes t sob heterocedasticidade, sem alterar $\\tilde{\\beta}_1$.',
    ],
    formulaLatex: '\\text{plim}\\,\\tilde{\\beta}_1 = \\beta_1 + \\underbrace{\\beta_2}_{>0} \\frac{\\overbrace{\\text{Cov}(X_1, X_2)}^{<0}}{\\underbrace{\\text{Var}(X_1)}_{>0}} < \\beta_1',
    fgvTrapAlert:
      'FGV adora misturar na mesma questão OVB, heterocedasticidade e erros de White (alternativa E é distrator frequente em Economia Aplicada).',
    tags: ['Variável Omitida', 'MQO', 'Heterocedasticidade'],
  },
  {
    id: 23,
    prova: 'P2',
    subjectId: 'estatistica_econometria',
    topicId: 'ee-4',
    editalRef: 'Econometria 5 · Séries Temporais, Regressão Espúria e Cointegração',
    command:
      'Um analista regride duas séries macroeconômicas integradas de ordem 1, $Y_t \\sim I(1)$ e $X_t \\sim I(1)$, obtendo $R^2 = 0,94$, estatística $t$ aparentemente significativa a $1\\%$ e estatística de Durbin-Watson $DW = 0,18$. Ao aplicar o teste de raiz unitária de Dickey-Fuller Aumentado (ADF) nos RESÍDUOS $\\hat{u}_t$ dessa regressão em nível, NÃO rejeita a hipótese nula de raiz unitária a $10\\%$. Diagnóstico econométrico CORRETO:',
    options: [
      {
        letter: 'A',
        text: 'As séries são cointegradas e a relação em nível é de equilíbrio de longo prazo.',
        trapNote: 'Falso: para haver cointegração (Engle-Granger), os resíduos $\\hat{u}_t$ precisam ser ESTACIONÁRIOS $I(0)$ — o teste ADF teria que REJEITAR raiz unitária!',
      },
      {
        letter: 'B',
        text: 'Trata-se de regressão espúria clássica ($R^2 > DW$ e resíduo não estacionário $I(1)$); recomenda-se estimar em primeiras diferenças $\\Delta Y_t$ sobre $\\Delta X_t$.',
        trapNote: 'GABARITO! Sinais clássicos de Granger-Newbold ($R^2 \\approx 0,94 \\gg DW = 0,18$) confirmados por resíduo $I(1)$ (não cointegrado) $\\implies$ regressão espúria, devendo diferenciar.',
      },
      {
        letter: 'C',
        text: 'Deve-se incluir um termo de correção de erro (VECM) com os resíduos em nível, pois há vetor de cointegração único.',
        trapNote: 'VECM só se aplica QUANDO HÁ cointegração (resíduos estacionários). Se não há cointegração, usar VECM é mal especificado.',
      },
      {
        letter: 'D',
        text: 'Basta aplicar erros-padrão de Newey-West nos resíduos em nível para validar os testes $t$ convencionais.',
        trapNote: 'Newey-West corrige autocorrelação em séries estacionárias; em regressão espúria de séries $I(1)$, os testes $t$ divergem assintoticamente!',
      },
      {
        letter: 'E',
        text: 'O resultado $R^2 = 0,94$ comprova causalidade estrutural no sentido de Granger entre $X_t$ e $Y_t$.',
        trapNote: '$R^2$ alto entre passeios aleatórios independentes é ilusão típica da regressão espúria.',
      },
    ],
    correctOption: 'B',
    requiredLevel: 'Intermediario',
    prerequisites: [
      'Ordem de integração $I(0)$ vs. $I(1)$ e teste ADF',
      'Regressão espúria (Granger-Newbold) vs. Cointegração de Engle-Granger',
    ],
    quickVerdict:
      'Alternativa B — se o ADF não rejeita raiz unitária nos resíduos $\\hat{u}_t$, os resíduos são $I(1)$, logo NÃO há cointegração e a regressão em nível é espúria.',
    solutionSteps: [
      'Regra de ouro de cointegração (Engle-Granger): duas séries $I(1)$ são cointegradas se e somente se existir combinação linear estacionária $I(0)$ entre elas.',
      'No teste ADF, a hipótese nula $H_0$ é: "existe raiz unitária (série NÃO estacionária)".',
      'NÃO rejeitar $H_0$ nos resíduos significa que $\\hat{u}_t \\sim I(1)$ (passeio aleatório), confirmando regressão espúria (sinalizada também por $R^2 = 0,94 > DW = 0,18$). Logo, deve-se diferenciar ($\\Delta Y_t, \\Delta X_t$).',
    ],
    fgvTrapAlert:
      'Nunca inverta a hipótese nula do teste ADF! Em ADF, $H_0$ = RAIZ UNITÁRIA (não estacionário). Rejeitar $H_0$ é que indica estacionariedade ($I(0)$).',
    tags: ['Cointegração', 'Regressão Espúria', 'Teste ADF'],
  },
  {
    id: 24,
    prova: 'P2',
    subjectId: 'estatistica_econometria',
    topicId: 'ee-5',
    editalRef: 'Econometria 6 · Dados em Painel (FE vs. RE) e Teste de Hausman',
    command:
      'Na estimação de um modelo com dados em painel de bancos brasileiros $Y_{it} = X_{it}\'\\beta + \\alpha_i + u_{it}$, suspeita-se de correlação entre o efeito individual não observado da instituição ($\\alpha_i$, como qualidade histórica de governança) e os regressores explicativos $X_{it}$. Ao rodar o Teste de Hausman, obtém-se p-valor $= 0,002$. A escolha econométrica CONSISTENTE para $\\beta$ e a justificativa correta são:',
    options: [
      {
        letter: 'A',
        text: 'Efeito Aleatório (RE), pois a rejeição da hipótese nula mostra que RE é mais eficiente e consistente.',
        trapNote: 'Falso: $H_0$ do Hausman afirma $\\text{Cov}(\\alpha_i, X_{it}) = 0$. Rejeitar $H_0$ ($p=0,002$) INVALIDA Efeito Aleatório (torna RE inconsistente!).',
      },
      {
        letter: 'B',
        text: 'MQO Agrupado (Pooled OLS), pois elimina automaticamente $\\alpha_i$ da amostra.',
        trapNote: 'Falso: Pooled OLS também sofre viés de variável omitida quando $\\text{Cov}(\\alpha_i, X_{it}) \\neq 0$.',
      },
      {
        letter: 'C',
        text: 'Efeito Fixo (FE), pois o p-valor $= 0,002$ rejeita a hipótese nula de exogeneidade do efeito individual ($\\text{Cov}(\\alpha_i, X_{it}) = 0$), tornando o estimador RE inconsistente.',
        trapNote: 'GABARITO! Com $p = 0,002 < 0,05$, rejeita-se $H_0$: há correlação entre $\\alpha_i$ e $X_{it}$. FE (transformação within ou primeiras diferenças) elimina $\\alpha_i$ e mantém consistência.',
      },
      {
        letter: 'D',
        text: 'Efeito Fixo (FE), permitindo estimar diretamente o efeito de variáveis estritamente invariantes no tempo, como região da sede do banco.',
        trapNote: 'Erro conceitual duplo: a transformação FE (within) ELIMINA todas as variáveis invariantes no tempo — não consegue estimar seus coeficientes!',
      },
      {
        letter: 'E',
        text: 'Efeito Aleatório (RE), pois FE só é consistente quando $T \\to \\infty$.',
        trapNote: 'Falso: o estimador Within (FE) é consistente inclusive para $T$ pequeno e $N \\to \\infty$ no painel estático.',
      },
    ],
    correctOption: 'C',
    requiredLevel: 'Intermediario',
    prerequisites: [
      'Hipóteses de Efeito Fixo vs. Efeito Aleatório',
      'Lógica do Teste de Especificação de Hausman',
    ],
    quickVerdict:
      'Alternativa C — $p = 0,002$ rejeita $H_0$ de Hausman ($\\text{Cov}(\\alpha_i, X)=0$), logo RE é inconsistente e deve-se usar Efeito Fixo (FE).',
    solutionSteps: [
      'Em Painel: FE é sempre consistente quando $\\text{Cov}(\\alpha_i, X_{it}) \\neq 0$ (pois elimina $\\alpha_i$), porém perde eficiência se $\\text{Cov} = 0$ e apaga variáveis invariantes no tempo.',
      'RE é eficiente e consistente APENAS sob $H_0$: $\\text{Cov}(\\alpha_i, X_{it}) = 0$.',
      'Hausman compara $\\hat{\\beta}_{FE} - \\hat{\\beta}_{RE}$. P-valor $= 0,002$ rejeita $H_0$ -> há correlação $\\implies$ escolha Efeito Fixo (FE).',
    ],
    fgvTrapAlert:
      'Fique atento à alternativa D: "FE estima variáveis invariantes no tempo" é armadilha clássica; FE elimina $\\alpha_i$ junto com qualquer regressor constante no tempo.',
    tags: ['Dados em Painel', 'Teste de Hausman', 'Efeito Fixo'],
  },

  // ==================== COSIF & CONTABILIDADE FINANCEIRA (P2) ====================
  {
    id: 25,
    prova: 'P2',
    subjectId: 'cosif',
    topicId: 'cos-2',
    editalRef: 'COSIF 2.1 · Resolução CMN nº 4.966/2021 (Instrumentos Financeiros Pós-2025)',
    command:
      'Nos termos da Resolução CMN nº 4.966/2021 (vigente desde 1º de janeiro de 2025 e alinhada à IFRS 9 no âmbito do COSIF), um ativo financeiro adquirido por instituição financeira deve ser classificado e mensurado na categoria de **Custo Amortizado** quando satisfizer cumulativamente:',
    options: [
      {
        letter: 'A',
        text: 'Modelo de negócios voltado à negociação ativa e frequente para lucros de curto prazo.',
        trapNote: 'Negociação ativa e frequente para realização de valor justo caracteriza Valor Justo no Resultado (VJR).',
      },
      {
        letter: 'B',
        text: 'Modelo de negócios de manutenção para recebimento dos fluxos de caixa contratuais E aprovação no teste SPPJ (fluxos constituem exclusivamente pagamentos de principal e juros sobre o principal em aberto).',
        trapNote: 'GABARITO! São os dois requisitos cumulativos da Res. CMN nº 4.966/2021 para Custo Amortizado.',
      },
      {
        letter: 'C',
        text: 'Modelo misto que contempla recebimento de fluxos de caixa contratuais e venda frequente de ativos, com ganhos não realizados contabilizados no Resultado.',
        trapNote: 'Modelo misto + SPPJ vai para VJORA (Valor Justo em Outros Resultados Abrangentes), cujo ajuste vai ao PL (ORA), não direto ao Resultado!',
      },
      {
        letter: 'D',
        text: 'Designação irrestrita da carteira em títulos mantidos até o vencimento, independentemente das características dos fluxos contratuais (SPPJ).',
        trapNote: 'Revogada pela 4.966/2021: títulos conversíveis/com alavancagem que falham no teste SPPJ vão obrigatoriamente para VJR.',
      },
      {
        letter: 'E',
        text: 'Participação societária ou instrumento patrimonial sem prazo de vencimento, mensurado por conveniência gerencial.',
        trapNote: 'Instrumentos patrimoniais (ações) não passam no teste SPPJ (não são principal + juros); vão em regra a VJR (ou opção irrevogável VJORA sem reciclagem).',
      },
    ],
    correctOption: 'B',
    requiredLevel: 'Intermediario',
    prerequisites: [
      'Transição Circ. 3.068/01 → Res. CMN 4.966/2021 (vigência 2025)',
      'Critério de Modelo de Negócios + Teste SPPJ',
    ],
    quickVerdict:
      'Alternativa B — Res. CMN nº 4.966/2021 exige modelo de negócios "manter para receber fluxos contratuais" + aprovação no teste SPPJ.',
    solutionSteps: [
      'A Res. CMN nº 4.966/2021 (em vigor desde 01/01/2025) substituiu as antigas classificações da Circ. 3.068.',
      'Custo Amortizado = Modelo "Manter para receber fluxos contratuais" + passa no SPPJ.',
      'VJORA (ajuste em Outros Resultados Abrangentes no PL) = Modelo misto ("receber fluxos E vender") + passa no SPPJ.',
      'VJR (ajuste direto no Resultado) = categoria residual (negociação ou reprovação no teste SPPJ).',
    ],
    fgvTrapAlert:
      'Atualização obrigatória 2025–2027: em 2024 a 4.966 ainda era futura; para o Bacen 2027 com a FGV ela já rege todos os balanços bancários!',
    tags: ['Res. CMN 4.966', 'COSIF', 'IFRS 9', 'SPPJ'],
  },
  {
    id: 26,
    prova: 'P2',
    subjectId: 'cosif',
    topicId: 'cos-2',
    editalRef: 'COSIF 2.2 · Perda Esperada em 3 Estágios (Res. CMN nº 4.966/2021)',
    command:
      'Em relação ao provisionamento para perdas associadas ao risco de crédito pela metodologia completa da Resolução CMN nº 4.966/2021 (segmentos S1 a S3), caso uma operação de empréstimo concedida originalmente em Estágio 1 ainda esteja adimplente, mas sofra **aumento significativo do risco de crédito (SICR)** desde o reconhecimento inicial sem caracterização de ativo com problema de recuperação, a instituição financeira deverá:',
    options: [
      {
        letter: 'A',
        text: 'Manter a provisão em 0,5% conforme a antiga faixa "A/B" de atraso até que ocorra inadimplência superior a 15 dias.',
        trapNote: 'Refere-se à revogada Res. CMN nº 2.682/1999 ("perda incorrida"/atraso), substituída em 2025.',
      },
      {
        letter: 'B',
        text: 'Reclassificar a operação para o Estágio 2 e reconhecer provisão equivalente à perda esperada para os próximos 12 meses.',
        trapNote: 'Perda esperada de 12 meses é a regra do ESTÁGIO 1! No Estágio 2 exige-se perda esperada de TODA A VIDA do instrumento.',
      },
      {
        letter: 'C',
        text: 'Reclassificar a operação para o Estágio 2 e constituir provisão para perda de crédito esperada considerando toda a vida útil esperada do instrumento financeiro (lifetime ECL).',
        trapNote: 'GABARITO! A mudança do horizonte de 12 meses (Estágio 1) para toda a vida remanescente (Estágio 2) por aumento significativo do risco de crédito (SICR) é o coração da Res. CMN nº 4.966.',
      },
      {
        letter: 'D',
        text: 'Baixar imediatamente a operação contra prejuízo contábil no Estágio 3, suspendendo a apropriação da taxa efetiva de juros sobre o valor bruto.',
        trapNote: 'Esse tratamento aplica-se ao Estágio 3 (ativo com problema de recuperação / default), não ao Estágio 2 ainda adimplente.',
      },
      {
        letter: 'E',
        text: 'Reconhecer a elevação da provisão diretamente contra Outros Resultados Abrangentes (PL) para não afetar o resultado.',
        trapNote: 'Perdas de crédito esperadas transitam pelo RESULTADO (despesa de provisão), não pelo PL (salvo ajustes iniciais da transição em 01/01/2025).',
      },
    ],
    correctOption: 'C',
    requiredLevel: 'Intermediario',
    prerequisites: [
      'Modelo de Perda Esperada (ECL) da IFRS 9 / Res. CMN 4.966',
      'Diferença entre Estágio 1 (12 meses), Estágio 2 (lifetime) e Estágio 3 (default/problema de recuperação)',
    ],
    quickVerdict:
      'Alternativa C — Estágio 2 (SICR sem default) exige provisão pela perda esperada de TODA A VIDA (lifetime) da operação, mesmo ainda em dia.',
    solutionSteps: [
      'Estágio 1 (risco não aumentou significativamente): provisão = Perda Esperada de 12 meses.',
      'Estágio 2 (aumento significativo de risco / SICR, ex.: atraso > 30 dias ou downgrade relevante): provisão = Perda Esperada de TODA A VIDA (lifetime) sobre o valor bruto.',
      'Estágio 3 (ativo com problema de recuperação, ex.: atraso > 90 dias ou falência/reestruturação gravosa): perda lifetime + cálculo de juros sobre o valor contábil LÍQUIDO da provisão.',
    ],
    fgvTrapAlert:
      'Pegadinha clássica de múltipla escolha: trocar o horizonte de 12 meses (Estágio 1) pelo horizonte de vida inteira (Estágio 2 e 3).',
    tags: ['Perda Esperada', 'Res. CMN 4.966', 'Estágios de Crédito'],
  },
  {
    id: 27,
    prova: 'P2',
    subjectId: 'cosif',
    topicId: 'cos-4',
    editalRef: 'COSIF 7 · Provisões, Passivos Contingentes e Ativos Contingentes (CPC 25)',
    command:
      'De acordo com o CPC 25 (recepcionado pelo CMN/COSIF via Res. CMN nº 3.823/2009), ao encerrar seu balanço anual, um banco apura dois processos judiciais: (I) ação trabalhista com parecer jurídico classificando a perda como **possível** (R$ 40 milhões); e (II) ação tributária favorável ao banco com ganho estimado de R$ 25 milhões classificado como **provável**, porém ainda pendente de julgamento definitivo em última instância. O registro contábil CORRETO nas demonstrações de divulgação é:',
    options: [
      {
        letter: 'A',
        text: 'Reconhecer provisão de R$ 40 milhões no Passivo (I) e ativo de R$ 25 milhões no Ativo (II).',
        trapNote: 'Errou os dois! Saída apenas POSSÍVEL não gera provisão, e ativo contingente PROVÁVEL ainda não é reconhecido no ativo.',
      },
      {
        letter: 'B',
        text: 'Divulgar o processo (I) como passivo contingente em Nota Explicativa e divulgar o processo (II) como ativo contingente apenas em Nota Explicativa, sem contabilizar nenhum dos dois no Balanço Patrimonial.',
        trapNote: 'GABARITO! Passivo com perda POSSÍVEL = Nota Explicativa (passivo contingente); Ativo Contingente com entrada PROVÁVEL = Nota Explicativa (só se reconhece no ativo quando a realização for PRATICAMENTE CERTA!).',
      },
      {
        letter: 'C',
        text: 'Reconhecer apenas a diferença líquida de R$ 15 milhões no Passivo.',
        trapNote: 'Compensação proibida nas normas contábeis e classificação errada dos dois itens.',
      },
      {
        letter: 'D',
        text: 'Não divulgar o processo (I) sequer em Nota Explicativa, e reconhecer R$ 25 milhões no Resultado por conservadorismo inverso.',
        trapNote: 'Só risco REMOTO dispensa Nota Explicativa em passivo contingente; se é POSSÍVEL, a Nota Explicativa é obrigatória.',
      },
      {
        letter: 'E',
        text: 'Reconhecer provisão de R$ 40 milhões no Passivo (I) por prudência e divulgar (II) apenas em Nota Explicativa.',
        trapNote: 'Errou o item (I): provisão só é reconhecida no passivo quando a saída de recursos for PROVÁVEL (além de obrigação presente e estimativa confiável).',
      },
    ],
    correctOption: 'B',
    requiredLevel: 'Basico',
    prerequisites: [
      'Matriz de probabilidades do CPC 25 para Passivos vs. Ativos Contingentes',
      'Critério assimétrico de prudência (provável vs. praticamente certo)',
    ],
    quickVerdict:
      'Alternativa B — assimetria do CPC 25: passivo "possível" → só Nota Explicativa; ativo "provável" → só Nota Explicativa (ativo exige "praticamente certo"!).',
    solutionSteps: [
      'Para obrigações presentes: Provável (+ estimativa confiável) → PROVISÃO (Balanço/DRE); Possível → Passivo Contingente (Nota Explicativa); Remoto → nada faz.',
      'Para ativos contingentes (assimetria da prudência!): Praticamente certo → deixa de ser contingente e é reconhecido no Ativo; Provável → só Nota Explicativa; Possível ou Remoto → nada faz.',
      'Portanto, em (I) e (II) nenhum entra no Balanço — ambos vão apenas para Notas Explicativas.',
    ],
    fgvTrapAlert:
      'FGV testa quase todo ano a assimetria "Provável no Passivo = Provisão vs. Provável no Ativo = Apenas Nota Explicativa"!',
    tags: ['CPC 25', 'Provisões', 'Ativo Contingente'],
  },
];

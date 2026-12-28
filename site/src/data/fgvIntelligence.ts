import { FgvTopicGuide, SubjectId } from '../types';

export interface BancaComparisonItem {
  id: string;
  dimension: string;
  cebraspe2024: string;
  fgv2027: string;
  actionTip: string;
  impactLevel: 'critico' | 'alto' | 'medio';
}

export const FGV_EXAM_COMPARISON: BancaComparisonItem[] = [
  {
    id: 'obj-format',
    dimension: 'Prova Objetiva & Regra de Marcação',
    cebraspe2024: '120 itens Certo/Errado (+1,00 / −0,50 / 0,00 em branco). Exige deixar itens duvidosos sem marcar.',
    fgv2027: 'Múltipla Escolha (A–E) sem desconto por erro. Zero em branco é regra absoluta; possível peso maior na Específica (P2).',
    actionTip: 'Treine eliminar 2–3 distratores antes do chute informado e controle o relógio em ~3 min/questão.',
    impactLevel: 'critico',
  },
  {
    id: 'portugues',
    dimension: 'Língua Portuguesa (Principal Filtro FGV)',
    cebraspe2024: 'Forte peso em análise morfossintática clássica (pontuação, vírgula/travessão, crase, colocação pronominal e reescrita).',
    fgv2027: 'Semântica contextual densa: inferência, polissemia, valores de preposições/conjunções, estrutura lógica e "EXCETO / NÃO se afirma".',
    actionTip: 'Migre parte do treino mecânico de gramática para interpretação analítica, lógica textual e provas recentes FGV (CVM/STN/Senado).',
    impactLevel: 'critico',
  },
  {
    id: 'logica-estat',
    dimension: 'Lógica & Estatística (P1)',
    cebraspe2024: 'Em 2024 os 10 itens da P1 foram 100% Estatística/Probabilidade (zero questões de Lógica Formal).',
    fgv2027: 'FGV costuma cobrar pesadamente proposições compostas, Leis de De Morgan, equivalências, quantificadores, combinatória e Bayes.',
    actionTip: 'Não ignore o tópico 1 de P1: domine negações, equivalências ("Se A então B") e problemas condicionais em tabela.',
    impactLevel: 'alto',
  },
  {
    id: 'econ-fin',
    dimension: 'Economia, Finanças & Econometria (P2)',
    cebraspe2024: 'Itens curtos de julgamento conceitual e pequenas deduções dentro de comandos objetivos.',
    fgv2027: 'Enunciados contextualizados longos (estudos de caso estilo CVM/STN/Senado) + algebrismo rápido + interpretação de modelos.',
    actionTip: 'Use a "2ª passada": faça questões conceituais rápidas primeiro e volte depois nos cálculos de IS-LM-BP, Cobb-Douglas e Duration.',
    impactLevel: 'alto',
  },
  {
    id: 'cosif-reg',
    dimension: 'COSIF & Regulação do SFN',
    cebraspe2024: 'Cobrou fortemente CPC-25, TVM e normas anteriores em P2 e P4 (2024).',
    fgv2027: 'Com vigência plena desde 01/01/2025, a Res. CMN nº 4.966/2021 (IFRS 9: perda esperada em 3 estágios, teste SPPJ) e a LC nº 179/2021 tendem a dominar.',
    actionTip: 'Atualize seu estudo de crédito/TVM para Estágios 1–3 de perda esperada e classificação Amortizado/VJORA/VJR.',
    impactLevel: 'alto',
  },
  {
    id: 'discursivas',
    dimension: 'Provas Discursivas (Estudo de Caso / Parecer)',
    cebraspe2024: 'P3 (40 linhas) + P4 (80 linhas) com fórmula proporcional de desconto gramatical NC − (k × NE / TL).',
    fgv2027: 'Questões técnicas curtas (20–30 linhas) divididas em alíneas (a, b, c), busca literal por conceitos do espelho e desconto fixo por erro.',
    actionTip: 'Corte introduções vagas: responda alínea por alínea logo na 1ª frase usando termos técnicos exatos e cadeias causais.',
    impactLevel: 'critico',
  },
];

export interface SubjectFgvShift {
  highShift: boolean;
  badge: string;
  tip: string;
}

export const FGV_SUBJECT_SHIFTS: Record<SubjectId, SubjectFgvShift> = {
  portugues: {
    highShift: true,
    badge: 'Mudança Máxima FGV',
    tip: 'Na FGV, Português define aprovação: priorize semântica, valores lógicos de conectivos/preposições e paráfrase além da gramática pura.',
  },
  logica_estatistica: {
    highShift: true,
    badge: 'Volta Lógica Formal',
    tip: 'Em 2024 caiu 100% Estatística; na FGV, Lógica Proposicional, De Morgan, equivalências e Teorema de Bayes voltam com força total.',
  },
  direito_adm: {
    highShift: false,
    badge: 'Foco LC 179 & LGPD',
    tip: 'FGV explora situações hipotéticas com Autarquia Especial (LC nº 179/2021), improbidade (dolo específico) e bases legais da LGPD.',
  },
  fundamentos_econ: {
    highShift: false,
    badge: 'Identidades & Elasticidade',
    tip: 'Foco em contas numéricas rápidas de identidades macro $(S-I)+(T-G)=NX$, multiplicador bancário e decomposição Slutsky/Hicks.',
  },
  macroeconomia: {
    highShift: true,
    badge: 'Casos IS-LM-BP & Taylor',
    tip: 'FGV testa cadeias causais completas com choques mistos em Mundell-Fleming, Regra de Taylor, Curva de Phillips e dinâmica $r-g$ da dívida.',
  },
  microeconomia: {
    highShift: false,
    badge: 'Algebrismo & Jogos',
    tip: 'Prepare-se para resolver numericamente Cobb-Douglas, duopólios (Cournot/Stackelberg), equilíbrio de Nash e informação assimétrica.',
  },
  financas: {
    highShift: true,
    badge: 'Cálculo + Regulação CVM/BCB',
    tip: 'Alta cobrança estilo FGV/CVM: contas de CAPM/Alfa, Duration Modificada, taxas forward da ETTJ e payoffs de derivativos.',
  },
  estatistica_econometria: {
    highShift: false,
    badge: 'Identificação & Diagnóstico',
    tip: 'Enunciados de saída de regressão: sinal de viés de variável omitida, cointegração vs. espúria, Hausman (FE vs. RE) e testes de hipótese.',
  },
  cosif: {
    highShift: true,
    badge: 'Res. CMN 4.966 (Pós-2025)',
    tip: 'Atualização crítica pós-2024: perda esperada (Estágios 1, 2 e 3), teste SPPJ e classificação Custo Amortizado / VJORA / VJR no COSIF.',
  },
  discursivas: {
    highShift: true,
    badge: '2 questões · 30 linhas (20 pts)',
    tip: 'No Edital nº 1/2026 (Perfil 2), são 2 questões técnicas de até 30 linhas (20 pts cada, mín. 10 em cada) cobrando apenas Específicas ligadas às atribuições do cargo (Item 11.7).',
  },
};

export const FGV_TOPIC_GUIDES: Record<string, FgvTopicGuide> = {
  'pt-1': {
    highShiftInFgv: true,
    styleSummary:
      'A FGV trata interpretação como raciocínio lógico sobre o texto: cobra inferências estritas, tese principal, pressupostos implícitos e perguntas negativas ("EXCETO", "NÃO se pode inferir").',
    fgvTraps: [
      'Apresentar alternativa verdadeira no mundo real ("faz sentido econômico"), porém não sustentada pelo texto.',
      'Inverter relação de causa e consequência ou condição necessária vs. suficiente em textos argumentativos.',
      'Cobrar valor comunicativo de gêneros textuais e função de citações/exemplos no parágrafo.',
    ],
    extraWatchout: 'Ponto crítico na transição Cebraspe → FGV: dedique pelo menos 50% do estudo de Português à semântica e argumentação em questões FGV.',
  },
  'pt-2': {
    highShiftInFgv: true,
    styleSummary:
      'FGV testa pesadamente o valor semântico exato de conectivos ("conquanto", "posto que", "senão", "à medida que" vs. "na medida em que") e a ambiguidade de pronomes anafóricos.',
    fgvTraps: [
      'Trocar "à medida que" (proporcionalidade) por "na medida em que" (causa) em itens de reescrita.',
      'Explorar "posto que" (concessivo = embora) como se fosse causal ou condicional.',
      'Ambiguidade pronominal intencional com "seu/sua", "ele/ela" e pronome relativo.',
    ],
  },
  'pt-3': {
    highShiftInFgv: false,
    styleSummary:
      'Menos mecânica que o Cebraspe e mais funcional: cobra mudança de sentido gerada por vírgula em adjetivas/deslocamentos, paralelismo sintático, voz passiva e regência no contexto.',
    fgvTraps: [
      'Usar preposição antes do pronome relativo exigida pelo verbo subordinado ("a norma a que se refere" vs. "que se refere").',
      'Confundir partícula apassivadora ("analisaram-se os dados") com índice de indeterminação ("precisa-se de dados").',
      'Alterar significado ao mover advérbios de foco ("apenas", "somente", "mesmo").',
    ],
  },
  'pt-4': {
    highShiftInFgv: true,
    styleSummary:
      'Reescrita FGV exige equivalência simultânea de correção, sentido e nível de registro (formalidade), além de nominalizações (verbo → substantivo) e troca de voz ativa ↔ passiva.',
    fgvTraps: [
      'Manter a gramática perfeita enquanto altera sutilmente a modalidade (fato certo → hipótese) ou o agente da passiva.',
      'Nominalizações mal construídas que trocam complemento nominal por adjunto ou quebram paralelismo.',
    ],
  },
  'le-1': {
    highShiftInFgv: true,
    styleSummary:
      'Diferente de 2024 (quando o Cebraspe zerou Lógica Formal), a FGV cobra rotineiramente negações, equivalências de "Se P então Q", Leis de De Morgan, quantificadores ("Todo / Algum / Nenhum") e sequências lógicas.',
    fgvTraps: [
      'Negar "Se P então Q" respondendo "Se ¬P então ¬Q" ou "Se Q então P" (a negação correta é $P \\land \\neg Q$).',
      'Negar "Todo auditor domina econometria" com "Nenhum auditor..." (o correto é "Algum auditor não domina...").',
      'Confundir equivalência ($\\neg Q \\rightarrow \\neg P$ ou $\\neg P \\lor Q$) com recíproca ($Q \\rightarrow P$).',
    ],
    extraWatchout: 'Ponto cego típico de quem estudou só pela prova BCB 2024: revise Lógica Proposicional completa antes do edital!',
  },
  'le-2': {
    highShiftInFgv: false,
    styleSummary:
      'Cobrança direta com problemas contextualizados sobre alteração de média/mediana/desvio-padrão após reajustes salariais ou remoção de outliers, além de tabelas de frequência.',
    fgvTraps: [
      'Aplicar somatório de constante $Y = X + b$ alterando o desvio-padrão (constante aditiva NÃO muda variância/DP!).',
      'Pedir média ponderada de grupos com tamanhos diferentes e o candidato fazer média aritmética simples.',
    ],
  },
  'le-3': {
    highShiftInFgv: true,
    styleSummary:
      'Forte ênfase FGV em problemas de contagem (combinação com restrições "pelo menos k"), probabilidade condicional, árvores de decisão e Teorema de Bayes.',
    fgvTraps: [
      'Confundir $P(A|B)$ com $P(B|A)$ em problemas de triagem de risco ou testes diagnósticos (inversão de Bayes).',
      'Contar ordem em comissões onde a ordem não importa (arranjo no lugar de combinação).',
    ],
  },
  'da-1': {
    highShiftInFgv: true,
    styleSummary:
      'Para o BCB, espere questões casuísticas envolvendo Autarquia de Natureza Especial (LC nº 179/2021), limites de autonomia, mandatos não coincidentes e hierarquia administrativa.',
    fgvTraps: [
      'Dizer que o Presidente do BCB tem status de Ministro de Estado (foi revogado pela LC 179/2021) ou pode ser exonerado "ad nutum".',
      'Confundir desconcentração (órgãos internos, há hierarquia) com descentralização (autarquias/estatais, apenas tutela/controle finalístico).',
    ],
  },
  'da-2': {
    highShiftInFgv: false,
    styleSummary:
      'Casos práticos sobre anulação vs. revogação (Súmula 473 STF), convalidação e Improbidade Administrativa após a reforma da Lei nº 14.230/2021.',
    fgvTraps: [
      'Aceitar improbidade na modalidade culposa (desde a Lei nº 14.230/2021 exige-se dolo específico, inclusive no art. 10).',
      'Confundir competência e finalidade (vícios em regra insanáveis quanto à finalidade) na convalidação.',
    ],
  },
  'da-3': {
    highShiftInFgv: false,
    styleSummary:
      'Situações hipotéticas de Direito Disciplinar na Lei nº 8.112/1990: acumulação de cargos, prescrição da ação disciplinar e hipóteses de demissão vs. suspensão.',
    fgvTraps: [
      'Termo inicial da prescrição no PAD (data em que o fato se tornou conhecido pela autoridade competente, não da prática do fato!).',
      'Estabilidade vs. vitaliciedade e prazos do estágio probatório/posse/exercício (30 e 15 dias).',
    ],
  },
  'da-4': {
    highShiftInFgv: false,
    styleSummary:
      'Aplicação concreta da LGPD (bases legais, dados sensíveis, Open Finance/ANPD), LAI (prazos de resposta e sigilo bancário/comercial) e quarentena de ex-dirigentes (Lei 12.813/2013).',
    fgvTraps: [
      'Prazo de quarentena de conflito de interesses (6 meses para ex-ocupantes de cargos estratégicos/direção, não 12 meses).',
      'Exigir consentimento do titular quando o tratamento decorre de cumprimento de obrigação legal/regulatória do BCB.',
    ],
  },
  'fe-1': {
    highShiftInFgv: false,
    styleSummary:
      'Questões numéricas clássicas de identidades macroeconômicas ($(S_p-I)+(T-G)=NX$), PIB vs. PNB ($RLEE$) e transações correntes vs. conta financeira.',
    fgvTraps: [
      'Trocar sinal da RLEE ou esquecer que poupança externa equivale ao déficit em transações correntes ($M - X$).',
      'Confundir Índice de Laspeyres (base fixa, superestima inflação) com Paasche (cesta corrente).',
    ],
  },
  'fe-2': {
    highShiftInFgv: false,
    styleSummary:
      'Cálculo direto do multiplicador bancário $m = 1/[c + r(1-c)]$, operações de redesconto/open market do BCB e efeito sobre M1 vs. Base Monetária.',
    fgvTraps: [
      'Confundir variação de $r$ (compulsório: muda o multiplicador, não a base monetária $B$) com operação compromissada (altera $B$).',
      'Incluir reservas bancárias compulsórias dentro de $M1$ ($M1$ = PMPP + depósitos à vista).',
    ],
  },
  'fe-3': {
    highShiftInFgv: false,
    styleSummary:
      'Deslocamentos simultâneos de oferta e demanda (quando preço ou quantidade fica indeterminado) e eficiência produtiva na Fronteira de Possibilidades de Produção.',
    fgvTraps: [
      'Afirmar direção simultânea de preço E quantidade quando duas curvas deslocam ao mesmo tempo.',
      'Confundir movimento ao longo da curva (mudança de preço do bem) com deslocamento da curva (renda, tecnologia).',
    ],
  },
  'fe-4': {
    highShiftInFgv: false,
    styleSummary:
      'Preferências regulares, bem de Giffen vs. bem inferior, e comparação gráfica/numérica entre efeito-substituição (sempre negativo para preço próprio) e efeito-renda.',
    fgvTraps: [
      'Todo bem de Giffen é inferior, mas nem todo bem inferior é de Giffen (no bem inferior comum, $|ES| > |ER|$).',
      'Confundir inclinação da restrição orçamentária ($-p_x/p_y$) com razão de utilidades marginais em bens substitutos perfeitos.',
    ],
  },
  'mac-1': {
    highShiftInFgv: true,
    styleSummary:
      'Alta probabilidade na FGV de questões cobrando álgebra básica de Solow (estado estacionário $sf(k) = (n+g+\\delta)k$, Regra de Ouro), escolha intertemporal ($c_1, c_2$) e choques em DA/OA.',
    fgvTraps: [
      'Afirmar que aumento na taxa de poupança eleva permanentemente a taxa de crescimento do PIB per capita no Solow sem progresso técnico (eleva apenas o nível de estado estacionário!).',
      'Confundir efeito da política fiscal no curto prazo vs. longo prazo com neutralidade monetária.',
    ],
  },
  'mac-2': {
    highShiftInFgv: true,
    styleSummary:
      'Cenários realistas de Copom / BCB: Princípio de Taylor ($\\alpha_\\pi > 1$ para estabilidade), inconsistência dinâmica (Kydland-Prescott / Barro-Gordon), viés inflacionário e canais de transmissão.',
    fgvTraps: [
      'Achar que se a inflação sobe $1\\text{ p.p.}$ e o BCB sobe a Selic em $0,8\\text{ p.p.}$ houve aperto real (o juro REAL $i - \\pi$ caiu $\\Rightarrow$ viola o Princípio de Taylor!).',
      'Confundir meta de inflação (CMN) com execução/tolerância e sistema de metas contínuas.',
    ],
  },
  'mac-3': {
    highShiftInFgv: false,
    styleSummary:
      'Integração entre Basileia III (colchões de conservação e contracíclico, LCR, NSFR), risco sistêmico pró-cíclico e coordenação entre política monetária e macroprudencial.',
    fgvTraps: [
      'Trocar LCR (liquidez de 30 dias em estresse) por NSFR (financiamento estável em horizonte de 1 ano).',
      'Ignorar que reserva de capital contracíclica é ativada no boom de crédito e liberada na desaceleração.',
    ],
  },
  'mac-4': {
    highShiftInFgv: true,
    styleSummary:
      'Questões numéricas estilo STN/FGV usando a equação de dinâmica da dívida $\\Delta b = \\frac{r-g}{1+g}b - s$, Equivalência Ricardiana e diferença metodológica DBGG vs. DLSP.',
    fgvTraps: [
      'Esquecer que reservas internacionais elevadas fazem a $DBGG$ responder diferente da $DLSP$ quando há desvalorização cambial (ativos em moeda estrangeira reduzem a DLSP!).',
      'Tratar déficit primário incluindo despesa de juros (juros compõem o déficit nominal, não o primário).',
    ],
  },
  'mac-5': {
    highShiftInFgv: true,
    styleSummary:
      'Mundell-Fleming com mobilidade perfeita/imperfeita de capitais é figurinha carimbada da FGV (STN, CVM, Senado): compara eficácia fiscal vs. monetária nos dois regimes cambiais.',
    fgvTraps: [
      'Com perfeita mobilidade e câmbio flutuante, expansão fiscal provoca entrada de capitais, apreciação cambial e crowding-out integral via $NX$ (produto volta ao inicial!).',
      'Inverter condição de Marshall-Lerner ($|\\varepsilon_x| + |\\varepsilon_m| > 1$) com curva J de curto prazo.',
    ],
  },
  'mac-6': {
    highShiftInFgv: false,
    styleSummary:
      'Curva de Phillips aceleracionista e Novo-Keynesiana ($\\pi_t = \\beta E_t\\pi_{t+1} + \\kappa x_t + u_t$), NAIRU e taxa de sacrifício sob expectativas adaptativas vs. racionais.',
    fgvTraps: [
      'Confundir choque de oferta negativo (desloca Phillips para cima: estagflação) com choque de demanda positivo (movimento ao longo da curva).',
      'Ignorar que sob expectativas racionais críveis, desinflação anunciada reduz custo em produto.',
    ],
  },
  'mac-7': {
    highShiftInFgv: false,
    styleSummary:
      'Modelo RBC: choques tecnológicos reais exógenos, substituição intertemporal do trabalho e neutralidade monetária (moeda é "véu", correlação moeda-produto ocorre por endogeneidade bancária).',
    fgvTraps: [
      'Explicar recessões no modelo RBC por rigidez nominal de salários ou preços (RBC assume preços/salários totalmente flexíveis!).',
    ],
  },
  'mac-8': {
    highShiftInFgv: false,
    styleSummary:
      'Diferenciação entre salários de eficiência (Shapiro-Stiglitz), modelos insider-outsider, custos de menu e curva de salário real pró-cíclica vs. contracíclica.',
    fgvTraps: [
      'Confundir desemprego friccional/estrutural (taxa natural) com desemprego involuntário keynesiano por rigidez nominal.',
    ],
  },
  'mic-1': {
    highShiftInFgv: true,
    styleSummary:
      'A FGV gosta de microeconomia quantitativa direta: resolver Lagrangeanos simples de Cobb-Douglas/Leontief/Substitutos Perfeitos, Lema de Shephard, Identidade de Roy e rendimentos de escala.',
    fgvTraps: [
      'Em função Leontief $U = \\min(ax, by)$, tentar igualar $TMS = p_x/p_y$ (não é diferenciável no vértice; iguala-se $ax = by$!).',
      'Confundir elasticidade-renda/preço marshaliana com hicksiana (compensada).',
    ],
  },
  'mic-2': {
    highShiftInFgv: true,
    styleSummary:
      'Cálculo rápido de equilíbrio em Cournot, Stackelberg (vantagem do 1º movedor), Bertrand com custos simétricos/assimétricos e jogos estratégicos em forma normal/extensiva (SPE).',
    fgvTraps: [
      'Em Stackelberg, aplicar reação simétrica de Cournot em vez de substituir a função de melhor resposta da seguidora na função lucro da líder.',
      'No dilema dos prisioneiros finito repetido, ignorar que indução retroativa preserva a não cooperação sem gatilhos infinitos.',
    ],
  },
  'mic-3': {
    highShiftInFgv: false,
    styleSummary:
      'Regulação financeira & falhas: seleção adversa (Akerlof / Stiglitz-Weiss em racionamento de crédito), risco moral em bancos com seguro-depósito, Pigou vs. Coase e bens públicos (Samuelson).',
    fgvTraps: [
      'Inverter risco moral (pós-contratual / ação oculta) com seleção adversa (pré-contratual / tipo oculto).',
      'Aplicar Teorema de Coase ignorando que ele falha quando os custos de transação são altos ou direitos de propriedade são difusos.',
    ],
  },
  'mic-4': {
    highShiftInFgv: false,
    styleSummary:
      'Caixa de Edgeworth, condição de eficiência de Pareto ($TMS_A = TMS_B$), 1º e 2º Teoremas do Bem-Estar e Lei de Walras ($\\sum p_i z_i(p) \\equiv 0$).',
    fgvTraps: [
      'Achar que o 1º Teorema do Bem-Estar garante justiça distributiva (ele garante apenas eficiência de Pareto dado o dote inicial).',
      'Esquecer convexidade estrita de preferências como condição do 2º Teorema.',
    ],
  },
  'mic-5': {
    highShiftInFgv: false,
    styleSummary:
      'Teoria da Perspectiva (Kahneman & Tversky): função valor em S (côncava nos ganhos, convexa nas perdas e mais inclinada para perdas), ponderação de probabilidades e vieses heurísticos.',
    fgvTraps: [
      'Inverter a curvatura da função valor: aversão ao risco ocorre nos ganhos (concavidade), mas propensão ao risco ocorre no domínio das perdas (convexidade)!',
    ],
  },
  'fin-1': {
    highShiftInFgv: true,
    styleSummary:
      'Questões estilo FGV/CVM combinando características operacionais de títulos públicos (LFT, LTN, NTN-B), fundos CVM 175, CRA/CRI/LCI/LCA e estratégias básicas com derivativos.',
    fgvTraps: [
      'Confundir marcação a mercado da NTN-B Principal com LFT (LFT tem duration próxima a zero na taxa pós, enquanto NTN-B sofre risco de taxa real de juros!).',
      'Confundir titular (comprador, tem o direito) com lançador (vendedor, tem a obrigação se exercido) em puts e calls.',
    ],
  },
  'fin-2': {
    highShiftInFgv: false,
    styleSummary:
      'Formas da Hipótese de Eficiência de Mercado (fraca, semiforte, forte), anomalias empíricas (efeito momento/tamanho) e gestão passiva vs. ativa.',
    fgvTraps: [
      'Dizer que análise fundamentalista gera retornos anormais na forma semiforte (na semiforte preços já refletem toda informação pública!).',
    ],
  },
  'fin-3': {
    highShiftInFgv: false,
    styleSummary:
      'Cálculo de variância de carteira com 2 ativos ($\\sigma_p^2 = w_1^2\\sigma_1^2 + w_2^2\\sigma_2^2 + 2w_1w_2\\rho_{12}\\sigma_1\\sigma_2$), Fronteira Eficiente, CAL e Teorema da Separação de Tobin.',
    fgvTraps: [
      'Esquecer que diversificação só elimina risco total completamente quando $\\rho = -1$; para $\\rho = 0$ reduz risco mas não o zera.',
      'Confundir CAL/CML (risco total $\\sigma$) com SML (risco sistemático $\\beta$).',
    ],
  },
  'fin-4': {
    highShiftInFgv: true,
    styleSummary:
      'Contas diretas de retorno exigido pelo CAPM, Beta de carteira como média ponderada dos betas, Alfa de Jensen e decomposição multifatorial do APT.',
    fgvTraps: [
      'Ativo com $\\alpha > 0$ está SUBVALORIZADO (acima da SML), não sobrevalorizado!',
      'Calcular CAPM usando variância no lugar do Beta ou somar $R_f$ duas vezes no prêmio de risco $(E(R_m) - R_f)$.',
    ],
  },
  'fin-5': {
    highShiftInFgv: false,
    styleSummary:
      'Teorias da ETTJ (Expectativas Puras, Preferência pela Liquidez, Segmentação de Mercado) + cálculo numérico de taxa forward implícita entre vértices $t_1$ e $t_2$.',
    fgvTraps: [
      'Na Teoria da Preferência pela Liquidez, uma curva positivamente inclinada não significa necessariamente expectativa de alta de juros futuros (pode ser apenas prêmio de prazo positivo!).',
    ],
  },
  'fin-6': {
    highShiftInFgv: true,
    styleSummary:
      'Cálculo obrigatório FGV de Duration Modificada ($D_{mod} = D/(1+y)$), estimativa de queda/alta do PU ($\\Delta P / P \\approx -D_{mod}\\Delta y + \\frac{1}{2}C(\\Delta y)^2$) e propriedades da convexidade positiva.',
    fgvTraps: [
      'Aplicar $-D_{mac}\\Delta y$ esquecendo de dividir por $(1+y/k)$ para achar a Duration Modificada.',
      'Esquecer que a aproximação linear subestima ganhos de preço quando o juro cai e superestima perdas quando o juro sobe (efeito benéfico da convexidade positiva!).',
    ],
  },
  'fin-7': {
    highShiftInFgv: false,
    styleSummary:
      'Comparação entre VaR (não subaditivo fora de elípticas!) e Expected Shortfall (ES / CVaR coerente), backtesting de Kupiec e taxonomia de riscos climáticos físicos vs. de transição.',
    fgvTraps: [
      'Chamar VaR de medida coerente de risco (VaR viola subaditividade em caudas assimétricas/não normais — ES satisfaz!).',
      'Confundir risco climático de transição (regulação carbono/tecnologia) com risco físico (eventos climáticos extremos).',
    ],
  },
  'ee-1': {
    highShiftInFgv: false,
    styleSummary:
      'Lei da Esperança Iterada ($E[E(Y|X)] = E[Y]$), variância condicional, Teorema Central do Limite e Lei dos Grandes Números aplicada a médias amostrais.',
    fgvTraps: [
      'Confundir convergência em probabilidade (LGN: $\\bar{X}_n \\xrightarrow{p} \\mu$) com convergência em distribuição (TCL: $\\sqrt{n}(\\bar{X}_n - \\mu) \\xrightarrow{d} N(0, \\sigma^2)$).',
    ],
  },
  'ee-2': {
    highShiftInFgv: false,
    styleSummary:
      'Cálculo ou identificação de Estimador de Máxima Verossimilhança (EMV), propriedades assintóticas (invariância, consistência, eficiência de Cramér-Rao) e interpretação precisa de p-valor e erro Tipo I/II.',
    fgvTraps: [
      'Dizer que "p-valor é a probabilidade de $H_0$ ser verdadeira" (é a probabilidade de observar estatística tão extrema quanto a amostra, SUPONDO $H_0$ verdadeira!).',
    ],
  },
  'ee-3': {
    highShiftInFgv: true,
    styleSummary:
      'Foco pesado FGV em viés de variável omitida ($\\text{plim }\\hat{\\beta}_1 = \\beta_1 + \\beta_2\\frac{\\text{Cov}(X_1,X_2)}{\\text{Var}(X_1)}$), erro de medida (viés de atenuação), multicolinearidade e heterocedasticidade.',
    fgvTraps: [
      'Afirmar que heterocedasticidade torna os estimadores de MQO viesados (MQO permanece não-viesado e consistente; o problema recai nos erros-padrão e testes t/F!).',
      'Errar o sinal do viés de variável omitida quando $\\beta_2$ e $\\text{Cov}(X_1,X_2)$ têm sinais opostos.',
    ],
  },
  'ee-4': {
    highShiftInFgv: false,
    styleSummary:
      'Diferença entre $I(0)$ e $I(1)$, regressão espúria ($R^2$ alto, $t$ alto e $DW$ muito baixo), cointegração (Engle-Granger / VEC) e ordem causal no VAR (Cholesky vs. Granger).',
    fgvTraps: [
      'Tratar Causalidade de Granger como causalidade econômica estrutural (é precedência temporal preditiva!).',
      'Aplicar diferenças em séries cointegradas descartando o termo de correção de erro (perde-se a relação de longo prazo!).',
    ],
  },
  'ee-5': {
    highShiftInFgv: false,
    styleSummary:
      'Identificação causal em Painel (FE absorve heterogeneidade invariante no tempo $\\alpha_i$; RE exige $\\text{Cov}(\\alpha_i, X_{it}) = 0$) + Teste de Hausman, 2SLS e Diff-in-Diff.',
    fgvTraps: [
      'Rejeitar $H_0$ no Teste de Hausman e escolher Efeito Aleatório (rejeitar $H_0$ indica correlação entre $\\alpha_i$ e $X$, logo deve-se usar Efeito Fixo!).',
      'Ignorar que em Diff-in-Diff a hipótese identificadora crítica é a de tendências paralelas antes da intervenção.',
    ],
  },
  'ee-6': {
    highShiftInFgv: false,
    styleSummary:
      'Cadeias de Markov discretas: matriz de transição estocástica, cálculo da distribuição estacionária $\\pi P = \\pi$ e diferença entre passeio aleatório com/sem drift e martingale.',
    fgvTraps: [
      'Errar multiplicação linha vs. coluna em $\\pi P = \\pi$ (soma de cada LINHA da matriz de transição é 1).',
    ],
  },
  'cos-1': {
    highShiftInFgv: true,
    styleSummary:
      'Competência normativa no SFN (Lei 4.595/64: CMN expede diretrizes gerais e BCB regulamenta o COSIF), essência sobre a forma e transição regulatória pós-2025.',
    fgvTraps: [
      'Trocar competência privativa do BCB de estruturar o COSIF por competência da CVM/CFC para instituições financeiras.',
    ],
  },
  'cos-2': {
    highShiftInFgv: true,
    styleSummary:
      'A GRANDE virada pós-2024 no COSIF: **Resolução CMN nº 4.966/2021** (em vigor desde 01/01/2025). Cobra classificação em 3 categorias (Custo Amortizado, VJORA, VJR pelo teste SPPJ + modelo de negócios) e modelo de Perda Esperada em 3 estágios!',
    fgvTraps: [
      'Responder pelas faixas mecânicas de atraso da revogada Res. 2.682/1999 ("perda incorrida") em vez da perda esperada prospectiva (Estágio 1: 12 meses; Estágios 2 e 3: vida inteira).',
      'Confundir destino do ganho/perda não realizado entre VJORA (vai para Outros Resultados Abrangentes no PL) e VJR (vai direto para o Resultado).',
    ],
    extraWatchout: 'Atualização obrigatória 2025/2027: em 2024 a Res. 4.966 ainda entraria em vigor; hoje já está 100% vigente e é aposta certa da FGV no Bacen 2027!',
  },
  'cos-3': {
    highShiftInFgv: false,
    styleSummary:
      'Contabilização de arrendamento pelo arrendatário (direito de uso + passivo de arrendamento, Res. 4.977), BNDU (mensuração pelo menor entre valor contábil e valor justo líquido de venda) e teste de recuperabilidade.',
    fgvTraps: [
      'Classificar contratos com prazo > 12 meses de ativo relevante fora do balanço como simples despesa operacional.',
    ],
  },
  'cos-4': {
    highShiftInFgv: false,
    styleSummary:
      'Critérios objetivos do CPC 25 (Res. CMN 3.823/2009): Provisão (obrigação presente + saída provável + mensuração confiável → Passivo), Passivo Contingente (apenas Nota Explicativa se possível; nada se remota) e Ativo Contingente.',
    fgvTraps: [
      'Reconhecer Ativo Contingente no balanço por probabilidade provável (Ativo só é reconhecido quando realização é PRATICAMENTE CERTA; se provável, vai só para nota explicativa!).',
    ],
  },
  'cos-5': {
    highShiftInFgv: false,
    styleSummary:
      'Estrutura do Patrimônio Líquido (Reservas de Capital vs. Reserva Legal 5%/20% vs. Ações em Tesouraria retificadora), DFC (método direto/indireto) e JCP vs. Dividendos.',
    fgvTraps: [
      'Somar Ações em Tesouraria ou Ajustes Negativos de Avaliação Patrimonial positivo no PL em vez de tratá-los como retificadores.',
    ],
  },
  'cos-6': {
    highShiftInFgv: false,
    styleSummary:
      'Perímetro de consolidação do Conglomerado Prudencial (Res. CMN 4.950), cooperativas/consórcios (autonomia patrimonial dos grupos) e perda de pressuposto de continuidade na liquidação extrajudicial.',
    fgvTraps: [
      'Misturar contas do grupo de consórcio com patrimônio próprio da administradora ou manter ágio/intangíveis sem valor realizável em liquidação extrajudicial.',
    ],
  },
  'disc-p3': {
    highShiftInFgv: true,
    styleSummary:
      'Na FGV, a discursiva de conhecimentos gerais ou estudos de caso curtos (20–30 linhas) troca redação ampla por respostas diretas a quesitos específicos (alíneas a, b, c) com critérios fechados de conteúdo e penalidade direta por desvio gramatical.',
    fgvTraps: [
      'Gastar 6 linhas de introdução genérica sem responder à alínea (a) — na FGV isso desperdiça espaço de um espelho objetivo e corta pontos.',
    ],
  },
  'disc-p4': {
    highShiftInFgv: true,
    styleSummary:
      'Estudo de caso técnico estilo CVM/STN/FGV: avalia domínio exato de terminologia econômica/contábil, cadeia causal completa (instrumento → canal → efeito) e precisão matemática quando solicitada.',
    fgvTraps: [
      'Responder usando senso comum jornalístico em vez de modelos econômicos e normas oficiais do CMN/BCB.',
    ],
  },
};

export interface FgvEditalWatchNote {
  priority: 'Prioridade FGV' | 'Atenção FGV';
  reason: string;
}

/**
 * Destaca subitens do checklist oficial onde a mudança para FGV exige atenção redobrada
 * sem quebrar ou alterar IDs/estatísticas originais do rastreador.
 */
export const FGV_EDITAL_WATCH_BY_TOPIC: Record<string, FgvEditalWatchNote> = {
  'pt-1': {
    priority: 'Prioridade FGV',
    reason: 'FGV testa inferência rigorosa, tese e "EXCETO/NÃO" muito além do literal.',
  },
  'pt-2': {
    priority: 'Prioridade FGV',
    reason: 'Conectores concessivos/causais/proporcionais são o foco nº 1 da FGV.',
  },
  'pt-4': {
    priority: 'Prioridade FGV',
    reason: 'Reescrita, paráfrase e semântica contextual decidem P1 na FGV.',
  },
  'le-1': {
    priority: 'Prioridade FGV',
    reason: 'Zerado em 2024, mas volta forte na FGV (De Morgan, quantificadores, equivalências).',
  },
  'le-3': {
    priority: 'Atenção FGV',
    reason: 'Combinatória e Teorema de Bayes aparecem com alta frequência na FGV.',
  },
  'da-1': {
    priority: 'Atenção FGV',
    reason: 'Autarquia de Natureza Especial (LC nº 179/2021) em casos práticos.',
  },
  'mac-1': {
    priority: 'Atenção FGV',
    reason: 'Algebrismo de Solow e escolha intertemporal em múltipla escolha.',
  },
  'mac-2': {
    priority: 'Atenção FGV',
    reason: 'Princípio de Taylor e desancoragem em questões e discursivas.',
  },
  'mac-4': {
    priority: 'Atenção FGV',
    reason: 'Dinâmica da dívida (r−g) e DBGG × DLSP estilo STN/FGV.',
  },
  'mac-5': {
    priority: 'Prioridade FGV',
    reason: 'Mundell-Fleming com mobilidade de capitais é tema clássico de prova FGV.',
  },
  'mic-1': {
    priority: 'Atenção FGV',
    reason: 'Cálculo rápido de cestas ótimas (Cobb-Douglas / Leontief).',
  },
  'mic-2': {
    priority: 'Atenção FGV',
    reason: 'Resolução numérica de Cournot, Stackelberg e Nash.',
  },
  'fin-1': {
    priority: 'Atenção FGV',
    reason: 'Perfil FGV/CVM com títulos públicos, fundos e derivativos.',
  },
  'fin-4': {
    priority: 'Prioridade FGV',
    reason: 'Cálculo direto de CAPM, Beta e Alfa de Jensen.',
  },
  'fin-6': {
    priority: 'Prioridade FGV',
    reason: 'Duration Modificada + aproximação de PU com convexidade.',
  },
  'ee-3': {
    priority: 'Prioridade FGV',
    reason: 'Viés de variável omitida e propriedades sob heterocedasticidade.',
  },
  'cos-1': {
    priority: 'Atenção FGV',
    reason: 'Marco CMN/BCB e atualização contábil vigente.',
  },
  'cos-2': {
    priority: 'Prioridade FGV',
    reason: 'Res. CMN 4.966/2021 (vigente 2025): perda esperada 3 estágios + SPPJ.',
  },
  'disc-p3': {
    priority: 'Prioridade FGV',
    reason: 'Discursiva FGV foca estudo de caso com alíneas e desconto direto.',
  },
  'disc-p4': {
    priority: 'Prioridade FGV',
    reason: 'Espelho por palavras-chave e cadeia causal rigorosa em 20–30 linhas.',
  },
};

import { FgvDiscursiveTask } from '../types';

/**
 * Banco de questões discursivas inéditas no padrão oficial do Edital nº 1/2026 (Banca FGV):
 * - Item 11.1: 2 questões discursivas técnicas por prova, até 30 linhas e 20 pontos cada,
 *   exclusivamente sobre Conhecimentos Específicos (Módulo II do Anexo I — Perfil 2).
 * - Item 11.7: Conteúdo programático do Anexo I adequado às atribuições do cargo/perfil (Item 3.3).
 * - Item 11.9: Caráter eliminatório com nota mínima de 10,00 pontos EM CADA questão.
 */
export const FGV_DISCURSIVE_TASKS: FgvDiscursiveTask[] = [
  {
    id: 'fgv-q1',
    code: 'Q1 · Macro',
    subjectCategory: 'Macroeconomia',
    title: 'Regime de Metas para a Inflação, Regra de Taylor e Curva de Phillips com Desancoragem',
    subjectFocus: 'Macroeconomia (Itens 1, 2, 3 e 6) · 20,00 pts · até 30 linhas',
    editalTopics: [
      'Macroeconomia 1: Produto potencial e hiato do produto',
      'Macroeconomia 3: Regras vs. discricionariedade, credibilidade, inconsistência temporal, Regra de Taylor, canais de transmissão e metas para a inflação',
      'Macroeconomia 6: Curva de Phillips, expectativas racionais e inflação',
    ],
    cargoAttribution:
      'Formulação, execução, acompanhamento e controle da política monetária; gestão do sistema de metas para a inflação; elaboração de estudos, relatórios e pareceres econômicos (Item 3.3 · Art. 3º da Lei nº 9.650/1998).',
    maxScore: 20,
    minPassScore: 10,
    maxLines: 30,
    grammarPenaltyPerError: 0.25,
    scenarioText:
      'Na condição de Auditor do BCB (Perfil 2 — Política Econômica) elaborando nota técnica para reunião do Comitê de Política Monetária (Copom), avalie um cenário em que a economia opera inicialmente próxima ao produto potencial ($y_t \\approx 0$), mas sofre simultaneamente: (i) choque adverso de oferta sobre alimentos e energia; e (ii) desancoragem das expectativas de inflação de médio prazo ($E_t \\pi_{t+h} > \\pi^*$), elevando o componente inercial e os repasses salariais. Com base exclusiva no conteúdo de Macroeconomia do Anexo I, responda objetivamente aos itens abaixo (até 30 linhas):',
    subQuestions: [
      {
        code: 'a',
        prompt:
          'Diferencie a prescrição de política monetária sob metas para a inflação para um choque de oferta pontual com expectativas ancoradas versus o cenário descrito de desancoragem, fundamentando na Curva de Phillips Novo-Keynesiana e no Princípio de Taylor.',
        points: 7,
        keywords: [
          'Efeitos de 1ª ordem (primários) vs. 2ª ordem (secundários / propagação)',
          'Deslocamento da Curva de Phillips via expectativas desancoradas',
          'Princípio de Taylor: resposta nominal mais que proporcional à inflação (1+α > 1) elevando o juro real acima do neutro (r*)',
        ],
      },
      {
        code: 'b',
        prompt:
          'Explique dois canais distintos pelos quais a elevação da taxa básica de juros atua para conter a propagação desse choque sobre a inflação corrente e esperada.',
        points: 7,
        keywords: [
          'Canal das expectativas (reancoragem e redução da inércia salarial/preços)',
          'Canal da taxa de juros real / demanda agregada (retração de investimento e consumo, tornando hiato y_t negativo)',
          'Canal cambial (apreciação da moeda pelo diferencial de juros e contenção de preços de bens comercializáveis)',
        ],
      },
      {
        code: 'c',
        prompt:
          'Relacione o problema da inconsistência temporal (regras versus discricionariedade) à perda de credibilidade do banco central e explique como ela afeta a razão de sacrifício da desinflação.',
        points: 6,
        keywords: [
          'Inconsistência dinâmica (Kydland-Prescott / Barro-Gordon): tentação discricionária de gerar surpresa inflacionária',
          'Viés inflacionário em equilíbrio sob expectativas racionais (inflação maior sem ganho real de produto)',
          'Aumento da razão de sacrifício: perda de credibilidade exige hiato mais negativo por mais tempo para desinflar',
        ],
      },
    ],
    modelAnswer: [
      '(a) Diante de choque de oferta pontual com expectativas ancoradas, o regime de metas recomenda acomodar o impacto primário sobre o nível de preços, reagindo apenas aos efeitos secundários. Contudo, havendo desancoragem de $E_t \\pi_{t+h}$, a Curva de Phillips ($\\pi_t = \\beta E_t\\pi_{t+1} + \\kappa y_t + u_t$) desloca-se para cima, perpetuando a inflação mesmo sem excesso de demanda inicial. Pelo Princípio de Taylor ($\\phi_\\pi > 1$ na regra $i_t = r^* + \\pi^* + \\phi_\\pi(\\pi_t - \\pi^*) + \\phi_y y_t$), o BCB deve elevar o juro nominal mais que proporcionalmente à inflação para aumentar a taxa real ex ante acima de $r^*$, abrir hiato negativo e reancorar expectativas.',
      '(b) Destacam-se o canal das expectativas e o canal da taxa de juros real sobre a demanda agregada (além do canal cambial). Pelo canal das expectativas, uma reação firme e transparente sinaliza compromisso com a meta, reduzindo a inflação esperada na formação de salários e contratos futuros. Pelo canal de juros reais, a elevação do custo de capital e do financiamento retrai investimento produtivo e consumo de bens duráveis, gerando hiato negativo ($y_t < 0$) que amortece repasses de custos ao consumidor.',
      '(c) No debate regras versus discricionariedade, a inconsistência temporal ocorre quando o formulador de política tem incentivo ex post para surpreender agentes e aquecer o produto além do potencial após salários terem sido fixados. Antecipando esse comportamento sob expectativas racionais, os agentes precificam inflação maior em equilíbrio (viés inflacionário), sem ganho permanente de emprego. Quando a credibilidade se deteriora, as expectativas tornam-se pouco sensíveis ao discurso oficial, elevando a razão de sacrifício: exige-se maior contração do produto para cada ponto percentual de desinflação.',
    ],
    checklistAntiTangenciamento: [
      'A FGV pede fundamentação exclusivamente econômico-analítica do Perfil 2 — evite citações jurídicas fora do Módulo II.',
      'Responda na sequência exata (a), (b) e (c); no item (b), desenvolva com rigor apenas DOIS canais.',
      'Nomeie literalmente "Princípio de Taylor", "Curva de Phillips", "inconsistência temporal/dinâmica", "viés inflacionário" e "razão de sacrifício".',
      'Meta segura de pontuação: almeje ≥ 15/20 para folga ampla sobre o mínimo eliminatório de 10,00 (Item 11.9).',
    ],
  },
  {
    id: 'fgv-q2',
    code: 'Q2 · Câmbio',
    subjectCategory: 'Macroeconomia',
    title: 'Economia Aberta, Paridade Descoberta de Juros, Pass-Through Cambial e Reservas',
    subjectFocus: 'Macroeconomia (Item 5) + Finanças (Item 9) · 20,00 pts · até 30 linhas',
    editalTopics: [
      'Macroeconomia 5: Balanço de pagamentos, Mundell-Fleming, Paridades coberta e descoberta de juros, câmbio real/equilíbrio e exchange rate pass-through',
      'Finanças 9: Mercados financeiros internacionais, fluxos de capitais, diferenciais de juros, prêmios de risco e volatilidade',
    ],
    cargoAttribution:
      'Gestão das reservas internacionais e da política cambial; acompanhamento do balanço de pagamentos; monitoramento do passivo externo e proposição das intervenções necessárias (Item 3.3 · Art. 3º da Lei nº 9.650/1998).',
    maxScore: 20,
    minPassScore: 10,
    maxLines: 30,
    grammarPenaltyPerError: 0.25,
    scenarioText:
      'Designado(a) para integrar equipe de acompanhamento do setor externo e gestão de reservas internacionais no BCB, analise um episódio de aperto abrupto das condições financeiras globais (elevação dos juros básicos externos e aversão ao risco internacional), acompanhado de depreciação acentuada da taxa de câmbio nominal doméstica em regime de câmbio flutuante. Responda objetivamente (até 30 linhas):',
    subQuestions: [
      {
        code: 'a',
        prompt:
          'Utilizando a condição de Paridade Descoberta da Taxa de Juros (UIP) ajustada pelo prêmio de risco-país, explique o mecanismo de ajuste instantâneo da taxa de câmbio diante do choque externo descrito.',
        points: 7,
        keywords: [
          'Equação UIP: i_t ≈ i*_t + (E_t e_{t+1} - e_t) + ρ_t (prêmio de risco)',
          'Elevação de i* e de ρ_t gera saída de portfólio / déficit na conta financeira se câmbio não ajustar',
          'Depreciação spot imediata (salto de e_t para cima) para criar expectativa futura de apreciação e restabelecer arbitragem',
        ],
      },
      {
        code: 'b',
        prompt:
          'Aponte três fatores estruturais ou conjunturais que determinam a magnitude do repasse cambial para a inflação doméstica (exchange rate pass-through) após essa depreciação.',
        points: 7,
        keywords: [
          'Grau de abertura comercial e peso de insumos importados / bens comercializáveis (tradables)',
          'Posição cíclica da economia (hiato do produto / poder de precificação das firmas)',
          'Persistência percebida do choque cambial e grau de ancoragem / credibilidade da política monetária',
        ],
      },
      {
        code: 'c',
        prompt:
          'Avalie os objetivos e limites macroeconômicos de intervenções cambiais com uso de reservas internacionais (ou instrumentos equivalentes) no monitoramento do balanço de pagamentos e do passivo externo frente a choques temporários de liquidez versus choques permanentes nos termos de troca.',
        points: 6,
        keywords: [
          'Choque temporário de liquidez / disfuncionalidade de mercado: intervenção esterilizada suaviza volatilidade sem comprometer o câmbio flutuante',
          'Choque permanente nos termos de troca / equilíbrio externo: câmbio real precisa depreciar para reequilibrar conta corrente; resistir queima reservas',
          'Reservas como colchão contra crises de liquidez externa e descasamentos do passivo externo',
        ],
      },
    ],
    modelAnswer: [
      '(a) Pela Paridade Descoberta da Taxa de Juros ajustada ao risco, o equilíbrio exige $i_t \\approx i_t^* + \\frac{E_t e_{t+1} - e_t}{e_t} + \\rho_t$, sendo $e_t$ a taxa de câmbio nominal (R$/moeda forte). Quando o juro externo ($i_t^*$) e o prêmio de risco ($\\rho_t$) sobem simultaneamente mantendo-se $i_t$ e $E_t e_{t+1}$ fixos no instante inicial, ativos locais perdem atratividade relativa e há saída líquida de fluxos de portfólio na conta financeira. Para restaurar a arbitragem de retornos esperados, a taxa à vista $e_t$ deprecia-se imediatamente (salto acima da trajetória esperada), gerando perspectiva de apreciação futura que compensa o menor diferencial de juros ajustado ao risco.',
      '(b) O coeficiente de repasse cambial para os preços (exchange rate pass-through) depende criticamente de três determinantes: (i) grau de abertura comercial e participação de bens comercializáveis e insumos importados na cesta produtiva e no IPC; (ii) posição do hiato do produto, pois em economia aquecida firmas repassam custos externos mais facilmente às margens; e (iii) credibilidade do banco central e percepção sobre a persistência do choque, já que depreciações vistas como permanentes sob expectativas mal ancoradas geram indexação e repasse acelerado.',
      '(c) Sob câmbio flutuante, intervenções com reservas internacionais justificam-se principalmente diante de choques temporários de liquidez e disfuncionalidades no mercado cambial, provendo hedge ou liquidez em moeda forte para mitigar riscos de rolagem do passivo externo e volatilidade excessiva sem fixar meta de taxa de câmbio. Por outro lado, se o choque decorrer de piora estrutural permanente nos termos de troca ou nos fundamentos fiscais externos, a depreciação real é necessária para ajustar importações, exportações e conta corrente; tentar segurar artificialmente o câmbio via queima contínua de reservas revela-se insustentável e amplia a vulnerabilidade externa.',
    ],
    checklistAntiTangenciamento: [
      'Atenção à convenção de sinal de e_t (R$/USD): deixe explícito que depreciação = aumento de e_t.',
      'No item (b), enumere claramente TRÊS determinantes objetivos do pass-through.',
      'No item (c), contraste expressamente choque temporário de liquidez vs. choque permanente de termos de troca / equilíbrio.',
    ],
  },
  {
    id: 'fgv-q3',
    code: 'Q3 · Fiscal-Monetário',
    subjectCategory: 'Macroeconomia',
    title: 'Sustentabilidade da Dívida Pública, Interação Fiscal-Monetária e Dominância Fiscal',
    subjectFocus: 'Macroeconomia (Itens 2 e 4) · 20,00 pts · até 30 linhas',
    editalTopics: [
      'Macroeconomia 2: Modelos de escolha intertemporal (gastos do governo) e oferta/demanda agregadas',
      'Macroeconomia 4: Restrição orçamentária do governo, dinâmica e sustentabilidade da dívida pública, multiplicadores fiscais, interação fiscal-monetária e dominância fiscal',
    ],
    cargoAttribution:
      'Formulação e acompanhamento das políticas econômicas; elaboração de relatórios econômico-financeiros; representação do BCB junto a órgãos governamentais e instituições internacionais (Item 3.3 · Art. 3º da Lei nº 9.650/1998).',
    maxScore: 20,
    minPassScore: 10,
    maxLines: 30,
    grammarPenaltyPerError: 0.25,
    scenarioText:
      'Em estudo técnico conjunto subsidiado por auditoria econômica do BCB sobre os riscos à estabilidade macroeconômica, analisa-se uma economia com elevada relação dívida pública bruta/PIB, déficits primários recorrentes e crescente parcela da dívida indexada à taxa básica de juros de curto prazo (Selic) ou ao câmbio. Analise tecnicamente o quadro respondendo aos subitens a seguir (até 30 linhas):',
    subQuestions: [
      {
        code: 'a',
        prompt:
          'Apresente a equação dinâmica da razão dívida pública/PIB e deduza a condição de estabilização em função da taxa real de juros ($r$), do crescimento real do PIB ($g$) e do resultado primário ($s$), explicando por que a deterioração da credibilidade fiscal eleva o juro neutro doméstico ($r^*$).',
        points: 7,
        keywords: [
          'Equação Δb_t = [(r - g)/(1+g)]·b_{t-1} - s_t (com r > g exigindo s* > 0)',
          'Efeito bola de neve quando r supera g com b_{t-1} elevado',
          'Elevação do prêmio de risco soberano / competição por poupança eleva a taxa de juro real neutra (r*)',
        ],
      },
      {
        code: 'b',
        prompt:
          'Explique o conceito de Dominância Fiscal tanto na formulação clássica de Sargent e Wallace ("Aritmética Monetária Desagradável") quanto no canal financeiro-cambial de curto prazo em que elevações da taxa básica podem falhar no controle da inflação.',
        points: 7,
        keywords: [
          'Sargent-Wallace: autoridade fiscal define trajetória exógena de déficits; autoridade monetária é forçada a gerar senhoriagem/inflação futura',
          'Dominância fiscal de curto prazo (Blanchard): alta de juros eleva despesa financeira e risco de default, depreciando o câmbio',
          'Resultado paradoxal: aperto monetário alimenta depreciação e expectativas inflacionárias em vez de conter preços',
        ],
      },
      {
        code: 'c',
        prompt:
          'Analise sob que condições macroeconômicas (hiato do produto, restrição creditícia e credibilidade fiscal) o multiplicador fiscal de curto prazo tende a ser elevado ou, inversamente, reduzido/negativo via efeito crowding-out e prêmio de risco.',
        points: 6,
        keywords: [
          'Multiplicador alto: recessão / hiato muito negativo, agentes restritos a liquidez (non-ricardianos) e juro próximo ao limite efetivo inferior',
          'Multiplicador baixo/negativo: pleno emprego, política monetária reagindo com alta de juros (crowding-out do investimento/câmbio) e expansão de risco soberano',
          'Consolidação fiscal crível reduz r*, prêmios de risco e abre espaço para política monetária menos restritiva',
        ],
      },
    ],
    modelAnswer: [
      '(a) A restrição orçamentária intertemporal em proporção do PIB gera a dinâmica $\\Delta b_t = \\frac{r - g}{1 + g} b_{t-1} - s_t$ (desprezando ajustes patrimoniais), onde $b$ é a dívida/PIB, $r$ o juro real incidente, $g$ o crescimento real e $s_t$ o superávit primário/PIB. Para estabilizar a dívida ($\\Delta b_t = 0$), exige-se $s^* = \\frac{r - g}{1 + g} b_{t-1}$. Quando $r > g$, déficits primários desencadeiam trajetória explosiva ("bola de neve"). Ademais, o aumento do risco fiscal amplia a demanda por prêmio de risco soberano e absorve poupança privada, deslocando para cima o juro real neutro ($r^*$) da economia.',
      '(b) Há Dominância Fiscal quando a trajetória orçamentária subordina a política monetária. Na "Aritmética Monetária Desagradável" de Sargent e Wallace, se a autoridade fiscal fixa déficits insustentáveis e o mercado atinge limite de absorção de títulos, o banco central acaba forçado a monetizar a dívida via senhoriagem, gerando inflação maior. No canal financeiro-cambial de curto prazo em países com dívida pós-fixada alta, elevar a Selic agrava rapidamente o déficit nominal e a percepção de risco soberano, provocando fuga de capitais, depreciação cambial e desancoragem — tornando o aperto monetário contraproducente sobre a inflação.',
      '(c) O multiplicador fiscal é maior quando há acentuada ociosidade ($y_t < 0$), elevada parcela de consumidores restritos à renda corrente e política monetária acomodatícia sem reação altista de juros. Em contraste, com a economia próxima ao pleno emprego, forte indexação e desconfiança fiscal, o estímulo público eleva expectativas de inflação e prêmios de risco, induzindo o BCB a subir juros (crowding-out do investimento e apreciação cambial transitória) e podendo tornar o multiplicador exíguo ou negativo.',
    ],
    checklistAntiTangenciamento: [
      'Escreva corretamente o sinal de s_t na dinâmica da dívida (superávit primário subtrai da variação de b_t).',
      'Diferencie explicitamente a visão intertemporal (Sargent-Wallace) do mecanismo financeiro-cambial de curto prazo.',
      'Mencione o impacto da postura fiscal sobre a taxa neutra r*, foco direto de auditoria do Perfil 2.',
    ],
  },
  {
    id: 'fgv-q4',
    code: 'Q4 · Micro & Leilões',
    subjectCategory: 'Microeconomia',
    title: 'Oligopólio, Teoria dos Jogos, Leilões no BCB/Tesouro e Bem-Estar',
    subjectFocus: 'Microeconomia (Itens 2, 3, 4 e 5) · 20,00 pts · até 30 linhas',
    editalTopics: [
      'Microeconomia 2: Competição imperfeita — oligopólio (Cournot e Bertrand)',
      'Microeconomia 3: Teoria dos jogos e leilões; Equilíbrio de Nash',
      'Microeconomia 4 e 5: Informação assimétrica, eficiência de Pareto e Teoremas do Bem-Estar',
    ],
    cargoAttribution:
      'Operacionalização de instrumentos de política monetária e cambial (leilões competitivos); análise de estrutura concorrencial de instituições financeiras; elaboração de estudos e propostas normativas de interesse do BCB (Item 3.3).',
    maxScore: 20,
    minPassScore: 10,
    maxLines: 30,
    grammarPenaltyPerError: 0.25,
    scenarioText:
      'No desenho operacional de leilões competitivos (de títulos públicos ou de linhas cambiais/liquidez pelo Banco Central) e na análise econômica da concorrência entre poucos grandes bancos ofertantes de determinado serviço de liquidez, a Microeconomia aplicada orienta o desenho de mecanismos eficientes. Responda aos três subitens técnicos abaixo (até 30 linhas):',
    subQuestions: [
      {
        code: 'a',
        prompt:
          'Compare os equilíbrios de Nash em um duopólio com produto homogêneo e custo marginal constante $c$ sob competição via quantidades (Cournot) versus via preços (Bertrand), destacando suas implicações sobre preço, peso morto (eficiência de Pareto) e por que a diferenciação de serviços ou restrição de capacidade altera o Paradoxo de Bertrand.',
        points: 7,
        keywords: [
          'Bertrand homogêneo sem restrição: P = c (preço competitivo, lucro zero, sem peso morto)',
          'Cournot: Q < Q_comp e P > c (poder de mercado e peso morto alocativo, violando 1º Teorema do Bem-Estar)',
          'Quebra do Paradoxo de Bertrand: produtos/serviços diferenciados ou restrições de capacidade restauram markups positivos (P > c)',
        ],
      },
      {
        code: 'b',
        prompt:
          'Diferencie leilões competitivos de primeiro preço (discriminatório / pay-as-bid) de leilões de segundo preço (uniforme) sob a ótica de estratégias ótimas (sombreamento de lances vs. revelação verdadeira), explicando quando vigora o Teorema da Equivalência de Receitas e o papel da "maldição do vencedor" (winner’s curse) em leilões de valor comum.',
        points: 7,
        keywords: [
          '1º preço (discriminatório): incentivo a sombrear lance abaixo da valoração (bid shading)',
          '2º preço / Vickrey (valor privado): estratégia dominante revelar valoração verdadeira',
          'Equivalência de Receitas (valores privados independentes + neutralidade ao risco) vs. valor comum / maldição do vencedor (vencedor superestima valor)',
        ],
      },
      {
        code: 'c',
        prompt:
          'Explique por que assimetria de informação em mercados financeiros viola as hipóteses do Primeiro Teorema Fundamental do Bem-Estar e justifique a atuação regulatória ou de transparência baseada em eficiência econômica.',
        points: 6,
        keywords: [
          '1º Teorema do Bem-Estar exige mercados completos, informação simétrica e tomada de preços',
          'Assimetria gera seleção adversa e moral hazard, conduzindo a equilíbrio de Nash subótimo no sentido de Pareto',
          'Padronização/transparência informacional mitiga falhas sem suprimir disciplina de preços',
        ],
      },
    ],
    modelAnswer: [
      '(a) Em duopólio homogêneo com custo marginal constante $c$, a competição em quantidades (Cournot) produz equilíbrio de Nash com $P^* > c$, oferta total inferior à competitiva e peso morto (alocação não Pareto-eficiente). Já a competição em preços (Bertrand) sem restrição de capacidade leva ao "Paradoxo de Bertrand", onde duas firmas bastam para forçar $P^* = c$ e lucro econômico nulo. Contudo, no setor financeiro há diferenciação de produtos, custos de mudança e restrições de balanço/capacidade — fatores que rompem Bertrand, devolvem inclinação residual às demandas individuais e sustentam margens ($P > c$).',
      '(b) Em leilões de objetos idênticos ou divisíveis, o modelo de preço uniforme (analogia ao 2º preço de Vickrey para unidade única) induz o participante, sob valores privados, a revelar sua valoração verdadeira, pois o pagamento depende do lance marginal perdedor. No formato discriminatório (1º preço / pay-as-bid), cada vencedor paga o próprio lance, induzindo sombreamento estratégico para baixo (bid shading). Com valores privados independentes e licitantes neutros ao risco, o Teorema da Equivalência de Receitas iguala o retorno esperado. Já em ativos financeiros de valor comum (preço de mercado incerto idêntico para todos), há risco da "maldição do vencedor" (winner’s curse): quem oferece mais pode ter superestimado o ativo, exigindo sombreamento cauteloso proporcional à incerteza informacional.',
      '(c) O Primeiro Teorema do Bem-Estar assegura eficiência de Pareto para equilíbrios competitivos sob informação perfeita e mercados completos. Quando há assimetria de informação, risco moral ou poder de mercado oligopolista, decisões individuais descentralizadas geram equilíbrios ineficientes (com excesso de risco ou exclusão de bons tomadores). Políticas de padronização e transparência de informações reduzem fricções informacionais, aproximando o sistema da fronteira Pareto-eficiente.',
    ],
    checklistAntiTangenciamento: [
      'A FGV cobra definições exatas: associe Cournot a quantidades (P > c) e Bertrand puro a preços (P = c).',
      'No item (b), deixe clara a distinção entre valores privados (Equivalência de Receitas) e valor comum (winner’s curse).',
      'Conecte explicitamente falhas informacionais à ruptura do 1º Teorema do Bem-Estar.',
    ],
  },
  {
    id: 'fgv-q5',
    code: 'Q5 · Crédito & Spread',
    subjectCategory: 'Finanças',
    title: 'Mercado de Crédito, Racionamento (Stiglitz-Weiss), Spread Bancário e Acelerador Financeiro',
    subjectFocus: 'Finanças (Item 8) + Microeconomia (Item 4) · 20,00 pts · até 30 linhas',
    editalTopics: [
      'Finanças 8: Intermediação financeira, mercado de crédito, determinantes do spread bancário, racionamento de crédito, canal de crédito e acelerador financeiro',
      'Microeconomia 4: Assimetria de informações, seleção adversa e risco moral',
    ],
    cargoAttribution:
      'Formulação e acompanhamento da política creditícia; monitoramento do desempenho das instituições financeiras; elaboração de estudos sobre spreads, acesso ao crédito e propostas normativas ao BCB/CMN (Item 3.3).',
    maxScore: 20,
    minPassScore: 10,
    maxLines: 30,
    grammarPenaltyPerError: 0.25,
    scenarioText:
      'Em relatório técnico sobre política creditícia e transmissão monetária no Brasil, o Auditor do Perfil 2 investiga por que elevações expressivas na taxa de juros de captação nem sempre são repassadas linearmente para equilibrar oferta e demanda de crédito bancário, bem como os determinantes persistentes de elevados spreads financeiros e sua influência sobre o investimento agregado. Responda objetivamente aos três itens (até 30 linhas):',
    subQuestions: [
      {
        code: 'a',
        prompt:
          'Com base no modelo de Stiglitz e Weiss, demonstre por que a assimetria de informação leva os bancos a racionar crédito em equilíbrio, em vez de elevar indefinidamente a taxa de juros cobrada até igualar demanda e oferta.',
        points: 7,
        keywords: [
          'Relação não monotônica entre taxa de juros de empréstimo e retorno esperado do banco',
          'Seleção adversa: juros mais altos expulsam tomadores seguros de baixo risco',
          'Risco moral (moral hazard): juros mais altos induzem tomadores a escolher projetos mais arriscados devido à responsabilidade limitada',
        ],
      },
      {
        code: 'b',
        prompt:
          'Diferencie o canal estrito de empréstimos bancários (bank lending channel) do canal amplo de balanço patrimonial / acelerador financeiro (balance sheet channel), indicando como quedas no preço de ativos amplificam choques adversos sobre consumo e investimento.',
        points: 7,
        keywords: [
          'Bank lending channel: contração de reservas/captação reduz oferta de crédito bancário às firmas dependentes de bancos',
          'Balance sheet channel (Bernanke-Gertler): alta de juros reduz fluxo de caixa e valor líquido/colateral das empresas e famílias',
          'Acelerador financeiro: menor patrimônio líquido eleva o prêmio de financiamento externo, deprimindo ainda mais investimento e preço de colaterais',
        ],
      },
      {
        code: 'c',
        prompt:
          'Enumere os principais componentes da cunha do spread bancário no Brasil e aponte três mecanismos econômicos ou informacionais capazes de reduzir estruturalmente o custo do crédito.',
        points: 6,
        keywords: [
          'Componentes do spread: inadimplência, despesas administrativas, cunha tributária/compulsórios/FGC e margem líquida',
          'Mitigação informacional: cadastro positivo, redução de assimetria e melhora na recuperação de garantias/execução de colaterais',
          'Aumento de concorrência bancária e eficiência na proteção aos direitos de credores (redução da insegurança jurídica)',
        ],
      },
    ],
    modelAnswer: [
      '(a) Pelo modelo de Stiglitz e Weiss, devido à assimetria de informação, o retorno esperado do banco não cresce monotonicamente com a taxa de juros cobrada. Acima de uma taxa ótima $r^*$, aumentos adicionais de juros degradam a qualidade média da carteira por dois mecanismos: (i) seleção adversa, pois tomadores de menor risco com retornos esperados moderados desistem do crédito, permanecendo projetos mais arriscados; e (ii) risco moral, pois com responsabilidade limitada os mutuários respondem ao juro mais caro migrando para estratégias de maior variância. Assim, é racional ao banco manter $r^*$ e racionar a quantidade ofertada.',
      '(b) O canal estrito de empréstimos bancários (bank lending channel) opera pelo lado do ativo/passivo dos bancos: uma política monetária restritiva enxuga reservas e encarece captações substitutas aos depósitos à vista, contraindo a oferta agregada de crédito para firmas sem acesso direto ao mercado de capitais. Já o canal do balanço patrimonial e o acelerador financeiro (Bernanke-Gertler) atuam via solvência e colaterais dos tomadores: juros mais altos reduzem lucros e derrubam preços de ativos dados em garantia, comprimindo o patrimônio líquido. Isso agrava problemas de agência, eleva o prêmio de financiamento externo e amplifica quedas de investimento e atividade em espiral cíclica.',
      '(c) Na contabilidade econômica de decomposição do BCB, o spread bancário reflete inadimplência (perda esperada), custos operacionais e administrativos, cunha fiscal/encargos regulatórios (tributos, recolhimentos compulsórios e contribuições garantidoras) e margem de lucro residual dos bancos. Reduções sustentáveis do custo do crédito exigem atacar a incerteza informacional e jurídica — aprimorando infraestruturas de histórico positivo de crédito (reduzindo seleção adversa), agilizando execução de garantias reais (diminuindo perdas dado default), racionalizando cunhas parafiscais e intensificando a contestabilidade concorrencial.',
    ],
    checklistAntiTangenciamento: [
      'Não confunda seleção adversa (ex ante, ocultação de tipo) com risco moral (ex post, incentivo após tomar o empréstimo).',
      'No item (b), deixe clara a diferença entre balanço dos BANCOS (lending channel) e patrimônio/colateral dos TOMADORES (balance sheet / acelerador).',
      'Mantenha o foco econômico-creditício do Perfil 2 — concentre-se na teoria da intermediação, spread e acelerador financeiro.',
    ],
  },
  {
    id: 'fgv-q6',
    code: 'Q6 · Drex & Open Finance',
    subjectCategory: 'Finanças',
    title: 'Inovação Financeira Digital: Open Finance, Stablecoins, Drex e Transmissão Monetária',
    subjectFocus: 'Finanças (Item 10) + Microeconomia (Itens 2 e 4) · 20,00 pts · até 30 linhas',
    editalTopics: [
      'Finanças 10: Fintechs, Open Finance, ativos digitais, stablecoins, tokenização, CBDCs (Drex), concorrência, intermediação e transmissão monetária',
      'Microeconomia 2 e 4: Barreiras à entrada, mercados contestáveis e informação assimétrica',
    ],
    cargoAttribution:
      'Gestão do Sistema de Pagamentos Brasileiro (SPB) e emissão de moeda; elaboração de estudos, pareceres e propostas de atos normativos sobre inovação financeira e política monetária (Item 3.3 · Art. 3º da Lei nº 9.650/1998).',
    maxScore: 20,
    minPassScore: 10,
    maxLines: 30,
    grammarPenaltyPerError: 0.25,
    scenarioText:
      'Como Auditor do Perfil 2 participando de grupo de trabalho estratégico no BCB sobre a agenda de transformação digital — abrangendo Open Finance, avanço de arranjos baseados em tokenização/Drex e disseminação de stablecoins referenciadas em moeda forte — analise os desdobramentos econômicos dessa agenda para a estrutura do sistema financeiro e para a eficácia da política monetária (até 30 linhas):',
    subQuestions: [
      {
        code: 'a',
        prompt:
          'Explique como o compartilhamento padronizado de dados financeiros (Open Finance) modifica a assimetria de informação informacional ("lock-in") dos bancos incumbentes e afeta concorrência, spreads e inclusão financeira.',
        points: 7,
        keywords: [
          'Dados transacionais privados criam poder de monopólio informacional (hold-up / lock-in) aos grandes bancos',
          'Open Finance torna o histórico creditício portável, reduzindo custos de mudança e seleção adversa para entrantes/fintechs',
          'Aumento da contestabilidade, precificação mais acurada de risco, compressão de spreads e inclusão de bons pagadores sem histórico tradicional',
        ],
      },
      {
        code: 'b',
        prompt:
          'Avalie dois riscos macroeconômico-financeiros associados à adoção acelerada de stablecoins globais e a eventual emissão de moedas digitais de bancos centrais (CBDCs) sobre a intermediação bancária e a velocidade de eventos de fuga de liquidez.',
        points: 7,
        keywords: [
          'Desintermediação bancária / migração de depósitos à vista baratos para passivos do BCB ou stablecoins (encarecimento do funding e menor crédito)',
          'Digital bank runs: transferências 24/7 sem atrito aceleram migração para ativos "sem risco de crédito" (CBDC) ou moeda estrangeira em estresse',
          'Em stablecoins privadas: risco de perda de paridade (depeg), reserva fracionária não garantida e risco cambial / dolarização digital ("substituição monetária")',
        ],
      },
      {
        code: 'c',
        prompt:
          'Discuta por que o aumento da elasticidade-juros dos depósitos digitais, a redução de fricções de pagamento e a concorrência de ativos tokenizados podem alterar a potência e a velocidade dos canais de transmissão da taxa básica de juros (Selic).',
        points: 6,
        keywords: [
          'Canal bancário/depósitos: maior sensibilidade de fluxos de captação a diferenciais frente a títulos públicos e ativos tokenizados acelera o repasse da Selic (deposit beta maior)',
          'Eventual redução da eficácia se houver dolarização digital via stablecoins estrangeiras (enfraquecendo controle monetário doméstico)',
          'Tokenização e programabilidade em ambiente CBDC de atacado (como foco do Drex) preservam reservas bancárias se desenho evitar desintermediação de varejo',
        ],
      },
    ],
    modelAnswer: [
      '(a) Bancos incumbentes detêm vantagem informacional sobre seus correntistas (relacionamento histórico exclusivo), gerando aprisionamento do cliente (lock-in) e agravando a seleção adversa para instituições entrantes que tentam ofertar crédito. O Open Finance reduz essa barreira à entrada ao permitir portabilidade padronizada de históricos transacionais mediante autorização do titular: fintechs e bancos médios avaliam risco com maior precisão, elevam a contestabilidade concorrencial, comprimem spreads de clientes de bom histórico e ampliam a inclusão financeira de segmentos antes subatendidos.',
      '(b) Primeiro, destaca-se o risco de desintermediação bancária em cenário normal e acelerado em crise: caso uma CBDC de varejo sem limites de saldo remunere ou compita diretamente com depósitos à vista, bancos perdem captação estável de baixo custo, encarecendo o crédito; em momentos de estresse, transferências digitais instantâneas permitem corridas bancárias velozes (digital runs) para o ativo soberano livre de risco. Segundo, a expansão de stablecoins lastreadas em moeda estrangeira adiciona risco de depeg caso haja reservas ilíquidas e pode induzir substituição monetária ("dolarização digital"), fragilizando o balanço de pagamentos e o controle monetário local.',
      '(c) Na transmissão monetária, ambientes financeiros altamente digitais elevam a agilidade com que aplicadores migram entre contas tradicionais, fundos de liquidez e ativos tokenizados, aumentando o repasse da taxa básica para as taxas de captação bancária (deposit beta) — tornando o canal de crédito e o canal de juros mais rápidos e sensíveis às decisões do BCB. Por outro lado, eventual migração expressiva para stablecoins estrangeiras reduziria o alcance da política monetária doméstica; justamente por isso, arquiteturas como a do Drex em camada interbancária/tokenizada buscam preservar a intermediação de dois níveis e a soberania da moeda.',
    ],
    checklistAntiTangenciamento: [
      'Finanças Item 10 exige enfoque ECONÔMICO/FINANCEIRO da transformação digital — atenha-se à concorrência, intermediação e transmissão monetária.',
      'Diferencie o impacto de uma CBDC em 2 camadas/atacado (caso Drex) dos riscos de uma CBDC de varejo irrestrita.',
      'Amarre o item (c) explicitamente ao efeito sobre os canais de transmissão da Selic e sobre a soberania monetária.',
    ],
  },
  {
    id: 'fgv-q7',
    code: 'Q7 · ETTJ & Risco',
    subjectCategory: 'Finanças',
    title: 'Estrutura a Termo (ETTJ), Duration/Convexidade e Risco de Cauda (VaR vs. ES) em Reservas',
    subjectFocus: 'Finanças (Itens 3, 5, 6 e 7) · 20,00 pts · até 30 linhas',
    editalTopics: [
      'Finanças 5: Estrutura a termo das taxas de juros — teorias, spot/forward, prêmio de prazo e expectativas de política monetária',
      'Finanças 6: Renda fixa — marcação a mercado, duration e convexidade',
      'Finanças 7: Gestão de risco — risco de mercado/liquidez, VaR, Expected Shortfall (ES) e testes de estresse',
    ],
    cargoAttribution:
      'Gestão das reservas internacionais (portfólios soberanos de renda fixa); acompanhamento de mercados e elaboração de relatórios de informações econômico-financeiras de risco (Item 3.3 · Art. 3º da Lei nº 9.650/1998).',
    maxScore: 20,
    minPassScore: 10,
    maxLines: 30,
    grammarPenaltyPerError: 0.25,
    scenarioText:
      'Na avaliação quantitativa de uma carteira soberana de títulos públicos prefixados e indexados (como parte da gestão das reservas internacionais), observa-se forte elevação de inclinação na parte intermediária e longa da Estrutura a Termo da Taxa de Juros (ETTJ), ao mesmo tempo em que a equipe de risco discute substituir limites baseados apenas em Value at Risk (VaR) paramétrico pelo Expected Shortfall (ES) combinado com testes de estresse. Analise tecnicamente os três tópicos abaixo (até 30 linhas):',
    subQuestions: [
      {
        code: 'a',
        prompt:
          'Diferencie a interpretação da inclinação positiva (ou inversão) da ETTJ sob a Hipótese Pura das Expectativas versus a Teoria da Preferência pela Liquidez, indicando por que decompor expectativas futuras da taxa básica e prêmio de prazo (term premium) é indispensável para o banco central.',
        points: 7,
        keywords: [
          'Expectativas Puras: taxa forward e longo prazo refletem apenas média geométrica das taxas curtas esperadas futuras',
          'Preferência pela Liquidez: incorpora prêmio de prazo positivo crescente com vencimento pelo maior risco de preço/duration',
          'Decisão do BCB: distinguir se abertura longa traduz expectativas de juros futuros/inflação mais altos ou aumento no prêmio de risco/liquidez',
        ],
      },
      {
        code: 'b',
        prompt:
          'Formule a relação de sensibilidade do preço de títulos prefixados sem opção embutida a choques paralelos de taxa de juros combinando Duration Modificada ($D_{mod}$) e Convexidade ($C$), e explique por que a aproximação exclusivamente linear subestima o valor de mercado do portfólio tanto em quedas quanto em altas expressivas de juros.',
        points: 7,
        keywords: [
          'Expansão de Taylor: ΔP/P ≈ -D_mod · Δy + ½ · C · (Δy)²',
          'Convexidade positiva (C > 0) de títulos bullet prefixados torna o termo quadrático ½·C·(Δy)² sempre positivo',
          'Consequência: na alta de juros o título cai MENOS que o previsto pela Duration; na queda de juros sobe MAIS que a previsão linear',
        ],
      },
      {
        code: 'c',
        prompt:
          'Apresente duas limitações matemáticas ou econômicas do VaR histórico/paramétrico (não subaditividade e cegueira de cauda) e explique como o Expected Shortfall (ES) e testes de estresse corrigem essas deficiências na gestão de riscos de mercado.',
        points: 6,
        keywords: [
          'VaR é apenas um quantil da perda: ignora severidade das perdas extremas além do nível α (risco de cauda)',
          'VaR não satisfaz subaditividade (não é medida coerente de risco — pode punir diversificação em distribuições não normais)',
          'Expected Shortfall (CVaR) mede perda média condicional além do VaR, é medida coerente/subaditiva e testes de estresse avaliam cenários extremos fora de amostra normal',
        ],
      },
    ],
    modelAnswer: [
      '(a) Sob a Hipótese Pura das Expectativas, taxas longas e forwards implícitas refletem exclusivamente a trajetória esperada das taxas de curto prazo futuras (com prêmio nulo), de modo que curva inclinada positivamente sinalizaria expectativa de aperto monetário vindouro. Pela Teoria da Preferência pela Liquidez, títulos longos carregam maior risco de marcação a mercado, exigindo prêmio de prazo (term premium) positivo e crescente com a maturidade — assim, uma curva positivamente inclinada pode conviver com expectativa de estabilidade ou mesmo queda branda da taxa básica. Para o BCB, decompor expectativa monetária e prêmio de prazo evita atribuir erroneamente à inflação esperada choques oriundos apenas de maior aversão ao risco fiscal ou de liquidez.',
      '(b) Pela aproximação de segunda ordem de Taylor para um título prefixado sem opções, $\\frac{\\Delta P}{P} \\approx -D_{mod}\\Delta y + \\frac{1}{2} C (\\Delta y)^2$, em que $D_{mod} = D_{Mac}/(1+y)$ e a convexidade $C$ é estritamente positiva. Como $(\\Delta y)^2 > 0$ tanto em elevações quanto em reduções da taxa $y$, o termo quadrático $\\frac{1}{2}C(\\Delta y)^2$ soma retorno positivo em ambas as direções: quando os juros caem, o título valoriza-se mais do que estima a tangente linear da Duration; quando os juros sobem, sua perda de mercado é amortecida, superando em ambos os cenários o valor previsto apenas linearmente.',
      '(c) O Value at Risk (VaR) apresenta duas limitações centrais: (i) informa apenas a perda máxima esperada dentro de determinado nível de confiança $\\alpha$, permanecendo cego à severidade das perdas além desse limiar ("caudas pesadas"); e (ii) viola o axioma de subaditividade fora da família elíptica/normal, não configurando medida coerente de risco — podendo indicar paradoxalmente aumento de risco ao diversificar ativos com payoffs assimétricos. O Expected Shortfall (ES), definido como a perda média condicional nos piores $(1-\\alpha)$ cenários ($E[L \\mid L > VaR_\\alpha]$), captura a magnitude da cauda, preserva a subaditividade e, somado a testes de estresse de ruptura estrutural, fortalece a proteção de reservas.',
    ],
    checklistAntiTangenciamento: [
      'Aproxime corretamente a fórmula com sinal negativo em -D_mod · Δy e sinal POSITIVO em +½ C (Δy)².',
      'Não confunda a não subaditividade do VaR com o Expected Shortfall (que é subaditivo e medida coerente de risco de Artzner et al.).',
      'Conecte a análise ao uso pelo BCB (leitura informacional da ETTJ para política monetária + proteção de reservas internacionais).',
    ],
  },
  {
    id: 'fgv-q8',
    code: 'Q8 · Painel & VI',
    subjectCategory: 'Estatística e Econometria',
    title: 'Avaliação Causal em Econometria: Endogeneidade, Efeitos Fixos vs. Aleatórios e MQ2E',
    subjectFocus: 'Estatística e Econometria (Itens 3, 4 e 5) · 20,00 pts · até 30 linhas',
    editalTopics: [
      'Estatística e Econometria 4: MQO, pressupostos, heterocedasticidade, autocorrelação, endogeneidade, GLS e Variáveis Instrumentais / MQ2E (2SLS)',
      'Estatística e Econometria 5: Dados em painel — modelos de efeitos fixos e aleatórios, testes de especificação e seleção (Hausman)',
    ],
    cargoAttribution:
      'Elaboração de estudos e pesquisas empíricas sobre política creditícia, desempenho de instituições financeiras autorizadas e avaliação econométrica de efeitos de medidas e atos normativos do BCB (Item 3.3).',
    maxScore: 20,
    minPassScore: 10,
    maxLines: 30,
    grammarPenaltyPerError: 0.25,
    scenarioText:
      'Em pesquisa empírica conduzida no BCB com um painel balanceado de $N$ instituições financeiras ao longo de $T$ trimestres, busca-se estimar o efeito causal de uma variável explicativa $X_{it}$ (condição de custo/regulação) sobre o volume de crédito concedido $Y_{it}$, conforme o modelo $Y_{it} = \\beta_0 + \\beta_1 X_{it} + \\alpha_i + u_{it}$, em que $\\alpha_i$ representa características gerenciais não observadas e invariantes no tempo de cada instituição. Responda tecnicamente aos três quesitos (até 30 linhas):',
    subQuestions: [
      {
        code: 'a',
        prompt:
          'Explique por que estimar a regressão em dados agrupados (Pooled OLS) torna $\\hat{\\beta}_1$ viesado e inconsistente quando $\\text{Cov}(\\alpha_i, X_{it}) \\neq 0$, explicitando a fórmula do viés de variável omitida e indicando qual erro-padrão ainda se faz necessário mesmo sob exogeneidade estrita por conta da correlação serial dos erros compostos.',
        points: 7,
        keywords: [
          'Erro composto v_{it} = α_i + u_{it}; se Cov(α_i, X_{it}) ≠ 0 viola exogeneidade E[v_{it}|X_{it}] = 0',
          'Fórmula do viés de variável omitida: sinal dado por produto do efeito de α_i em Y e Cov(α_i, X_{it})/Var(X_{it})',
          'Mesmo sem correlação com X, v_{it} é serialmente correlacionado dentro de cada banco i -> exige erros-padrão robustos agrupados (clustered) no nível da instituição ou GLS',
        ],
      },
      {
        code: 'b',
        prompt:
          'Compare o estimador de Efeitos Fixos (Within) com o estimador de Efeitos Aleatórios (GLS) quanto à consistência, à eficiência e à possibilidade de estimar regressores constantes no tempo, apresentando formalmente a hipótese nula ($H_0$) do Teste de Hausman e a conclusão ao rejeitá-la.',
        points: 7,
        keywords: [
          'Efeitos Fixos (Within): elimina α_i via subtração da média temporal (consistente mesmo se Cov(α_i, X_{it}) ≠ 0, mas elimina variáveis invariantes no tempo)',
          'Efeitos Aleatórios (GLS): mais eficiente se Cov(α_i, X_{it}) = 0 e estima efeitos invariantes no tempo, mas é inconsistente se houver correlação',
          'Teste de Hausman: H0: Cov(α_i, X_{it}) = 0 (ambos consistentes, RE eficiente). Rejeitar H0 implica rejeitar RE por inconsistência e adotar Efeitos Fixos (FE)',
        ],
      },
      {
        code: 'c',
        prompt:
          'Suponha agora que exista endogeneidade variante no tempo ($\\text{Cov}(X_{it}, u_{it}) \\neq 0$, por exemplo, causalidade reversa). Indique as duas condições formais para que uma Variável Instrumental $Z_{it}$ torne o estimador MQ2E (2SLS) consistente e explique o problema econométrico de "instrumentos fracos".',
        points: 6,
        keywords: [
          'Relevância do instrumento: Cov(Z_{it}, X_{it} | controles) ≠ 0 (1º estágio forte)',
          'Exogeneidade / restrição de exclusão: Cov(Z_{it}, u_{it}) = 0 (Z afeta Y apenas via X)',
          'Instrumento fraco (F de 1º estágio baixo): MQ2E torna-se viesado na direção do MQO em amostra finita e apresenta erros-padrão inflados / inferência distorcida',
        ],
      },
    ],
    modelAnswer: [
      '(a) No Pooled OLS, o termo de erro composto é $v_{it} = \\alpha_i + u_{it}$. Havendo correlação entre a heterogeneidade institucional não observada $\\alpha_i$ e o regressor $X_{it}$, viola-se a exogeneidade, gerando viés assintótico de variável omitida igual a $\\text{plim}(\\hat{\\beta}_{OLS} - \\beta_1) = \\frac{\\text{Cov}(X_{it}, \\alpha_i)}{\\text{Var}(X_{it})}$ (pois o coeficiente unitário de $\\alpha_i$ multiplica essa razão). Mesmo quando $\\text{Cov}(\\alpha_i, X_{it}) = 0$, a presença repetida de $\\alpha_i$ introduz autocorrelação positiva dentro do mesmo indivíduo ao longo dos trimestres ($\\text{Cov}(v_{it}, v_{is}) = \\sigma_\\alpha^2$), invalidando erros-padrão convencionais e exigindo erros-padrão agrupados (cluster-robust) no nível da instituição financeira ou estimação por MQG/GLS.',
      '(b) O estimador de Efeitos Fixos (Within) subtrai de cada observação sua média temporal individual ($Y_{it} - \\bar{Y}_i$), eliminando integralmente $\\alpha_i$: permanece consistente mesmo quando $\\text{Cov}(\\alpha_i, X_{it}) \\neq 0$, ao custo de apagar quaisquer variáveis invariantes no tempo e apresentar menor eficiência caso $\\alpha_i$ fosse exógeno. Já Efeitos Aleatórios (GLS) exige $\\text{Cov}(\\alpha_i, X_{it}) = 0$: sob tal hipótese é mais eficiente e preserva variáveis fixas no tempo, porém torna-se inconsistente se a hipótese falhar. O Teste de Hausman testa $H_0: \\text{Cov}(\\alpha_i, X_{it}) = 0$ comparando $\\hat{\\beta}_{FE} - \\hat{\\beta}_{RE}$; rejeitar $H_0$ indica viés em RE e impõe a escolha de Efeitos Fixos.',
      '(c) Diante de endogeneidade variante no tempo ($\\text{Cov}(X_{it}, u_{it}) \\neq 0$), uma Variável Instrumental $Z_{it}$ válida para MQ2E deve satisfazer: (i) relevância no primeiro estágio, $\\text{Cov}(Z_{it}, X_{it} \\mid \\text{controles}) \\neq 0$; e (ii) exogeneidade (restrição de exclusão), $\\text{Cov}(Z_{it}, u_{it}) = 0$. Se o instrumento for fraco (estatística $F$ de primeiro estágio baixa), o denominador aproximado torna-se instável, fazendo o estimador MQ2E convergir mal, acumular viés em amostra finita na direção do próprio MQO e distorcer severamente testes de hipótese.',
    ],
    checklistAntiTangenciamento: [
      'A FGV testa o erro clássico no Teste de Hausman: REJEITAR H_0 significa escolher EFEITOS FIXOS (FE), nunca RE!',
      'Distinga claramente endogeneidade invariante no tempo (resolvida pelo Within/FE) de endogeneidade variante no tempo (exige VI/2SLS ou controle).',
      'Escreva explicitamente as duas condições de VI: relevância (testável) e exogeneidade/exclusão (hipótese identificadora).',
    ],
  },
  {
    id: 'fgv-q9',
    code: 'Q9 · Séries & VAR',
    subjectCategory: 'Estatística e Econometria',
    title: 'Séries Temporais: Raiz Unitária, Cointegração/VECM, VAR Estrutural e Previsão de Inflação',
    subjectFocus: 'Estatística e Econometria (Item 6) · 20,00 pts · até 30 linhas',
    editalTopics: [
      'Estatística e Econometria 6: Processos estocásticos, estacionariedade, testes de raiz unitária, regressão espúria, cointegração e VECM',
      'Estatística e Econometria 6: Modelo VAR — estimação, causalidade de Granger, função de resposta ao impulso e avaliação de previsões econométricas',
    ],
    cargoAttribution:
      'Elaboração de estudos, modelagem e previsões econômico-financeiras (inflação, atividade econômica e balanço de pagamentos) para subsidiar decisões de política monetária e cambial do BCB (Item 3.3).',
    maxScore: 20,
    minPassScore: 10,
    maxLines: 30,
    grammarPenaltyPerError: 0.25,
    scenarioText:
      'A área de pesquisa econômica e modelagem macroeconômica do BCB desenvolve modelos de séries temporais para projetar a inflação ao consumidor ($IPCA$), analisar o repasse de taxa de câmbio e taxa de juros em horizonte trimestral e avaliar o desempenho preditivo frente ao consenso de mercado. Considerando os fundamentos econométricos do Anexo I, responda objetivamente (até 30 linhas):',
    subQuestions: [
      {
        code: 'a',
        prompt:
          'Explique a diferença conceitual entre um processo estacionário em covariância $I(0)$ e um processo com raiz unitária $I(1)$, indique como diagnósticos usuais revelam "regressão espúria" ao regredir níveis de variáveis $I(1)$ independentes e defina quando se deve utilizar um Modelo Vetorial de Correção de Erros (VECM) em vez de um VAR apenas em primeiras diferenças.',
        points: 7,
        keywords: [
          'I(0): média, variância e autocovariância constantes no tempo (choques dissipam); I(1): variância cresce com t (choques permanentes)',
          'Regressão espúria: R² alto e estatística t artificialmente significante, com estatística Durbin-Watson muito baixa (resíduos I(1))',
          'Cointegração: combinação linear de I(1) é I(0) (equilíbrio de longo prazo); se cointegradas, VAR em 1ªs diferenças omite o termo de correção de erro -> usar VECM',
        ],
      },
      {
        code: 'b',
        prompt:
          'Explique por que o teste de Causalidade de Granger em um VAR reduzido não comprova causalidade econômica estrutural (por exemplo, em decisões prospectivas de juros do Copom) e descreva o papel da ordenação recursiva (decomposição de Cholesky) na construção de Funções de Resposta ao Impulso (FRI).',
        points: 7,
        keywords: [
          'Causalidade de Granger mede apenas precedência temporal/poder preditivo (forward-looking policy viola causalidade estrutural)',
          'VAR em forma reduzida contém erros correlacionados contemporaneamente -> choque em uma variável não isola inovação estrutural pura',
          'Decomposição de Cholesky impõe matriz triangular inferior (ordenação causal contemporânea da variável mais exógena para a mais endógena) para identificar choques ortogonais',
        ],
      },
      {
        code: 'c',
        prompt:
          'Explique por que elevado ajuste dentro da amostra ($R^2$ alto in-sample) não garante bom desempenho preditivo fora da amostra (out-of-sample) e apresente duas métricas usuais de avaliação de erros de previsão (ex.: RMSE e MAE) e sua interpretação comparativa.',
        points: 6,
        keywords: [
          'Sobreajuste (overfitting) de ruído amostral e quebras estruturais reduzem acurácia fora da amostra (pseudo-out-of-sample / janela móvel)',
          'RMSE (Root Mean Squared Error): penaliza mais severamente erros grandes ao elevá-los ao quadrado',
          'MAE (Mean Absolute Error): mede desvio médio absoluto na mesma escala, mais robusto a outliers pontuais; comparação formal via Diebold-Mariano',
        ],
      },
    ],
    modelAnswer: [
      '(a) Um processo estacionário em covariância $I(0)$ exibe média e variância constantes no tempo e autocovariâncias dependentes apenas da defasagem, dissipando choques assintoticamente; já um processo integrado $I(1)$ (com raiz unitária no teste ADF) acumula choques permanentes e possui variância crescente com o tempo. Regredir em níveis séries $I(1)$ não relacionadas gera regressão espúria: obtêm-se $R^2$ elevado e estatísticas $t$ aparentemente significativas combinados a estatística Durbin-Watson próxima de zero (resíduos não estacionários). Contudo, se existir combinação linear estacionária $I(0)$ entre as séries $I(1)$ (cointegração), apenas diferenciar em um VAR omite o mecanismo de retorno ao equilíbrio de longo prazo — devendo-se estimar um Modelo Vetorial de Correção de Erros (VECM).',
      '(b) A Causalidade de Granger testa somente precedência cronológica e ganho de previsão condicional: se o Copom eleva a Selic hoje antecipando alta futura da inflação prevista, os juros "Granger-causam" preços temporalmente mesmo em resposta endógena prospectiva. Ademais, o VAR reduzido apresenta resíduos correlacionados contemporaneamente, impedindo atribuir um choque isolado a uma única política. A decomposição de Cholesky ortogonaliza os erros impondo uma ordenação recursiva triangular inferior (variáveis ordenadas da mais exógena contemporaneamente à que responde no mesmo trimestre), permitindo identificar Funções de Resposta ao Impulso.',
      '(c) Incluir defasagens ou parâmetros excessivos inflaciona o $R^2$ dentro da amostra por sobreajuste (overfitting) de ruído específico do histórico, degradando a generalização diante de choques futuros ou quebras estruturais; por isso, avalia-se em previsão fora da amostra (out-of-sample / janelas móveis). Entre as métricas padrão, o MAE calcula a média dos erros absolutos (menor sensibilidade a desvios extremos isolados), enquanto o RMSE extrai a raiz da média quadrática dos erros, penalizando de forma quadrática erros grandes — críticos à credibilidade de metas de inflação.',
    ],
    checklistAntiTangenciamento: [
      'Aba Econometria Item 6 do Edital nº 1/2026 trouxe explicitamente "previsão econométrica e avaliação de previsões" — garanta domínio de out-of-sample, RMSE e MAE no item (c).',
      'Explique claramente por que diferenciação simples falha quando há cointegração (omissão do termo de correção de erro no VAR em diferenças).',
      'Deixe nítida a sensibilidade da decomposição de Cholesky à ordem das variáveis no vetor endógeno.',
    ],
  },
  {
    id: 'fgv-q10',
    code: 'Q10 · Solow & Ramsey',
    subjectCategory: 'Macroeconomia',
    title: 'Crescimento Econômico (Solow vs. Ramsey), Regra de Ouro e Conta Corrente Intertemporal',
    subjectFocus: 'Macroeconomia (Itens 1 e 2) · 20,00 pts · até 30 linhas',
    editalTopics: [
      'Macroeconomia 1: Contabilidade nacional, agregados e identidades das contas nacionais; produto potencial e hiato do produto',
      'Macroeconomia 2: Modelos de crescimento (Solow e Ramsey) e modelos de escolha intertemporal (consumo, investimento, governo e conta corrente)',
    ],
    cargoAttribution:
      'Elaboração de estudos e pesquisas sobre políticas econômicas, acompanhamento do balanço de pagamentos e projeção do produto potencial (Item 3.3 · Art. 3º da Lei nº 9.650/1998).',
    maxScore: 20,
    minPassScore: 10,
    maxLines: 30,
    grammarPenaltyPerError: 0.25,
    scenarioText:
      'Ao elaborar parecer econômico de médio e longo prazo sobre estimativas de produto potencial e poupança doméstica no BCB, você compara prescrições dos modelos de crescimento de Solow e de Ramsey (Cass-Koopmans) e analisa a resposta da conta corrente externa sob a abordagem intertemporal de otimização do consumo. Responda objetivamente (até 30 linhas):',
    subQuestions: [
      {
        code: 'a',
        prompt:
          'No modelo de crescimento de Solow com progresso tecnológico aumentador de trabalho à taxa $g$ e crescimento populacional $n$, apresente a equação de acumulação do capital por unidade efetiva de trabalho ($k$) e a condição da Regra de Ouro, explicando o conceito de ineficiência dinâmica.',
        points: 7,
        keywords: [
          'Equação Δk = sf(k) - (n + g + δ)k; crescimento no estado estacionário dado exclusivamente por g (por trabalhador) e n+g (agregado)',
          'Regra de Ouro (maximização do consumo em estado estacionário): produto marginal do capital líquido igual à taxa de crescimento natural f\'(k_gold) = n + g + δ',
          'Ineficiência dinâmica: poupança excessiva (k* > k_gold, PMgK < n+g+δ) — reduzir poupança aumenta consumo hoje e no futuro',
        ],
      },
      {
        code: 'b',
        prompt:
          'Explique a inovação estrutural do modelo de Ramsey (Cass-Koopmans) em relação a Solow no tocante à determinação da taxa de poupança (Regra de Keynes-Ramsey) e demonstre por que o equilíbrio competitivo descentralizado nesse modelo descarta a ineficiência dinâmica.',
        points: 7,
        keywords: [
          'Taxa de poupança endógena derivada da otimização intertemporal das famílias (desconto subjetivo ρ e elasticidade de substituição intertemporal 1/θ)',
          'Equação de Euler / Keynes-Ramsey: g_c = (1/θ)·[r(t) - ρ - θg]',
          'Condição de transversalidade + r* = ρ + θg > n + g garantem f\'(k*) > n + g + δ (regra de ouro modificada), impedindo sobreacumulação de capital',
        ],
      },
      {
        code: 'c',
        prompt:
          'Sob o modelo intertemporal de economia aberta (identidade $CC = S - I$), compare os efeitos esperados sobre o saldo em transações correntes de um choque positivo transitório versus um choque positivo permanente de produtividade total dos fatores.',
        points: 6,
        keywords: [
          'Suavização do consumo (hipótese da renda permanente): choque transitório de produtividade eleva poupança S para suavizar consumo futuro -> melhora na conta corrente (superávit)',
          'Choque permanente: eleva renda permanente (consumo sobe na mesma proporção, poupança pouco muda) e aumenta rentabilidade do investimento I -> déficit em conta corrente',
          'Distinção essencial no diagnóstico de balanço de pagamentos do BCB',
        ],
      },
    ],
    modelAnswer: [
      '(a) No modelo de Solow com progresso técnico à taxa $g$ e força de trabalho crescendo a $n$, o capital por trabalhador efetivo ($k = K/(AL)$) evolui conforme $\\dot{k} = s f(k) - (n + g + \\delta)k$, atingindo estado estacionário com taxa exógena de crescimento do produto por trabalhador igual a $g$. Como o consumo estacionário vale $c^* = f(k^*) - (n+g+\\delta)k^*$, sua maximização exige a Regra de Ouro: $f\'(k_{ouro}) = n + g + \\delta$. Ocorre ineficiência dinâmica quando $s$ é excessiva ($k^* > k_{ouro}$ e $f\'(k^*) - \\delta < n + g$): reduzir permanentemente a taxa de poupança eleva o consumo presente e também o futuro.',
      '(b) O modelo de Ramsey substitui a poupança fixa exógena de Solow pela otimização intertemporal de famílias com horizonte infinito, regida pela Equação de Euler (Keynes-Ramsey): $\\frac{\\dot{c}}{c} = \\frac{1}{\\theta}[f\'(k) - \\delta - \\rho - \\theta g]$, onde $\\rho$ é a taxa subjetiva de preferência intertemporal e $1/\\theta$ a elasticidade de substituição intertemporal. Pela condição de transversalidade e pela positividade da utilidade descontada ($\\rho + \\theta g > n + g$), o estado estacionário satisfaz $f\'(k^*) - \\delta = \\rho + \\theta g > n + g$, assegurando $k^* < k_{ouro}$ e descartando a ineficiência dinâmica.',
      '(c) Pela identidade intertemporal $CC = S - I$, famílias otimizadoras suavizam consumo diante da renda permanente. Um choque positivo transitório de produtividade gera aumento modesto do consumo e forte elevação da poupança corrente ($S$), melhorando a conta corrente (superávit externo para poupar no exterior). Inversamente, um choque positivo permanente eleva o consumo no mesmo passo da renda e amplia a produtividade marginal futura do capital, estimulando o investimento doméstico ($I$) financiado por poupança externa — produzindo déficit transitório sustentável na conta corrente.',
    ],
    checklistAntiTangenciamento: [
      'Atenção à novidade do Edital nº 1/2026: "modelos de crescimento (Solow e Ramsey)" aparece literalmente no item 2 de Macroeconomia.',
      'Deixe clara a desigualdade da Regra de Ouro Modificada em Ramsey: $f\'(k^*) - \\delta = \\rho + \\theta g > n + g$.',
      'Conecte o item (c) à suavização do consumo vs. resposta do investimento em choques transitórios vs. permanentes.',
    ],
  },
  {
    id: 'fgv-q11',
    code: 'Q11 · Não-Convencional & NAIRU',
    subjectCategory: 'Macroeconomia',
    title: 'NAIRU, Rigidez Nominal vs. RBC e Política Monetária Não Convencional (QE e Forward Guidance)',
    subjectFocus: 'Macroeconomia (Itens 2, 3, 7 e 8) · 20,00 pts · até 30 linhas',
    editalTopics: [
      'Macroeconomia 3: Políticas monetárias convencionais e não convencionais',
      'Macroeconomia 7: Teoria dos ciclos econômicos reais (RBC)',
      'Macroeconomia 8: Mercado de trabalho nos modelos clássico e novo-keynesiano, taxa natural de desemprego e NAIRU',
    ],
    cargoAttribution:
      'Acompanhamento de indicadores de atividade e mercado de trabalho; formulação e comunicação de instrumentos monetários convencionais e não convencionais no âmbito do BCB (Item 3.3).',
    maxScore: 20,
    minPassScore: 10,
    maxLines: 30,
    grammarPenaltyPerError: 0.25,
    scenarioText:
      'Em estudo macroeconômico sobre a calibragem da taxa de juros e a leitura do mercado de trabalho no BCB, confrontam-se diagnósticos divergentes: parte dos modelos atribui flutuações do emprego a choques reais de produtividade (tradição RBC), enquanto modelos novo-keynesianos destacam rigidez salarial e desvios em relação à NAIRU. Em paralelo, discute-se o arsenal de políticas não convencionais caso choques severos aproximem a taxa nominal básica do limite efetivo inferior (ELB). Responda (até 30 linhas):',
    subQuestions: [
      {
        code: 'a',
        prompt:
          'Contraste a interpretação dos ciclos econômicos e das variações de emprego na Teoria dos Ciclos Econômicos Reais (RBC) frente aos modelos novo-keynesianos, definindo o conceito de NAIRU e dois fatores reais que explicam por que ela difere de zero.',
        points: 7,
        keywords: [
          'RBC: preços/salários flexíveis, neutralidade monetária e flutuações ótimas causadas por choques reais de produtividade via substituição intertemporal do trabalho',
          'Novo-keynesiano: rigidez nominal/salarial (contratos escalonados, custos de menu, salários de eficiência) gera não neutralidade monetária de curto prazo e hiato',
          'NAIRU (Non-Accelerating Inflation Rate of Unemployment): taxa de desemprego consistente com inflação estável; fricções de busca (matching), poder sindical/salários mínimos ou descasamento de qualificação',
        ],
      },
      {
        code: 'b',
        prompt:
          'Explique o funcionamento e o mecanismo de transmissão de dois instrumentos de política monetária não convencional (Quantitative Easing e Forward Guidance) quando a taxa básica nominal se aproxima do limite efetivo inferior (ELB).',
        points: 7,
        keywords: [
          'Quantitative Easing (QE / flexibilização quantitativa): compras em larga escala de ativos longos pelo BC comprimem prêmios de prazo (term premium) via canal de rebalanceamento de portfólio',
          'Forward Guidance (prescrição futura): compromisso de manter juros baixos além da recuperação reduz expectativas da ETTJ longa (distinção Délfico vs. Odisseiano)',
          'Efeito conjunto: reduz juros longos reais e melhora condições financeiras mesmo com juro curto travado perto de zero',
        ],
      },
      {
        code: 'c',
        prompt:
          'Analise os riscos de erro de política monetária decorrentes de imprecisão em tempo real na estimação da NAIRU e do produto potencial quando ocorrem mudanças estruturais na oferta de trabalho.',
        points: 6,
        keywords: [
          'NAIRU é variável não observada sujeita a revisões e mudanças demográficas/participação/tecnológicas',
          'Subestimar a NAIRU (ou superestimar produto potencial) gera estímulo monetário excessivo e descontrole inflacionário tardio',
          'Superestimar a NAIRU gera aperto monetário desnecessário com perda evitável de produto e emprego (importância de monitorar núcleos e pressões salariais reais)',
        ],
      },
    ],
    modelAnswer: [
      '(a) Na Teoria dos Ciclos Econômicos Reais (RBC), mercados ajustam-se continuamente com preços e salários flexíveis, vigorando neutralidade da moeda; oscilações de emprego e produto refletem respostas intertemporais ótimas dos agentes a choques tecnológicos ou de oferta. Modelos novo-keynesianos rejeitam a flexibilidade instantânea, incorporando contratos escalonados e rigidez salarial/preços (inclusive via salários de eficiência), o que torna a política monetária não neutra no curto prazo. Nesse contexto, define-se a NAIRU como a taxa de desemprego estrutural que mantém a inflação constante sem pressões aceleracionistas ($u_t = u^*$), sendo estritamente positiva por fricções informacionais de matching e rigidez real nos salários.',
      '(b) Próximo ao limite efetivo inferior (ELB), cortes adicionais na taxa básica de curto prazo perdem espaço, recorrendo-se a instrumentos não convencionais que atuam sobre vértices longos da curva de juros. Pelo Quantitative Easing (QE), o banco central adquire títulos de maturidade longa ou ativos de crédito, reduzindo a oferta líquida de duration no mercado privado e comprimindo prêmios de prazo e de risco (canal de rebalanceamento de portfólio). Pelo Forward Guidance (especialmente o tipo Odisseiano de compromisso condicional), a autoridade sinaliza manter juros baixos por período prolongado, ancorando para baixo as taxas curtas esperadas e reduzindo os juros reais longos mesmo com a taxa overnight estável.',
      '(c) Como a NAIRU e o produto potencial são variáveis latentes sujeitas a choques demográficos, reformas e revisões estatísticas, sua estimação em tempo real impõe riscos assimétricos à condução monetária. Se o BCB subestimar uma elevação estrutural da NAIRU, interpretará equivocadamente um mercado de trabalho aquecido como ocioso, mantendo juros frouxos e alimentando inércia inflacionária; inversamente, subestimar ganhos de oferta ou queda da NAIRU induz aperto excessivo com custo desnecessário em atividade — exigindo cruzamento contínuo com medidas de núcleo de inflação.',
    ],
    checklistAntiTangenciamento: [
      'Aba Macroeconomia itens 3, 7 e 8 exige domínio conjunto de RBC vs. Novo-Keynesiano, NAIRU e não convencional.',
      'No item (b), explique o mecanismo específico de CADA instrumento (QE -> prêmio de prazo/portfólio; Forward Guidance -> expectativa de juros futuros).',
      'Evite divagações descritivas históricas; mantenha o foco no mecanismo teórico de decisão do banco central.',
    ],
  },
  {
    id: 'fgv-q12',
    code: 'Q12 · Mundell-Fleming',
    subjectCategory: 'Macroeconomia',
    title: 'Mundell-Fleming, Eficácia de Políticas, Condição de Marshall-Lerner, Curva J e Balassa-Samuelson',
    subjectFocus: 'Macroeconomia (Itens 1, 2 e 5) · 20,00 pts · até 30 linhas',
    editalTopics: [
      'Macroeconomia 2: Modelo IS-LM em economia aberta',
      'Macroeconomia 5: Modelo Mundell-Fleming, regimes cambiais, taxas de câmbio nominal/real/de equilíbrio, termos de troca e Paridade de Poder de Compra (PPC)',
    ],
    cargoAttribution:
      'Formulação e execução das políticas monetária e cambial; acompanhamento do balanço de pagamentos, termos de troca e taxa de câmbio de equilíbrio no BCB (Item 3.3).',
    maxScore: 20,
    minPassScore: 10,
    maxLines: 30,
    grammarPenaltyPerError: 0.25,
    scenarioText:
      'Como Auditor do Perfil 2 analisando regimes cambiais e contas externas para o Relatório de Inflação/Setor Externo, você avalia a eficácia relativa das políticas fiscal e monetária sob o modelo Mundell-Fleming, os efeitos dinâmicos de uma depreciação real sobre a balança comercial e os determinantes estruturais da taxa de câmbio real de equilíbrio. Responda aos três subitens (até 30 linhas):',
    subQuestions: [
      {
        code: 'a',
        prompt:
          'No modelo Mundell-Fleming com perfeita mobilidade de capitais ($i = i^*$) e preços rígidos, compare a eficácia sobre o produto ($Y$) de uma expansão fiscal e de uma expansão monetária em regime de câmbio flutuante versus câmbio fixo.',
        points: 7,
        keywords: [
          'Câmbio flutuante: política monetária tem eficácia máxima (juro cai -> saída capital -> depreciação cambial -> aumenta NX); fiscal tem eficácia NULA (crowding-out total via apreciação cambial)',
          'Câmbio fixo: política fiscal tem eficácia máxima (pressão altista no juro -> entra capital -> BC compra divisas e expande moeda/LM); monetária tem eficácia NULA (perde reservas até retornar i = i*)',
          'Síntese da trindade impossível (trilema de Mundell)',
        ],
      },
      {
        code: 'b',
        prompt:
          'Enuncie a Condição de Marshall-Lerner e explique por que, mesmo quando satisfeita no médio prazo, uma depreciação real da moeda tende inicialmente a piorar o saldo comercial (fenômeno da Curva J).',
        points: 7,
        keywords: [
          'Condição de Marshall-Lerner (balança inicialmente equilibrada): |ε_x| + |ε_m| > 1 (soma das elasticidades-preço de exportações e importações supera 1)',
          'Curto prazo (Curva J): volumes contratados são rígidos (elasticidades baixas no curto prazo), enquanto preço em moeda doméstica das importações sobe imediatamente (efeito preço domina efeito quantidade)',
          'Médio/longo prazo: consumidores e firmas ajustam volumes (substituindo importados e ampliando exportações), revertendo o déficit inicial em melhora comercial líquida',
        ],
      },
      {
        code: 'c',
        prompt:
          'Diferencie a Paridade de Poder de Compra (PPC) Absoluta da Relativa e explique pelo efeito Balassa-Samuelson por que economias em rápido crescimento de produtividade no setor comercializável (tradables) tendem a apresentar apreciação sistemática do câmbio real.',
        points: 6,
        keywords: [
          'PPC Absoluta (taxa nominal iguala razão de níveis de preços P/P*); PPC Relativa (variação cambial iguala diferencial de inflação π - π*)',
          'Efeito Balassa-Samuelson: alta produtividade nos tradables eleva salários desse setor mantendo preços atrelados ao exterior',
          'Arbitragem salarial no mercado de trabalho puxa salários dos non-tradables (serviços), elevando preços domésticos não comercializáveis e apreciando o câmbio real de equilíbrio',
        ],
      },
    ],
    modelAnswer: [
      '(a) Sob perfeita mobilidade de capitais ($i = i^*$) em Mundell-Fleming, em câmbio flutuante a política fiscal expansionista desloca a IS à direita, pressiona juros acima de $i^*$, atrai capitais externos e aprecia a moeda doméstica — comprimindo as exportações líquidas ($NX$) até anular integralmente o aumento inicial do produto (crowding-out cambial total). Já a expansão monetária reduz juros, gera fuga de capitais e deprecia o câmbio, elevando $NX$ com eficácia máxima sobre $Y$. Em câmbio fixo, ocorre exatamente o oposto: a expansão monetária perde reservas sem alterar $Y$ (LM retorna à origem para defender a paridade), enquanto a expansão fiscal força o BC a comprar divisas para conter a apreciação, expandindo endogenamente a oferta de moeda (LM à direita) e amplificando o produto.',
      '(b) Partindo de comércio próximo ao equilíbrio, a Condição de Marshall-Lerner estabelece que uma depreciação real melhora o saldo comercial se a soma dos módulos das elasticidades-preço de exportações e importações superar a unidade ($|\\varepsilon_x| + |\\varepsilon_m| > 1$). Contudo, no curtíssimo prazo vigora o fenômeno da Curva J: contratos e fluxos físicos de comércio demoram a reagir (elasticidades-volume temporariamente baixas), enquanto o custo em moeda nacional dos bens importados sobe de imediato (efeito-preço), deteriorando temporariamente a balança comercial antes que o ajuste de quantidades materialize a melhora de médio prazo.',
      '(c) A PPC Absoluta postula $e = P/P^*$ pela lei do preço único, ao passo que a PPC Relativa admite custos de transação fixos e relaciona a depreciação cambial ao diferencial de inflação ($\\Delta e/e \\approx \\pi - \\pi^*$). Mesmo assim, o efeito Balassa-Samuelson explica desvios reais duradouros: ganhos acelerados de produtividade no setor de bens comercializáveis permitem elevar salários sem aumentar seu preço internacional; a mobilidade interna do trabalho repassa esse reajuste salarial ao setor de bens não comercializáveis (serviços), inflando o nível geral de preços doméstico e gerando apreciação estrutural da taxa de câmbio real.',
    ],
    checklistAntiTangenciamento: [
      'A FGV adora cobrar a inversão exata de eficácia fiscal vs. monetária entre câmbio fixo e flutuante no item (a).',
      'No item (b), deixe clara a distinção temporal entre rigidez de volumes (efeito-preço imediato) e ajuste de elasticidades.',
      'No item (c), envolva explicitamente bens tradables vs. non-tradables para demonstrar o efeito Balassa-Samuelson.',
    ],
  },
  {
    id: 'fgv-q13',
    code: 'Q13 · Consumidor & Bem-Estar',
    subjectCategory: 'Microeconomia',
    title: 'Dualidade do Consumidor (Slutsky), 2º Teorema do Bem-Estar e Agregação Social (Bentham, Rawls e Arrow)',
    subjectFocus: 'Microeconomia (Itens 1, 5 e 6) · 20,00 pts · até 30 linhas',
    editalTopics: [
      'Microeconomia 1: Teoria do consumidor (dualidade, efeitos substituição e renda) e teoria da firma',
      'Microeconomia 5: Equilíbrio geral, eficiência de Pareto e Segundo Teorema Fundamental do Bem-Estar',
      'Microeconomia 6: Bem-estar social (funções de bem-estar social e escolha coletiva)',
    ],
    cargoAttribution:
      'Elaboração de estudos e pesquisas econômicas sobre impactos alocativos e distributivos de políticas públicas, subsídios e regulação econômico-financeira de interesse do BCB (Item 3.3).',
    maxScore: 20,
    minPassScore: 10,
    maxLines: 30,
    grammarPenaltyPerError: 0.25,
    scenarioText:
      'Em avaliação microeconômica sobre políticas públicas de crédito subsidiado versus transferências diretas e desenho de programas distributivos, um estudo técnico no BCB aplica a teoria da dualidade do consumidor, o arcabouço de equilíbrio geral de Pareto e funções de bem-estar social. Responda aos três quesitos técnicos abaixo (até 30 linhas):',
    subQuestions: [
      {
        code: 'a',
        prompt:
          'Pela decomposição da Equação de Slutsky, diferencie um bem normal de um bem inferior (e de um bem de Giffen) diante da alta de preço, e demonstre graficamente ou algebricamente por que uma transferência direta em renda (lump-sum) proporciona ao consumidor utilidade maior ou igual do que um subsídio específico ao preço de igual custo fiscal.',
        points: 7,
        keywords: [
          'Equação de Slutsky: ∂x/∂p_x = ∂h/∂p_x (Efeito Substituição ≤ 0) - x·(∂x/∂R) (Efeito Renda)',
          'Normal (ER reforça ES), Inferior comum (ER oposto mas |ER| < |ES|), Giffen (ER oposto domina |ER| > |ES|)',
          'Transferência em renda vs. subsídio ao preço: ambos custam igual ao fisco na cesta escolhida, mas transferência em renda mantém inclinação real de preços p_x/p_y, evitando distorção alocativa e permitindo cesta com utilidade ≥ (preferência revelada)',
        ],
      },
      {
        code: 'b',
        prompt:
          'Enuncie o Segundo Teorema Fundamental da Economia do Bem-Estar (Caixa de Edgeworth / hipóteses de convexidade) e aponte duas limitações práticas que restringem sua implementação direta na política econômica.',
        points: 7,
        keywords: [
          '2º Teorema: sob preferências e tecnologias convexas, qualquer alocação Pareto-eficiente pode ser atingida como equilíbrio competitivo mediante redistribuição prévia adequada de dotações iniciais (lump-sum)',
          'Implicação normativa: separação analítica entre eficiência de mercado (preços livres) e justiça distributiva (transferências neutras)',
          'Limitações práticas: tributos/transferências lump-sum sem distorção informacional são raros (características não observáveis geram risco moral/distorção tributária); não convexidades (retornos crescentes) invalidam equilíbrio descentralizado',
        ],
      },
      {
        code: 'c',
        prompt:
          'Contraste os critérios normativos das Funções de Bem-Estar Social Utilitarista (Bentham) e Maximin (Rawls) e indique a relevância do Teorema da Impossibilidade de Arrow ao se tentar derivar uma ordenação social coletiva a partir de preferências individuais.',
        points: 6,
        keywords: [
          'Bentham/Utilitarista: W = ∑ U_i (soma linear de utilidades, indiferente à desigualdade se soma cresce); Rawlsiana/Maximin: W = min{U_1, ..., U_n} (foco exclusivo na utilidade do indivíduo menos favorecido)',
          'Teorema de Arrow: nenhuma regra de agregação social satisfaz simultaneamente domínio irrestrito, unanimidade (Pareto fraco), independência de alternativas irrelevantes (IIA) e não ditadura',
          'Relevância para políticas públicas: exigência de juízos éticos ou comparações interpessoais explícitas além da mera eficiência paretiana',
        ],
      },
    ],
    modelAnswer: [
      '(a) Pela Equação de Slutsky, $\\frac{\\partial x}{\\partial p_x} = \\frac{\\partial h}{\\partial p_x} - x \\frac{\\partial x}{\\partial R}$. O efeito-substituição hicksiano ($\\partial h/\\partial p_x$) é sempre não positivo. Em bens normais ($\\partial x/\\partial R > 0$), o efeito-renda reforça a queda de demanda; em bens inferiores comuns, o efeito-renda é positivo mas inferior em módulo ao efeito-substituição; já no bem de Giffen, o bem é tão fortemente inferior que o efeito-renda supera o efeito-substituição ($\\partial x/\\partial p_x > 0$). Quanto à política pública, um subsídio ao preço distorce a razão $p_x/p_y$, levando o agente a consumir onde $TMS = (p_x - s)/p_y < p_x/p_y$; uma transferência em moeda de igual custo orçamentário torna a cesta anterior acessível sem distorcer preços relativos, gerando nível de utilidade estritamente maior (ou igual no limite de esquina).',
      '(b) O Segundo Teorema Fundamental do Bem-Estar afirma que, sob preferências e conjuntos de produção convexos, qualquer alocação eficiente de Pareto na Caixa de Edgeworth pode ser sustentada como equilíbrio competitivo via redistribuição prévia adequada das dotações iniciais por tributos/transferências lump-sum. Teoricamente, isso permite deixar os preços livres para garantir eficiência e buscar equidade na redistribuição inicial. Na prática, contudo, dotações e habilidades são privadas (tributos reais sobre renda ou consumo distorcem trabalho e poupança, gerando trade-off eficiência-equidade), além de eventuais não convexidades tecnológicas.',
      '(c) Na agregação social, a função utilitarista de Bentham ($W = \\sum_i U_i$) maximiza a soma das utilidades individuais sendo neutra quanto à dispersão distributiva, ao passo que a função rawlsiana ($W = \\min_i U_i$) condiciona o bem-estar exclusivamente à melhoria do indivíduo em pior situação. Mais profundamente, o Teorema da Impossibilidade de Arrow prova não existir regra de votação ou agregação ordinal capaz de atender simultaneamente domínio irrestrito, Pareto fraco, independência de alternativas irrelevantes e não ditadura — revelando que escolhas sociais requerem comparações interpessoais de utilidade ou critérios éticos explícitos.',
    ],
    checklistAntiTangenciamento: [
      'Aba Microeconomia Item 6 ("Bem-estar social") tornou esse tema muito mais visível em 2026/27 do que em 2024.',
      'No item (a), prove o resultado de transferência em dinheiro vs. subsídio com base na restrição orçamentária de custo fiscal idêntico.',
      'Cite ao menos quatro dos axiomas exatos de Arrow para pontuação integral no item (c).',
    ],
  },
  {
    id: 'fgv-q14',
    code: 'Q14 · Externalidades & Redes',
    subjectCategory: 'Microeconomia',
    title: 'Bens Públicos (Samuelson), Externalidades (Pigou vs. Coase) e Poder de Mercado em Plataformas',
    subjectFocus: 'Microeconomia (Itens 2 e 4) · 20,00 pts · até 30 linhas',
    editalTopics: [
      'Microeconomia 2: Monopólio, competição imperfeita e poder de mercado',
      'Microeconomia 4: Falhas de mercado — externalidades, Teorema de Coase e bens públicos',
    ],
    cargoAttribution:
      'Disciplina do sistema financeiro, gestão de infraestruturas públicas de pagamentos (SPB/Pix), avaliação concorrencial e proposição de intervenções e atos normativos regulatórios no BCB (Item 3.3).',
    maxScore: 20,
    minPassScore: 10,
    maxLines: 30,
    grammarPenaltyPerError: 0.25,
    scenarioText:
      'Infraestruturas digitais de liquidação, padrões abertos de interoperabilidade e redes financeiras apresentam fortes externalidades de rede, riscos sistêmicos difusos e características parciais de bem público, além de eventual concentração monopolista de mercado. Em parecer microeconômico no Perfil 2 sobre o papel regulatório do BCB diante dessas falhas de mercado, responda (até 30 linhas):',
    subQuestions: [
      {
        code: 'a',
        prompt:
          'Defina um bem público puro (não rivalidade e não exclusividade), apresente a Condição de Eficiência de Samuelson para sua provisão ótima versus a de bens privados e explique o problema da "carona" (free-rider) no financiamento puramente voluntário de infraestruturas financeiras compartilhadas.',
        points: 7,
        keywords: [
          'Bem público puro: não rival (custo marginal de usuário adicional = 0) e não excludente (inviável/custoso impedir acesso)',
          'Condição de Samuelson: ∑ TMS_i = CMg / TMT (soma vertical das disposições a pagar individuais, em vez de igualação individual TMS_i = p em bens privados)',
          'Problema do free-rider: incentivo individual a sub-revelar benefício esperando contribuição de terceiros -> subprovisão no mercado privado',
        ],
      },
      {
        code: 'b',
        prompt:
          'Compare a solução pigouviana (tributação ou subsídio corretivo) com a solução descentralizada via Teorema de Coase para corrigir externalidades, indicando por que elevados custos de transação e assimetria informacional inviabilizam o arranjo de Coase em externalidades financeiras sistêmicas.',
        points: 7,
        keywords: [
          'Pigou: imposto/subsídio igual ao dano/benefício marginal externo no ponto ótimo equaliza custo marginal privado ao social',
          'Teorema de Coase: direitos de propriedade bem definidos + custos de transação nulos levam à alocação eficiente por negociação, independente da titularidade inicial',
          'Limites em finanças: milhões de agentes afetados, ação coletiva, free-riding e informação assimétrica tornam custos de transação proibitivos -> requer regulação / intervenção pública',
        ],
      },
      {
        code: 'c',
        prompt:
          'A partir da condição de maximização do monopolista (Índice de Lerner), explique como externalidades positivas de rede em plataformas financeiras podem conduzir à monopolização de mercado ("tipping") e indique dois instrumentos microeconômicos de defesa da contestabilidade.',
        points: 6,
        keywords: [
          'Índice de Lerner: L = (P - CMg)/P = 1/|ε_p| (poder de mercado inversamente proporcional à elasticidade-preço da demanda)',
          'Externalidade de rede em plataformas de dois lados: valor cresce com número de usuários, gerando retornos crescentes de escala na demanda e aprisionamento (tipping para um vencedor)',
          'Instrumentos pró-contestabilidade: interoperabilidade obrigatória entre redes, portabilidade de dados e acesso neutro (não discriminatório) à infraestrutura de liquidação',
        ],
      },
    ],
    modelAnswer: [
      '(a) Um bem público puro caracteriza-se por não rivalidade (o consumo adicional por um agente não reduz a disponibilidade aos demais, com $CMg_{uso} = 0$) e não exclusividade (não se pode impedir o acesso de não pagantes a custo razoável). Diferentemente de bens privados — em que a eficiência exige igualar a $TMS_i$ de cada consumidor ao custo marginal —, a Condição de Samuelson determina que a provisão ótima de um bem público exige somar verticalmente as disposições marginais a pagar de todos os usuários até igualar o custo marginal de transformação: $\\sum_{i=1}^n TMS_i = TMT$. Contudo, sob contribuição privada voluntária, surge o comportamento de carona (free-rider): cada participante oculta seu verdadeiro valor esperando usufruir da infraestrutura custeada pelos rivais, provocando subinvestimento crônico.',
      '(b) Para corrigir externalidades, a via pigouviana fixa imposto (ou subsídio) corretivo exatamente igual ao dano (ou benefício) marginal externo no nível socialmente ótimo, realinhando incentivos privados ao custo social. Em contraste, o Teorema de Coase demonstra que, havendo direitos de propriedade bem especificados e custos de transação nulos, a barganha direta entre partes atinge eficiência paretiana independentemente de quem detenha inicialmente o direito. Contudo, em falhas financeiras difusas (como riscos sistêmicos ou externalidades de rede entre milhares de instituições e usuários), altos custos de coordenação, problema do carona e assimetria informacional inviabilizam a negociação coaseana, exigindo regulação ou coordenação pública.',
      '(c) Um monopolista maximiza lucro igualando receita marginal a custo marginal, resultando no Índice de Lerner $L = \\frac{P - CMg}{P} = \\frac{1}{|\\varepsilon_p|}$: quanto mais inelástica a demanda residual, maior o poder de markup sobre custos. Em plataformas financeiras de dois lados, fortes externalidades de rede alimentam um ciclo auto-reforçado até a dominação única (tipping), reduzindo $|\\varepsilon_p|$ e elevando barreiras à entrada. Políticas microeconômicas pró-contestabilidade atuam impondo interoperabilidade técnica aberta, acesso não discriminatório e portabilidade de usuários/dados sem suprimir ganhos de escala da rede.',
    ],
    checklistAntiTangenciamento: [
      'Aba Microeconomia exige rigor matemático-formal em Samuelson (∑ TMS_i = TMT) e Lerner (L = 1/|ε_p|).',
      'No item (b), não se esqueça das DUAS hipóteses essenciais de Coase: direitos de propriedade claros + custos de transação desprezíveis.',
      'Amarre o item (c) ao papel do BCB de preservar concorrência e interoperabilidade no sistema de pagamentos sem cair em direito concorrencial puramente administrativo.',
    ],
  },
  {
    id: 'fgv-q15',
    code: 'Q15 · Derivativos & Arbitragem',
    subjectCategory: 'Finanças',
    title: 'Derivativos Cambiais (Swaps/NDF), Desvios da Paridade Coberta (CIP) e Limites à Arbitragem',
    subjectFocus: 'Finanças (Itens 1, 2 e 9) · 20,00 pts · até 30 linhas',
    editalTopics: [
      'Finanças 1: Instrumentos derivativos (futuros, termo, swaps, opções e derivativos de crédito)',
      'Finanças 2: Eficiência de mercados (fraca, semiforte e forte), arbitragem, limites à arbitragem e finanças comportamentais',
      'Finanças 9: Paridade coberta da taxa de juros (CIP), cupom cambial e prêmios de risco',
    ],
    cargoAttribution:
      'Gestão das reservas internacionais e da política cambial por meio de operações com derivativos/swaps; monitoramento de pressões cambiais, fluxos externos e riscos de mercado (Item 3.3).',
    maxScore: 20,
    minPassScore: 10,
    maxLines: 30,
    grammarPenaltyPerError: 0.25,
    scenarioText:
      'Durante episódio de forte demanda doméstica por proteção cambial (hedge), observa-se elevação abrupta do cupom cambial onshore e alargamento acentuado da base negativa na Paridade Coberta da Taxa de Juros (cross-currency basis), levando a área de operações internacionais e câmbio do BCB a avaliar a oferta de contratos de swap cambial (em moeda nacional referenciados à variação cambial) sem desembolso imediato de reservas internacionais à vista. Responda tecnicamente (até 30 linhas):',
    subQuestions: [
      {
        code: 'a',
        prompt:
          'Enuncie a equação da Paridade Coberta da Taxa de Juros (CIP), defina o conceito econômico de cupom cambial e explique como a oferta de swap cambial tradicional pelo BCB (pagando variação cambial + cupom e recebendo Selic/DI) supre demanda por hedge sem reduzir o estoque bruto de reservas internacionais.',
        points: 7,
        keywords: [
          'CIP sem arbitragem: (1 + i_dom) = (F/S)·(1 + i_ext) ou cupom cambial ≈ taxa em dólar no Brasil',
          'Cupom cambial elevado reflete escassez de dólar à vista ou alta demanda por hedge futuro em relação à taxa externa',
          'Swap cambial tradicional do BCB: liquidação financeira em moeda local (R$) equivalente à venda de dólar futuro, reduzindo pressão de cupom e suprindo hedge sem gastar reservas spot',
        ],
      },
      {
        code: 'b',
        prompt:
          'Explique por que, contrariando o princípio clássico de ausência de arbitragem, persistem desvios sistemáticos da Paridade Coberta (cross-currency basis) após choques financeiros globais.',
        points: 7,
        keywords: [
          'Arbitragem de CIP exige uso intensivo de balanço e captação em dólar por bancos globais dealers',
          'Restrições de alavancagem/custo de balanço e risco de financiamento em dólar impedem arbitragem sem risco de escala ilimitada',
          'Segmentação de oferta/demanda de hedge entre jurisdições gera base negativa persistente como prêmio de balanço e liquidez',
        ],
      },
      {
        code: 'c',
        prompt:
          'Diferencie as formas fraca, semiforte e forte da Hipótese de Mercados Eficientes (HME) e explique por que os chamados "limites à arbitragem" (inclusive risco de noise traders e restrições de margem) permitem desvios prolongados em finanças comportamentais.',
        points: 6,
        keywords: [
          'Fraca (preços passados não preveem retorno anormal), Semiforte (toda informação pública já precificada), Forte (inclui informação privada/privilegiada)',
          'Limites à arbitragem (Shleifer-Vishny): arbitradores operam com capital de terceiros e horizonte finito',
          'Noise trader risk (preço pode divergir ainda mais no curto prazo), chamadas de margem / liquidações forçadas e custos de venda a descoberto impedem correção instantânea',
        ],
      },
    ],
    modelAnswer: [
      '(a) A Paridade Coberta da Taxa de Juros (CIP) estabelece pela ausência de arbitragem que $(1 + i_{dom}) = \\frac{F}{S}(1 + i_{ext})$, onde $S$ é o câmbio à vista e $F$ o futuro/termo. Rearranjando, a taxa interna de retorno em moeda estrangeira com proteção cambial — o cupom cambial, definido por $(1+i_{dom})/(F/S) - 1$ — deve igualar $i_{ext}$ mais risco soberano. Quando empresas demandam hedge comprando dólares futuros ($F$ sobe e o cupom cambial dispara ou cai segundo a ponta da operação de demanda spot vs. termo — elevando o custo de captação externa/cupom onshore), o BCB pode leiloar swap cambial tradicional, assumindo ponta comprada em DI/Selic e vendida em variação cambial + cupom; liquidado exclusivamente em reais, o swap provê proteção cambial equivalente ao mercado futuro sem alienar reservas internacionais à vista.',
      '(b) Embora a arbitragem da CIP seja teoricamente livre de risco de mercado (fluxos casados no vencimento), executá-la exige expandir o balanço patrimonial de grandes bancos globais para captar em dólar e aplicar sinteticamente na outra moeda. Sob choques financeiros globais, custos de captação em moeda forte, restrições de espaço de balanço e alavancagem dos intermediários financeiros tornam a arbitragem onerosa, fazendo com que a demanda assimétrica por hedge cambial gere desvios persistentes na base da CIP (cross-currency basis).',
      '(c) A Hipótese de Mercados Eficientes classifica-se em: (i) fraca, quando o histórico de preços não gera retorno excedente ajustado ao risco; (ii) semiforte, quando toda informação pública já está incorporada aos preços; e (iii) forte, abrangendo até informações privadas. As finanças comportamentais destacam os limites à arbitragem (Shleifer-Vishny): mesmo identificando ativos mal precificados, arbitradores enfrentam risco de que investidores irracionais (noise traders) aprofundem o desvio no curto prazo, detonando chamadas de margem, resgates de cotistas e custos de carregamento antes da convergência fundamental.',
    ],
    checklistAntiTangenciamento: [
      'Aba Finanças itens 1, 2 e 9 destaca expressamente "limites à arbitragem" e "derivativos" aplicados ao BCB.',
      'No item (a), deixe cristalino que o swap cambial brasileiro liquida em REAIS e não reduz reservas brutas (diferente de venda spot ou linha com recompra).',
      'No item (c), defina TODAS as três formas da HME com precisão antes de explicar os limites à arbitragem.',
    ],
  },
  {
    id: 'fgv-q16',
    code: 'Q16 · Carteiras & CAPM/APT',
    subjectCategory: 'Finanças',
    title: 'Teoria de Carteiras (Markowitz/Tobin), CAPM vs. APT e Correlation Breakdown em Crises',
    subjectFocus: 'Finanças (Itens 3, 4 e 7) · 20,00 pts · até 30 linhas',
    editalTopics: [
      'Finanças 3: Média-variância, diversificação, fronteira eficiente, aversão ao risco, ativo livre de risco e composição de carteiras',
      'Finanças 4: CAPM e extensões, beta, APT e modelos multifatoriais de precificação de ativos',
      'Finanças 7: Volatilidade, dispersão de retornos e análise de cenários de estresse',
    ],
    cargoAttribution:
      'Gestão de risco e retorno das reservas internacionais e portfólios sob administração; elaboração de estudos e pareceres sobre precificação de ativos financeiros e custo de capital no SFN (Item 3.3).',
    maxScore: 20,
    minPassScore: 10,
    maxLines: 30,
    grammarPenaltyPerError: 0.25,
    scenarioText:
      'Na revisão anual da alocação estratégica de ativos de uma carteira institucional administrada (como referência de gestão de reservas e ativos soberanos), discute-se a passagem de um arcabouço simples média-variância/CAPM para modelos multifatoriais (APT), especialmente após períodos de estresse global nos quais ativos antes pouco correlacionados passaram a cair simultaneamente. Responda tecnicamente aos três itens (até 30 linhas):',
    subQuestions: [
      {
        code: 'a',
        prompt:
          'No modelo média-variância de Markowitz com dois ativos com risco, apresente a expressão da variância da carteira destacando o papel do coeficiente de correlação ($\\rho_{12}$) na diversificação e explique o significado econômico da Linha de Alocação de Capital (CAL) e do Teorema da Separação de Tobin após a inclusão do ativo livre de risco.',
        points: 7,
        keywords: [
          'Variância: σ_p² = w₁²σ₁² + w₂²σ₂² + 2w₁w₂ρ₁₂σ₁σ₂; para ρ₁₂ < 1 reduz risco abaixo da média ponderada dos desvios',
          'Limite da diversificação: zera risco apenas se ρ₁₂ = -1; risco sistemático permanece quando n cresce pela covariância média positiva',
          'CAL + Separação de Tobin: todos os investidores mantêm a mesma carteira tangente de risco (máximo Sharpe), ajustando aversão ao risco apenas no peso entre ativo livre de risco e carteira tangente',
        ],
      },
      {
        code: 'b',
        prompt:
          'Compare o CAPM tradicional com o Modelo de Precificação por Arbitragem (APT) quanto às hipóteses estruturais necessárias, à quantidade de fatores de risco sistemático e à interpretação de um ativo situado estritamente acima da Linha de Mercado de Títulos (SML, isto é, $\\alpha > 0$).',
        points: 7,
        keywords: [
          'CAPM: exige equilíbrio média-variância, expectativas homogêneas e retorno explicado por 1 único fator (beta de mercado β_i) via SML',
          'APT (Ross): fundamentado apenas na ausência de arbitragem e estrutura fatorial k-dimensional de retornos (não requer carteira de mercado observável nem normalidade estrita)',
          'Ativo acima da SML (α > 0): oferece retorno esperado superior ao exigido pelo seu risco sistemático -> ativo SUBVALORIZADO (tende a receber compra até preço subir e retorno esperado cair à SML)',
        ],
      },
      {
        code: 'c',
        prompt:
          'Explique o fenômeno conhecido como "quebra de correlação" (correlation breakdown) em crises financeiras severas e indique por que ele limita a proteção de portfólios dimensionados apenas por matrizes de covariância históricas médias.',
        points: 6,
        keywords: [
          'Em estresse severo / flight to safety, aversão ao risco e vendas forçadas elevam correlações entre classes de risco na cauda esquerda',
          'Matrizes de covariância de regime normal subestimam o risco conjunto em momentos de liquidação simultânea',
          'Solução quantitativa: alocação orientada por fatores macroeconômicos de risco + testes de estresse de correlação extrema',
        ],
      },
    ],
    modelAnswer: [
      '(a) Para dois ativos arriscados com pesos $w_1 + w_2 = 1$, a variância da carteira é $\\sigma_p^2 = w_1^2 \\sigma_1^2 + w_2^2 \\sigma_2^2 + 2w_1w_2 \\rho_{12}\\sigma_1\\sigma_2$. Sempre que $\\rho_{12} < 1$, o desvio-padrão do portfólio situa-se abaixo da média ponderada dos riscos individuais — sendo possível eliminar totalmente o risco apenas no caso limite $\\rho_{12} = -1$. Em carteiras grandes, a diversificação anula o risco idiossincrático, restando o risco sistemático (covariância média). Introduzido um ativo livre de risco ($R_f$), o Teorema da Separação de Tobin demonstra que a escolha de investimento divide-se em duas decisões independentes: identificar a carteira arriscada tangente de maior Índice de Sharpe (independentemente da aversão ao risco) e combinar, ao longo da Linha de Alocação de Capital (CAL), essa carteira tangente com $R_f$ conforme a tolerância individual ao risco.',
      '(b) O CAPM deriva de equilíbrio de média-variância com expectativas homogêneas e um único fator sistemático (a carteira de mercado, medido por $\\beta_i = \\text{Cov}(R_i, R_m)/\\text{Var}(R_m)$). Já o APT (Ross) dispensa carteira de mercado identificável e hipóteses estritas de utilidade, apoiando-se na ausência de arbitragem em carteiras bem diversificadas guiadas por múltiplos fatores macroeconômicos sistemáticos (juros, inflação, atividade). Um ativo situado acima da SML apresenta $\\alpha_i = E(R_i) - [R_f + \\beta_i(E(R_m)-R_f)] > 0$, estando subvalorizado: seu preço tende a valorizar com fluxos de compra até retornar à linha de equilíbrio.',
      '(c) Durante crises sistêmicas agudas, o desalavancamento coordenado de fundos, chamadas de margem e aversão global ao risco geram quebra de correlação (correlation breakdown): ativos que exibiam correlação baixa ou negativa em períodos calmos passam a mover-se conjuntamente na cauda esquerda ($\\rho \\to +1$). Dimensionar reservas ou carteiras apenas por covariâncias históricas médias superestima a diversificação em estresse, exigindo decomposição por fatores de risco e cenários extremos dedicados.',
    ],
    checklistAntiTangenciamento: [
      'A FGV testa obsessivamente o sinal do Alfa de Jensen no item (b): α > 0 significa ativo SUBVALORIZADO (acima da SML), e não sobrevalorizado!',
      'Não confunda CAL/CML (eixo x = desvio-padrão total σ) com SML (eixo x = beta sistemático β).',
      'Certifique-se de contrastar as premissas do CAPM (equilíbrio + 1 fator) com as do APT (ausência de arbitragem + k fatores).',
    ],
  },
  {
    id: 'fgv-q17',
    code: 'Q17 · Fluxos Globais & Contágio',
    subjectCategory: 'Finanças',
    title: 'Ciclo Financeiro Global, Fluxos de Capitais (IDP vs. Portfólio), Contágio e Dilema de Rey',
    subjectFocus: 'Finanças (Item 9) + Macroeconomia (Item 5) · 20,00 pts · até 30 linhas',
    editalTopics: [
      'Finanças 9: Mercados financeiros internacionais — fluxos de capitais, portfólio vs. investimento direto, condições financeiras globais, volatilidade, crises e contágio',
      'Macroeconomia 5: Balanço de pagamentos, contas externas e regimes cambiais',
    ],
    cargoAttribution:
      'Monitoramento do passivo externo e acompanhamento do balanço de pagamentos; proposição de intervenções e representação do BCB junto a órgãos governamentais e instituições internacionais (Item 3.3).',
    maxScore: 20,
    minPassScore: 10,
    maxLines: 30,
    grammarPenaltyPerError: 0.25,
    scenarioText:
      'A globalização financeira amplia o acesso ao financiamento externo, mas submete economias emergentes a oscilações sincronizadas de liquidez internacional. Para subsidiar posicionamento do BCB em fóruns internacionais e o monitoramento do balanço de pagamentos e do passivo externo, analise tecnicamente os três pontos a seguir (até 30 linhas):',
    subQuestions: [
      {
        code: 'a',
        prompt:
          'Compare o perfil de volatilidade, prazo de maturação e risco de reversão súbita (sudden stop) entre passivos externos financiados por Investimento Direto no País (IDP) versus investimentos em carteira/portfólio e dívida externa de curto prazo.',
        points: 7,
        keywords: [
          'IDP (IDE): horizonte de longo prazo, ativos físicos/participação societária de controle, compartilhamento contracíclico de risco e menor reversibilidade imediata',
          'Portfólio (ações/renda fixa) e dívida de curto prazo: alta liquidez de saída, sensibilidade a taxas globais/VIX e risco agudo de sudden stop / rolagem',
          'Descasamento de moedas e de prazos amplifica vulnerabilidade do passivo externo em crises',
        ],
      },
      {
        code: 'b',
        prompt:
          'Descreva três canais pelos quais uma crise financeira originada em um país ou mercado específico propaga-se para economias emergentes com fundamentos inicialmente sadios (contágio financeiro internacional).',
        points: 7,
        keywords: [
          'Canal comercial e termos de troca (queda de demanda do parceiro ou depreciações competitivas)',
          'Canal de investidores comuns / portfólio (efeito riqueza, chamadas de margem ou regras de risco/VaR obrigam fundos globais a vender ativos emergentes líquidos)',
          'Reavaliação informacional / efeito despertar (wake-up call): crise em um emergente leva investidores a reprecificar riscos em países estruturalmente percebidos como semelhantes',
        ],
      },
      {
        code: 'c',
        prompt:
          'Apresente a tese do Dilema Financeiro Global formulada por Hélène Rey em contraste ao Trilema Clássico de Mundell, discutindo em que medida a taxa de câmbio flutuante preserva independência da política monetária diante de mudanças na liquidez global lideradas pelo Federal Reserve.',
        points: 6,
        keywords: [
          'Trilema Clássico: impossível conciliar livre fluxo de capitais, câmbio fixo e autonomia monetária -> câmbio flutuante restauraria autonomia monetária',
          'Dilema Global (Rey): ciclo financeiro global (VIX / política monetária dos EUA) co-movimenta alavancagem, preços de ativos e fluxos de crédito mesmo sob câmbio flutuante',
          'Implicação para emergentes: câmbio flutuante amortece mas não isola plenamente juros longos/condições financeiras sem colchão de reservas e instrumentos macroprudenciais',
        ],
      },
    ],
    modelAnswer: [
      '(a) Na estrutura do passivo externo do Balanço de Pagamentos, o Investimento Direto no País (IDP) caracteriza-se por vínculo produtivo duradouro e participação no controle societário: possui menor liquidez de saída em estresse e promove compartilhamento pró-cíclico de riscos (remessas de lucros caem em recessões domésticas). Em contraste, fluxos de portfólio e dívida externa de curto prazo apresentam elevada liquidez e sensibilidade instantânea à aversão global ao risco; diante de choques externos, sua saída abrupta gera episódios de parada súbita (sudden stops), pressionando drasticamente a rolagem do passivo externo e o mercado cambial.',
      '(b) O contágio internacional propaga crises mesmo entre países sem desequilíbrios fiscais imediatos por três canais centrais: (i) canal comercial, via retração da demanda agregada do país em crise ou desvalorizações competitivas regionais; (ii) canal financeiro de carteira e investidores comuns, quando perdas em um mercado disparam chamadas de margem e gatilhos de VaR, forçando fundos globais a liquidar posições em emergentes líquidos para recompor caixa; e (iii) canal informacional ("wake-up call"), no qual o colapso de um mercado induz revisão súbita de risco para economias vistas como análogas.',
      '(c) Enquanto o Trilema Clássico sustenta que a adoção de câmbio flutuante restaura integralmente a autonomia monetária mesmo sob livre mobilidade de capitais, a tese do Dilema Financeiro Global de Hélène Rey demonstra que o ciclo financeiro global — guiado pela política monetária do centro (Fed) e por oscilações do apetite ao risco (VIX) — sincroniza condições de crédito, alavancagem e taxas de juros longas mundialmente independentemente do regime cambial. Embora o câmbio flutuante permaneça indispensável como amortecedor real, a autonomia doméstica plena sobre condições financeiras frequentemente requer reservas cambiais sólidas e gestão prudencial de fluxos.',
    ],
    checklistAntiTangenciamento: [
      'Finanças Item 9 inseriu "condições financeiras globais", "portfólio vs. IDE" e "contágio" no Perfil 2 — mantenha terminologia precisa de contas externas.',
      'No item (b), deixe explícito o mecanismo de investidor comum / liquidação forçada por restrição de risco (VaR/margem), clássico em FGV.',
      'No item (c), contraste claramente a tese do Trilema (câmbio flutuante isola) com o Dilema de Rey (ciclo financeiro global reduz isolamento).',
    ],
  },
  {
    id: 'fgv-q18',
    code: 'Q18 · Bayes, LGN/TCL & Inferência',
    subjectCategory: 'Estatística e Econometria',
    title: 'Teorema de Bayes, Convergência Assintótica (LGN/TCL/Slutsky) e Inferência na Validação de Sinais',
    subjectFocus: 'Estatística e Econometria (Itens 1, 2 e 3) · 20,00 pts · até 30 linhas',
    editalTopics: [
      'Estatística e Econometria 1: Probabilidade, esperança condicional e Teorema de Bayes',
      'Estatística e Econometria 2: Teoria assintótica — Lei dos Grandes Números, Teorema Central do Limite, convergência em probabilidade e em distribuição',
      'Estatística e Econometria 3: Inferência — estimação pontual e intervalar, intervalos de confiança e testes de hipóteses',
    ],
    cargoAttribution:
      'Elaboração de informações econômico-financeiras, pesquisa quantitativa de sinais de alerta antecipado no SFN e validação estatística de indicadores e relatórios empíricos no BCB (Item 3.3).',
    maxScore: 20,
    minPassScore: 10,
    maxLines: 30,
    grammarPenaltyPerError: 0.25,
    scenarioText:
      'Na construção e validação de indicadores de alerta antecipado (early warning signals) para monitoramento econômico-financeiro e pesquisa quantitativa do BCB, os analistas utilizam modelos probabilísticos bayesianos, propriedades assintóticas de estimadores amostrais e testes de hipóteses estatísticas. Responda objetivamente aos três quesitos metodológicos abaixo (até 30 linhas):',
    subQuestions: [
      {
        code: 'a',
        prompt:
          'Com base no Teorema de Bayes, explique por que um indicador econômico de estresse com sensibilidade de 90% ($P(S \\mid E) = 0,90$) e taxa de falso alarme moderada de 10% ($P(S \\mid \\bar{E}) = 0,10$) ainda gera majoritariamente alarmes falsos quando a probabilidade prévia do evento raro de crise é baixa ($P(E) = 2\\%$), e enuncie a Lei da Esperança Iterada ($E[E(Y \\mid X)] = E[Y]$) em predição condicional.',
        points: 7,
        keywords: [
          'Cálculo exato por Bayes: P(E|S) = (0,02×0,90)/(0,02×0,90 + 0,98×0,10) = 0,018 / (0,018 + 0,098) ≈ 15,5%',
          'Falácia da taxa-base (base-rate fallacy): confundir sensibilidade P(S|E) com probabilidade a posteriori P(E|S) ignorando baixa prevalência P(E)',
          'Lei da Esperança Iterada (LIE): média incondicional iguala esperança das médias condicionais; E[Y|X] é o previsor de menor erro quadrático médio',
        ],
      },
      {
        code: 'b',
        prompt:
          'Distinga formalmente convergência em probabilidade (associada à Lei dos Grandes Números e à consistência de estimadores) de convergência em distribuição (associada ao Teorema Central do Limite), explicando o papel do Teorema de Slutsky para viabilizar testes $t$ e intervalos de confiança quando a variância populacional $\\sigma^2$ é desconhecida.',
        points: 7,
        keywords: [
          'Convergência em probabilidade (plim X̄_n = μ): garante consistência do estimador (LGN fraca/forte), concentrando probabilidade no parâmetro verdadeiro',
          'Convergência em distribuição: √n(X̄_n - μ)/σ -> N(0,1) pelo TCL permite aproximar a forma da distribuição amostral para amostras grandes mesmo com dados não normais',
          'Teorema de Slutsky: como o estimador s_n converge em probabilidade para σ, substituir σ por s_n mantém convergência em distribuição para N(0,1) (validando ICs e estatísticas t assintóticas)',
        ],
      },
      {
        code: 'c',
        prompt:
          'Defina Erro Tipo I ($\\alpha$), Erro Tipo II ($\\beta$) e Poder do Teste ($1 - \\beta$), e explique por que interpretar um "p-valor = 0,03" como "há 3% de probabilidade de a hipótese nula $H_0$ ser verdadeira" configura erro metodológico grave.',
        points: 6,
        keywords: [
          'Erro Tipo I (α): rejeitar H₀ quando H₀ é verdadeira; Erro Tipo II (β): não rejeitar H₀ quando H₀ é falsa; Poder = 1 - β (capacidade de detectar efeito verdadeiro)',
          'Definição correta do p-valor: probabilidade de observar estatística ao menos tão extrema quanto a da amostra SUPONDO H₀ verdadeira (P(dado extremo | H₀), não P(H₀ | dado)!)',
          'Interpretação falsa equipara P(D|H₀) a P(H₀|D) (inversão da condicional sem probabilidade prévia bayesiana)',
        ],
      },
    ],
    modelAnswer: [
      '(a) Aplicando o Teorema de Bayes para um sinal positivo $S$ diante de evento raro $E$ com probabilidade a priori $P(E) = 0,02$, tem-se $P(E \\mid S) = \\frac{P(S \\mid E)P(E)}{P(S \\mid E)P(E) + P(S \\mid \\bar{E})P(\\bar{E})} = \\frac{0,90 \\times 0,02}{0,90 \\times 0,02 + 0,10 \\times 0,98} = \\frac{0,018}{0,116} \\approx 15,5\\%$. Logo, cerca de 84,5% dos sinais disparados são falsos positivos — confundir $P(S \\mid E)=90\\%$ com $P(E \\mid S)$ caracteriza a falácia da taxa-base. Quanto à predição, a Lei da Esperança Iterada ($E[E(Y \\mid X)] = E[Y]$) garante não viesamento da expectativa condicional, sendo $E(Y \\mid X)$ o melhor previsor de $Y$ sob perda quadrática.',
      '(b) Convergência em probabilidade ($X_n \\xrightarrow{p} \\mu$) significa que, para qualquer $\\varepsilon > 0$, $P(|X_n - \\mu| > \\varepsilon) \\to 0$ quando $n \\to \\infty$; pela Lei dos Grandes Números, ela fundamenta a consistência pontual de estimadores. Já a convergência em distribuição ($Y_n \\xrightarrow{d} Y$) indica que a função de distribuição acumulada de $Y_n$ converge à de $Y$ nos pontos de continuidade — sendo o núcleo do Teorema Central do Limite ($\\sqrt{n}(\\bar{X}_n - \\mu)/\\sigma \\xrightarrow{d} N(0,1)$). Como $\\sigma$ populacional é desconhecida na prática, usa-se o desvio amostral consistente $S_n \\xrightarrow{p} \\sigma$: pelo Teorema de Slutsky, o quociente $\\sqrt{n}(\\bar{X}_n - \\mu)/S_n$ preserva convergência assintótica para $N(0,1)$, legitimando testes de hipóteses e intervalos de confiança em grandes amostras.',
      '(c) Em testes de hipóteses, o Erro Tipo I ($\\alpha$) ocorre ao rejeitar $H_0$ verdadeira (falso alarme), o Erro Tipo II ($\\beta$) ao deixar de rejeitar $H_0$ falsa, e o Poder ($1-\\beta$) mensura a probabilidade de detectar corretamente um desvio real. Dizer que p-valor = 0,03 significa "3% de chance de $H_0$ ser verdadeira" é falacioso na estatística frequentista (inversão da condicional): na verdade, o p-valor representa $P(\\text{estatística } \\ge \\text{observada} \\mid H_0 \\text{ verdadeira})$, ou seja, uma probabilidade condicional supondo $H_0$ válida, e não $P(H_0 \\mid \\text{amostra})$.',
    ],
    checklistAntiTangenciamento: [
      'Econometria & Estatística dobrou de peso (20/60 pts no Perfil 2) — itens 1, 2 e 3 podem cair tanto na objetiva quanto em alíneas metodológicas.',
      'No item (a), apresente a conta numérica explícita (~15,5%) para demonstrar domínio técnico total.',
      'No item (c), nunca escreva que α = p-valor; α é o nível de significância fixado ex ante, e p-valor é o menor α ao qual H₀ seria rejeitada na amostra.',
    ],
  },
];

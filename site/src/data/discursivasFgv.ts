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
];

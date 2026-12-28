import { FgvDiscursiveTask } from '../types';

export const FGV_DISCURSIVE_TASKS: FgvDiscursiveTask[] = [
  {
    id: 'fgv-q1',
    code: 'Q1 FGV',
    title: 'Estudo de Caso — Política Monetária, Credibilidade e Autonomia (LC nº 179/2021)',
    subjectFocus: 'Macroeconomia + Direito Administrativo (25 linhas · 30 pts)',
    maxScore: 30,
    maxLines: 25,
    grammarPenaltyPerError: 0.25,
    scenarioText:
      'Suponha que a economia brasileira enfrente simultaneamente um choque adverso de oferta (alta temporária de custos climáticos sobre alimentos e energia) e uma desancoragem gradual das expectativas de inflação para prazos mais longos, alimentada por dúvidas sobre a trajetória fiscal e rumores de pressão política pela redução antecipada da taxa Selic. Nesse contexto institucional e macroeconômico, redija um texto técnico respondendo de forma objetiva e fundamentada aos itens a seguir (até 25 linhas):',
    subQuestions: [
      {
        code: 'a',
        prompt:
          'Diferencie a prescrição de política monetária para um choque de oferta pontual com expectativas ancoradas versus um cenário em que há efeitos secundários e desancoragem de expectativas.',
        points: 10,
        keywords: [
          'Efeito primário vs. secundário',
          'Hiato do produto / Curva de Phillips',
          'Taxa neutra / Princípio de Taylor',
          'Ancoragem e reancoragem das expectativas',
        ],
      },
      {
        code: 'b',
        prompt:
          'Explique dois canais de transmissão pelos quais a elevação da taxa básica atua para conter os efeitos secundários desse choque sobre a inflação.',
        points: 10,
        keywords: [
          'Canal de expectativas',
          'Canal de juros reais / demanda agregada (investimento e consumo)',
          'Canal de crédito e canal cambial',
        ],
      },
      {
        code: 'c',
        prompt:
          'Indique como os mecanismos institucionais da Lei Complementar nº 179/2021 mitigam o problema da inconsistência dinâmica e protegem a credibilidade da autoridade monetária.',
        points: 10,
        keywords: [
          'Autonomia técnica/operacional/administrativa/financeira',
          'Mandatos fixos (4 anos) e não coincidentes',
          'Estabilidade de preços como objetivo fundamental + exoneração restrita',
        ],
      },
    ],
    modelAnswer: [
      '(a) Sob choque adverso de oferta pontual e expectativas ancoradas, a política monetária deve tolerar os efeitos primários sobre o nível de preços, reagindo apenas aos eventuais impactos secundários (inércia e reajustes salariais). Contudo, quando ocorre desancoragem das expectativas de médio prazo — deslocando a Curva de Phillips para cima —, o banco central não pode acomodar o choque: pelo Princípio de Taylor, exige-se elevação da taxa de juros real acima do patamar neutro para reduzir o hiato do produto, conter o repasse inflacionário e reancorar as expectativas à meta.',
      '(b) Destacam-se o canal das expectativas e o canal do juro/crédito (além do câmbio). Pelo canal das expectativas, a postura firme reduz a inflação esperada pelos formadores de preços e salários, atenuando a inércia. Pelo canal de taxas de juros e crédito, o encarecimento do custo financeiro de capital e do financiamento bancário retrai o investimento produtivo e o consumo de duráveis, moderando a demanda agregada (em paralelo à valorização cambial via diferencial de juros).',
      '(c) Institucionalmente, a LC nº 179/2021 enfrenta o viés inflacionário e a inconsistência intertemporal (Kydland-Prescott / Barro-Gordon) ao definir a estabilidade de preços como objetivo fundamental do BCB e conferir-lhe autonomia técnica, operacional, administrativa e financeira. Os mandatos fixos de quatro anos e não coincidentes com o ciclo presidencial, somados às hipóteses restritas de exoneração da Diretoria Colegiada e à prestação de contas ao Senado, isolam a condução monetária de pressões de curto prazo e reduzem o custo de sacrifício da desinflação.',
    ],
    checklistAntiTangenciamento: [
      'Responda na ordem exata das alíneas (a), (b) e (c) logo na abertura de cada parágrafo — evite introdução genérica longa.',
      'No item (b), limite-se a explicar com clareza DOIS canais (FGV costuma desconsiderar o terceiro se pedir "dois").',
      'Use termos técnicos literais do espelho: "efeitos primários/secundários", "Princípio de Taylor", "inconsistência dinâmica" e "LC nº 179/2021".',
      'Fique atento ao teto estrito de 25 linhas: linhas excedentes na FGV são ignoradas.',
    ],
  },
  {
    id: 'fgv-q2',
    code: 'Q2 FGV',
    title: 'Estudo de Caso — Res. CMN nº 4.966/2021, Marcação a Mercado e Risco Bancário',
    subjectFocus: 'COSIF Pós-2025 + Finanças + Estabilidade Financeira (30 linhas · 50 pts)',
    maxScore: 50,
    maxLines: 30,
    grammarPenaltyPerError: 0.25,
    scenarioText:
      'Um banco de porte S2 detém expressiva carteira de títulos públicos prefixados de longo prazo classificada em Valor Justo por meio de Outros Resultados Abrangentes (VJORA), financiada primordialmente por captações de curto prazo pós-fixadas. Em cenário de choque altista na Estrutura a Termo da Taxa de Juros (ETTJ) e deterioração macroeconômica prospectiva do mercado de crédito, analise tecnicamente o caso (até 30 linhas):',
    subQuestions: [
      {
        code: 'a',
        prompt:
          'Explique o impacto contábil e prudencial imediato da alta paralela da ETTJ sobre os títulos prefixados classificados em VJORA em comparação a uma carteira classificada em Custo Amortizado (Res. CMN nº 4.966/2021) e relacione essa sensibilidade à Duration Modificada.',
        points: 20,
        keywords: [
          'Valor Justo cai proporcionalmente à Duration Modificada (-Dmod × Δy)',
          'VJORA sensibiliza Outros Resultados Abrangentes (Patrimônio Líquido), preservando DRE até a venda',
          'Custo Amortizado não sofre marcação a mercado contínua no PL (sujeito a perda esperada / risco econômico oculto se precisar vender)',
        ],
      },
      {
        code: 'b',
        prompt:
          'Descreva o tratamento exigido pela Resolução CMN nº 4.966/2021 para operações de crédito adimplentes que apresentem aumento significativo do risco de crédito (SICR) diante da piora prospectiva do cenário macroeconômico.',
        points: 15,
        keywords: [
          'Modelo de Perda Esperada prospectivo (forward-looking)',
          'Transferência do Estágio 1 (perda esperada 12 meses) para Estágio 2',
          'Provisão calculada pela perda esperada de toda a vida remanescente (lifetime) com impacto no Resultado',
        ],
      },
      {
        code: 'c',
        prompt:
          'Aponte por que o descasamento entre ativos prefixados longos e passivos pós-fixados de curto prazo amplia o risco de liquidez e de taxa de juros na carteira bancária (IRRBB) e cite dois indicadores de Basileia III aplicáveis.',
        points: 15,
        keywords: [
          'Risco de taxa de juros no banking book (IRRBB) e compressão da margem financeira',
          'Venda forçada em estresse realiza perdas latentes e reduz Índice de Basileia',
          'LCR (liquidez 30 dias) e NSFR (financiamento estável 1 ano)',
        ],
      },
    ],
    modelAnswer: [
      '(a) Pela regra da Duration Modificada ($\\Delta PU/PU \\approx -D_{mod}\\Delta y$), a elevação paralela da ETTJ provoca desvalorização expressiva nos títulos prefixados de prazo longo. Na classificação VJORA (Res. CMN nº 4.966/2021), essa marcação a mercado negativa é reconhecida em Outros Resultados Abrangentes no Patrimônio Líquido — comprimindo diretamente o capital contábil e prudencial sem transitar pela DRE enquanto não houver realização da venda (diferentemente do VJR, que afeta o resultado imediato). Já no Custo Amortizado, a oscilação de mercado não sensibiliza continuamente o balanço, embora exista risco econômico latente caso haja necessidade de liquidação antecipada.',
      '(b) Com a vigência da Res. CMN nº 4.966/2021, o provisionamento baseia-se em perda de crédito esperada prospectiva (forward-looking), abandonando o critério puramente cronológico de atraso. Mesmo permanecendo adimplente, uma operação que registre aumento significativo do risco de crédito (SICR) — refletido por projeções macroeconômicas adversas — deve migrar do Estágio 1 (perda esperada para 12 meses) para o Estágio 2, passando a exigir provisão para toda a vida remanescente do contrato (lifetime ECL) diretamente em despesa de resultado.',
      '(c) O descasamento de prazos e indexadores gera severo risco de taxa de juros no livro bancário (IRRBB): enquanto o passivo pós-fixado reprecifica imediatamente os juros mais altos, o ativo prefixado remunera à taxa contratada menor, comprimindo o resultado e gerando risco de liquidez caso ocorram saques nas captações de curto prazo e venda forçada de títulos com prejuízo. Sob Basileia III, monitoram-se esse risco principalmente pelo LCR (garantia de ativos líquidos de alta qualidade para estresse de 30 dias) e pelo NSFR (alinhamento de fontes estáveis de financiamento no horizonte de 1 ano).',
    ],
    checklistAntiTangenciamento: [
      'Conecte explicitamente Contabilidade (VJORA -> ORA no PL vs. Amortizado) com Finanças (Duration Modificada).',
      'Deixe explícita a distinção entre Estágio 1 (12 meses) e Estágio 2 (vida inteira / lifetime) sem default.',
      'Diferencie IRRBB / liquidez e nomeie corretamente LCR (curto prazo, 30 dias) e NSFR (estrutural, 1 ano).',
    ],
  },
  {
    id: 'fgv-q3',
    code: 'Q3 FGV',
    title: 'Questão Técnica Curta — Open Finance, Inovação Financeira e Estabilidade do SFN',
    subjectFocus: 'Atualidades Econômicas + Regulação SFN (20 linhas · 20 pts)',
    maxScore: 20,
    maxLines: 20,
    grammarPenaltyPerError: 0.25,
    scenarioText:
      'A agenda de modernização financeira liderada pelo Banco Central do Brasil — abrangendo pagamentos instantâneos (Pix), compartilhamento padronizado de dados (Open Finance) e iniciativas de tokenização (Drex) — reduz assimetrias informacionais e barreiras à entrada, mas impõe novos vetores de risco operacional, cibernético e de velocidade de corridas bancárias digitais. Responda objetivamente (até 20 linhas):',
    subQuestions: [
      {
        code: 'a',
        prompt:
          'Explique como o Open Finance altera a seleção adversa e o poder de mercado no mercado de crédito bancário.',
        points: 7,
        keywords: [
          'Portabilidade do histórico informacional mediante consentimento (LGPD)',
          'Redução do lock-in informacional dos grandes bancos incumbentes',
          'Melhora na precificação de risco e estímulo à concorrência / redução de spreads',
        ],
      },
      {
        code: 'b',
        prompt:
          'Analise por que pagamentos instantâneos digitais ampliam a velocidade potencial de eventos de corrida bancária e qual o papel do redesconto/LCR nesse contexto.',
        points: 7,
        keywords: [
          'Transferências 24/7 reduzem fricção de resgate de depósitos à vista',
          'Aumento do risco de liquidez intradiária/curtíssimo prazo',
          'Importância do colchão de ativos líquidos (HQLA/LCR) e linhas de assistência de liquidez do BCB (redesconto)',
        ],
      },
      {
        code: 'c',
        prompt:
          'Indique dois requisitos essenciais de governança previstos na regulação de segurança cibernética e proteção de dados (LGPD) aplicáveis às participantes do ecossistema.',
        points: 6,
        keywords: [
          'Consentimento específico, finalidade determinada e revogabilidade na LGPD',
          'Política de segurança cibernética, criptografia/autenticação e plano de resposta a incidentes',
        ],
      },
    ],
    modelAnswer: [
      '(a) No mercado de crédito tradicional, bancos incumbentes acumulam informação privada sobre seus correntistas, criando poder de monopólio informacional ("lock-in") e agravando a seleção adversa para concorrentes. Com o Open Finance, o cliente pode compartilhar seu histórico financeiro de forma padronizada entre instituições reguladas, reduzindo a assimetria informacional de entrantes e fintechs, aprimorando o scoring de crédito e pressionando pela redução dos spreads bancários.',
      '(b) A infraestrutura de pagamentos instantâneos 24/7 elimina fricções operacionais de horário bancário e compensação lenta, permitindo que rumores de insolvência se traduzam em saídas maciças de depósitos em horas ou minutos. Isso torna mais agudo o risco de liquidez intradiária, reforçando a exigência prudencial de ativos líquidos livres e de alta qualidade (HQLA no cálculo do LCR) e o papel tempestivo do Banco Central como emprestador de última instância (operações de redesconto com colateral elegível).',
      '(c) Em proteção de dados e cibersegurança, exigem-se: (i) tratamento estritamente vinculado ao consentimento prévio, inequívoco e com finalidade específica do titular, assegurada a revogação a qualquer momento nos termos da LGPD; e (ii) governança robusta de segurança cibernética, envolvendo controles de acesso/autenticação forte, rastreabilidade, testes de intrusão e planos estruturados de continuidade de negócios e comunicação tempestiva de incidentes ao BCB.',
    ],
    checklistAntiTangenciamento: [
      'Limite de 20 linhas exige extrema concisão: ~6 linhas por alínea.',
      'Use vocabulário microeconômico preciso na (a) ("lock-in informacional", "seleção adversa", "assimetria").',
    ],
  },
];

export interface Servico {
  slug: string;
  title: string;
  shortTitle: string;
  cardText: string;
  metaDescription: string;
  heroSubtitle: string;
  paragraphs: string[];
  included: { label: string; items: string[] };
  audience?: { label: string; items: string[] };
  relatedArticle?: { title: string; href: string; description: string };
  iconKey: 'briefcase' | 'building' | 'document' | 'chart' | 'trending';
}

export const servicos: Servico[] = [
  {
    slug: 'contabilidade-mensal',
    title: 'Contabilidade Mensal para Empresas',
    shortTitle: 'Contabilidade Mensal',
    cardText: 'Impostos, escrituração, folha e obrigações fiscais num serviço só. A equipe acompanha a operação todo mês e avisa antes de qualquer prazo vencer.',
    metaDescription: 'Contabilidade mensal em Lajeado/RS para Simples Nacional, Lucro Presumido e Lucro Real. Apuração, folha e obrigações fiscais com suporte direto da equipe.',
    heroSubtitle: 'Simples Nacional, Lucro Presumido e Lucro Real. Cada regime tem suas particularidades, e a equipe conhece as três modalidades a fundo.',
    iconKey: 'briefcase',
    paragraphs: [
      'O serviço principal da Schuck & Martins. Reúne tudo que uma empresa precisa do escritório contábil num contrato mensal: apuração de impostos, escrituração contábil e fiscal, entrega de declarações, folha de pagamento, pró-labore, emissão de guias e relatórios contábeis.',
      'Mas a diferença não está na lista de entregas. Qualquer escritório apura imposto e entrega SPED. A diferença está no acompanhamento. A equipe monitora prazos e avisa você antes do vencimento. Analisa os números todo mês e sinaliza quando algo muda na sua operação. Orienta sobre emissão de nota fiscal, enquadramento e obrigações acessórias sem você precisar perguntar.',
      'Funciona pra Simples Nacional, Lucro Presumido e Lucro Real. Cada regime tem suas particularidades e a equipe conhece as três modalidades a fundo.',
    ],
    included: {
      label: 'O que está incluído',
      items: [
        'Apuração de impostos e emissão de guias',
        'Escrituração contábil e fiscal',
        'Obrigações acessórias (SPED, EFD-Reinf, DCTF e demais)',
        'Folha de pagamento e pró-labore',
        'Relatórios contábeis mensais',
        'Orientação sobre nota fiscal e enquadramento',
        'Acompanhamento de prazos e calendário fiscal',
        'Suporte técnico com a equipe pelo WhatsApp',
      ],
    },
    relatedArticle: {
      title: 'Como trocar de contador sem complicação: o passo a passo completo',
      href: '/blog/como-trocar-de-contador/',
      description: 'Trocar de contabilidade não gera multa nem apaga seu histórico. Veja como funciona a transição e quem conduz o trabalho.',
    },
  },
  {
    slug: 'societario',
    title: 'Societário, Abertura e Movimentações',
    shortTitle: 'Societário',
    cardText: 'Da abertura do CNPJ até a baixa. Contrato social, entrada e saída de sócios, mudança de endereço, alvarás, inscrições e regularização.',
    metaDescription: 'Abertura de CNPJ, alterações societárias e regularização de empresa em Lajeado/RS. A Schuck & Martins conduz todo o processo do início ao protocolo final.',
    heroSubtitle: 'Cada etapa conduzida sem você precisar correr atrás de órgão público. A equipe protocola tudo nos órgãos competentes.',
    iconKey: 'building',
    paragraphs: [
      'Tudo que envolve a vida jurídica da empresa. Desde abrir o CNPJ e elaborar o contrato social até alterações ao longo do caminho: incluir ou retirar sócio, mudar endereço, adicionar atividade, ajustar capital social.',
      'A Schuck & Martins cuida de cada registro nos órgãos competentes. Receita Federal, Junta Comercial, prefeitura, estado. Você não precisa entender qual formulário preencher nem qual órgão procurar. A equipe conduz o processo do início ao protocolo final.',
      'Também atende quem precisa regularizar situação pendente: CNPJ com restrição, inscrição vencida, alvará em atraso. E quem está saindo do MEI pra virar empresa: a transição é feita com planejamento, sem perder benefício nem criar passivo.',
    ],
    included: {
      label: 'O que está incluído',
      items: [
        'Abertura de CNPJ e elaboração de contrato social',
        'Entrada e saída de sócios',
        'Mudança de endereço e inclusão de atividades',
        'Alteração de capital social',
        'Regularização de CNPJ, inscrição municipal e estadual',
        'Obtenção de alvarás e licenças',
        'Baixa e encerramento de empresa',
        'Transformação de MEI para empresa',
        'Ajustes junto à Receita Federal, Estado, Município e Junta Comercial',
      ],
    },
    relatedArticle: {
      title: 'Quanto custa abrir uma empresa em Lajeado/RS: taxas, prazos e o que ninguém explica',
      href: '/blog/quanto-custa-abrir-empresa-lajeado/',
      description: 'Taxas públicas, certificado digital, honorários e os custos mensais depois do CNPJ, com os prazos reais do processo.',
    },
  },
  {
    slug: 'ir-pessoa-fisica',
    title: 'Declarações de IR e Pessoa Física',
    shortTitle: 'IR Pessoa Física',
    cardText: 'IRPF, malha fina, produtor rural, ganho de capital e carnê-leão. Análise completa pra você declarar certo e pagar o mínimo dentro da lei.',
    metaDescription: 'Declaração de IRPF, malha fina, produtor rural e ganho de capital em Lajeado/RS. Análise completa de bens e deduções pra declarar certo e pagar menos.',
    heroSubtitle: 'Mais que preencher a declaração. A equipe analisa rendimentos, bens, dívidas, dependentes e despesas dedutíveis pra otimizar cada caso.',
    iconKey: 'document',
    paragraphs: [
      'Vai além de preencher a declaração de IRPF. A equipe analisa a situação completa: rendimentos, bens, dívidas, dependentes e despesas dedutíveis. O objetivo é declarar com precisão e pagar o menor imposto possível dentro da legislação.',
      'Se você caiu na malha fina, a Schuck & Martins identifica o motivo, prepara a retificação e acompanha até a regularização. Se você é produtor rural, tem livro-caixa rural, ganho de capital ou carnê-leão pra apurar, a equipe trata cada caso com a especificidade que exige.',
      'Também resolve pendências de CPF e orienta sobre como organizar a vida fiscal pra evitar problemas nos anos seguintes.',
    ],
    included: {
      label: 'O que está incluído',
      items: [
        'Declaração de IRPF completa',
        'Retificação de declarações anteriores',
        'Regularização de malha fina',
        'Apuração de carnê-leão e ganho de capital',
        'Livro-caixa de produtor rural',
        'Regularização de CPF',
        'Orientação sobre organização fiscal pessoal',
      ],
    },
    audience: {
      label: 'Pra quem serve',
      items: [
        'Empresários e sócios com rendimentos complexos',
        'Quem caiu ou pode cair na malha fina',
        'Produtores rurais com livro-caixa',
        'Investidores com ganho de capital',
        'Profissionais autônomos com carnê-leão',
      ],
    },
  },
  {
    slug: 'consultoria-tributaria',
    title: 'Planejamento e Consultoria Tributária',
    shortTitle: 'Planejamento Tributário',
    cardText: 'Revisão da carga tributária, comparativo entre regimes e recuperação de impostos pagos a mais. Pra empresas que cresceram e precisam de análise técnica.',
    metaDescription: 'Planejamento tributário em Lajeado/RS: revisão de regime, recuperação de impostos e holding patrimonial. Reduza a carga fiscal dentro da lei. Fale conosco.',
    heroSubtitle: 'Quando a operação cresce, o regime tributário certo deixa de ser óbvio. Aqui a gente faz a conta antes de você decidir.',
    iconKey: 'chart',
    paragraphs: [
      'Quando uma empresa cresce, o que era simples vira complexo. O regime tributário adequado deixa de ser óbvio. Decisões que pareciam pequenas, como abrir uma filial, mudar de atividade, contratar prestadores de serviço, passam a ter impacto fiscal relevante. Esse é o momento de chamar consultoria tributária.',
      'A Schuck & Martins faz revisão técnica da carga tributária atual: o regime escolhido continua sendo o mais eficiente? Está deixando dinheiro na mesa em algum imposto? Existem crédito ou recuperação de impostos pagos a mais nos últimos cinco anos? A equipe roda os cálculos e mostra o resultado em número.',
      'Também oferece holding patrimonial, planejamento sucessório e estruturação de grupo econômico. São operações que exigem profundidade técnica e visão de médio prazo. A Schuck & Martins já conduziu projetos em Lajeado, Capão da Canoa e em outros estados, sempre com o foco em reduzir carga fiscal sem expor o cliente a risco.',
    ],
    included: {
      label: 'O que está incluído',
      items: [
        'Revisão técnica do regime tributário',
        'Comparativo entre Simples, Lucro Presumido e Lucro Real',
        'Recuperação de impostos pagos a mais (últimos 5 anos)',
        'Holding patrimonial e planejamento sucessório',
        'Estruturação de grupo econômico',
        'Análise de operações específicas (filial, mudança de atividade, etc.)',
        'Acompanhamento na implementação',
      ],
    },
    relatedArticle: {
      title: 'Simples Nacional, Lucro Presumido ou Lucro Real: como escolher o regime certo',
      href: '/blog/simples-nacional-lucro-presumido-lucro-real/',
      description: 'Como cada regime funciona, para quem faz sentido e os 5 critérios que definem qual faz sua empresa pagar menos.',
    },
  },
  {
    slug: 'gestao-empresarial',
    title: 'Organização Financeira e Gestão Empresarial',
    shortTitle: 'Gestão Empresarial',
    cardText: 'Fluxo de caixa, análise de resultados, indicadores e diagnóstico empresarial. Pra quem fatura mas não sabe quanto sobra de lucro.',
    metaDescription: 'Gestão financeira e empresarial em Lajeado/RS: fluxo de caixa, relatórios gerenciais e diagnóstico de negócio. Números traduzidos em decisão todo mês.',
    heroSubtitle: 'Contabilidade mostra o passado. Gestão empresarial usa esse passado pra ajudar você a tomar a próxima decisão.',
    iconKey: 'trending',
    paragraphs: [
      'Tem empresa que fatura bem mas não sabe se dá lucro. Tem empresa que cresce, contrata, abre filial e descobre tarde que estava no vermelho. O serviço de organização financeira e gestão empresarial existe pra isso: transformar número em decisão.',
      'A equipe estrutura fluxo de caixa, monta relatórios gerenciais mensais, define indicadores chave por tipo de operação e faz análise comparativa periódica. O empresário passa a entender qual cliente dá resultado, qual produto sustenta a operação, qual mês é mais forte e qual período precisa de ajuste.',
      'Também oferece diagnóstico empresarial: uma análise estruturada da saúde financeira do negócio, pontos de atenção e recomendações. Útil pra quem está em momento de transição ou pensando em captação, venda ou expansão.',
    ],
    included: {
      label: 'O que está incluído',
      items: [
        'Estruturação de fluxo de caixa',
        'Relatórios gerenciais mensais',
        'Definição de KPIs por tipo de operação',
        'Análise comparativa periódica',
        'Diagnóstico empresarial estruturado',
        'Acompanhamento de implementação',
      ],
    },
    audience: {
      label: 'Pra quem serve',
      items: [
        'Empresas que faturam mas não sabem se dão lucro',
        'Negócios em transição ou crescimento acelerado',
        'Empresários planejando captação, venda ou expansão',
        'Quem precisa de visão gerencial além da contabilidade',
      ],
    },
  },
];

export const iconPaths: Record<Servico['iconKey'], string> = {
  briefcase: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 4h6a1 1 0 0 1 1 1v2H8V5a1 1 0 0 1 1-1z"/><path d="M4 13h16"/>',
  building:  '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>',
  document:  '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/>',
  chart:     '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>',
  trending:  '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
};

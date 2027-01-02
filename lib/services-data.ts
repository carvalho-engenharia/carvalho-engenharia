export type FAQItem = {
  question: string
  answer: string
}

export type ServiceSection = {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
}

export type LegislationNote = {
  label: string
  text: string
}

export type ServiceData = {
  slug: string
  icon:
    | "regularizacao"
    | "despachante"
    | "averbacao"
    | "inss"
    | "arquitetonico"
    | "estrutural"
    | "avaliador"
    | "consultoria"
    | "desmembramento"
    | "art"
    | "obra"
    | "projetos"
    | "alvara"
    | "vistoria"
  badge: string
  metaTitle: string
  metaDescription: string
  h1: string
  subtitle: string
  intro: string[]
  legislation?: LegislationNote
  steps?: string[]
  documents?: string[]
  sections: ServiceSection[]
  faqs: FAQItem[]
  relatedSlugs: string[]
  whatsappMessage: string
  // Preço inicial exibido no topo da página (opcional; só onde o valor é divulgado)
  priceFrom?: string
  // Frase de preço entre o texto de abertura e os botões (opcional)
  heroPriceLine?: string
  // Bloco de preço com botão de WhatsApp, logo abaixo da abertura (opcional)
  priceBlock?: { title: string; paragraphs: string[]; note: string; buttonLabel: string }
  // Pergunta de pagamento própria da página; sem ela, vale a paymentFaq padrão
  paymentFaq?: FAQItem
  // Mensagem do WhatsApp do cabeçalho e do rodapé desta página; sem ela, vale a mensagem padrão do site
  headerFooterWhatsappMessage?: string
  // Cidades atendidas informadas ao Google; sem ela, valem Goiânia, Aparecida e Anápolis
  areaServed?: string[]
}

// Pergunta sobre formas de pagamento, exibida no fim do FAQ de todas as páginas de serviço.
export const paymentFaq: FAQItem = {
  question: "Quais são as formas de pagamento?",
  answer:
    "São três formas, e você escolhe uma: por etapas, em 3 pagamentos (no levantamento, no protocolo e na conclusão, com a emissão dos documentos); no boleto bancário, em até 6 vezes, conforme o valor do serviço; ou no cartão de crédito. A forma escolhida fica registrada na proposta, antes da contratação.",
}

export const services: ServiceData[] = [
  {
    slug: "regularizacao-de-imoveis-goiania",
    icon: "regularizacao",
    priceFrom: "R$ 2.000",
    badge: "Regularização de Imóveis",
    metaTitle: "Regularização de Imóveis em Goiânia",
    metaDescription:
      "Imóvel sem alvará, Habite-se ou averbação em Goiânia? Engenheiro com CREA resolve da Prefeitura ao Cartório. A partir de R$ 2.000, boleto em até 6x.",
    h1: "Regularização de Imóveis em Goiânia",
    subtitle:
      "Imóvel sem alvará, Habite-se ou averbação? Fazemos a regularização por você, da Prefeitura ao Cartório, com engenheiro civil com CREA.",
    intro: [
      "Se a construção não corresponde ao que está registrado na Prefeitura ou no Cartório, o imóvel está irregular — e isso trava financiamento, venda e inventário. Cuidamos de todo o processo, do levantamento técnico à averbação final.",
      "É uma das situações mais comuns entre proprietários em Goiânia: comprar, herdar ou construir um imóvel e só depois descobrir que ele está irregular perante a Prefeitura. Na maioria dos casos, tem solução — e conduzida por um responsável técnico, sem retrabalho.",
    ],
    steps: [
      "Levantamento arquitetônico da construção existente",
      "Identificação do tipo de processo cabível (Alvará de Regularização ou Alvará de Aceite)",
      "Reunião da documentação e comprovação da época da construção",
      "Protocolo junto à Prefeitura de Goiânia e acompanhamento das exigências",
      "Emissão do alvará correspondente",
      "Averbação da construção na matrícula, junto ao Cartório de Registro de Imóveis",
    ],
    documents: [
      "Certidão de registro do imóvel atualizada (até 90 dias)",
      "Levantamento arquitetônico ou projeto aprovado",
      "ART/RRT do responsável técnico",
      "Comprovação da época da construção (IPTU antigo, imagem de satélite datada, etc.)",
      "Documentos pessoais do proprietário ou CNPJ, se pessoa jurídica",
    ],
    sections: [
      {
        heading: "O que torna um imóvel irregular",
        bullets: [
          "Construção feita sem alvará de construção",
          "Ampliação ou reforma não aprovada pela Prefeitura",
          "Obra notificada ou embargada pela Prefeitura por ampliação sem licença",
          "Imóvel sem Habite-se (certidão de conclusão de obra)",
          "Construção não averbada na matrícula do cartório",
          "Divergência entre a área construída real e a documentada",
        ],
      },
      {
        heading: "Por que regularizar antes de vender ou financiar",
        paragraphs: [
          "Bancos, incluindo a Caixa Econômica Federal, normalmente exigem documentação regularizada para aprovar financiamento. Processos de inventário e partilha também costumam travar quando o imóvel não está averbado — e um imóvel regularizado vale mais no mercado, além de eliminar o risco de multas e embargos da Prefeitura.",
        ],
      },
      {
        heading: "Dois caminhos, conforme a época da construção",
        paragraphs: [
          "Construções posteriores a 19/10/1995 seguem pelo Alvará de Regularização, instituído pela Lei Complementar nº 314/2018 (com atualizações da LC 349/2022 e LC 364/2023) — exige levantamento arquitetônico atualizado, ART do responsável técnico e comprovação da época da edificação.",
          "Construções anteriores a essa data seguem pelo Alvará de Aceite, um processo mais simples, regulamentado pela mesma lei complementar. Em ambos os casos, depois de emitido o alvará, a construção ainda precisa ser averbada na matrícula para a regularização ficar completa.",
        ],
      },
    ],
    faqs: [
      {
        question: "Posso vender um imóvel irregular?",
        answer:
          "Sim, mas o comprador assume o risco e normalmente não consegue financiamento bancário — o que reduz bastante o número de interessados e o valor de venda.",
      },
      {
        question: "Regularizar é caro?",
        answer:
          "Somos um escritório particular de engenharia: os honorários partem de R$ 2.000, mais as taxas da Prefeitura e do Cartório, e variam conforme o porte do imóvel e a complexidade da situação. Em geral, o custo é bem menor do que a valorização e as opções que ele destrava, como financiamento e venda facilitada.",
      },
      {
        question: "Preciso de um engenheiro para regularizar meu imóvel?",
        answer:
          "Sim — a lei exige ART de um profissional habilitado (engenheiro ou arquiteto) para conduzir o levantamento e assinar o processo junto à Prefeitura.",
      },
      {
        question: "Quanto tempo leva o processo?",
        answer:
          "Varia conforme a complexidade do imóvel e o volume de processos na Prefeitura, mas em geral fica entre 3 e 12 meses do levantamento técnico até a averbação final em cartório.",
      },
    ],
    relatedSlugs: ["averbacao-de-imovel-goiania", "despachante-imobiliario-goiania", "inss-de-obra-goiania", "levantamento-arquitetonico-goiania", "carta-de-ocupacao-goiania", "desmembramento-remembramento-goiania"],
    whatsappMessage: "Olá! Quero regularizar meu imóvel em Goiânia. Ele fica no bairro:",
  },
  {
    slug: "despachante-imobiliario-goiania",
    icon: "despachante",
    badge: "Despachante Imobiliário",
    metaTitle: "Despachante Imobiliário em Goiânia",
    metaDescription:
      "Despachante imobiliário e engenheiro com CREA em um só serviço: alvarás, Habite-se, averbação e certidões em Goiânia. Fale pelo WhatsApp.",
    h1: "Despachante Imobiliário em Goiânia",
    subtitle:
      "Cuidamos por você de toda a papelada do imóvel na Prefeitura e nos Cartórios de Goiânia, com engenheiro civil com CREA para a parte técnica.",
    intro: [
      "Filas, formulários e exigências que mudam de um atendente para outro consomem tempo e atrasam processos. Cuidamos de toda a tramitação em cartórios e na Prefeitura — e, como somos engenheiros habilitados no CREA, também assinamos a parte técnica quando o processo exige.",
      "O despachante imobiliário é o profissional responsável por conduzir toda a parte burocrática de processos ligados a imóveis, atuando como intermediário entre o proprietário e órgãos como a Prefeitura, o Cartório de Registro de Imóveis e a Receita Federal.",
    ],
    sections: [
      {
        heading: "O que um despachante imobiliário faz",
        bullets: [
          "Levantamento e organização da documentação necessária",
          "Protocolo de requerimentos junto à Prefeitura",
          "Acompanhamento do andamento do processo",
          "Retirada de certidões e alvarás",
          "Resolução de exigências e pendências apontadas pelo órgão",
        ],
      },
      {
        heading: "Quando vale a pena contratar",
        bullets: [
          "Falta de tempo para idas presenciais e acompanhamento constante",
          "Desconhecimento das exigências específicas de cada tipo de alvará ou certidão",
          "Urgência — um profissional que já conhece o fluxo evita gargalos comuns",
          "Processos parados há meses depois de uma tentativa sozinho",
        ],
      },
      {
        heading: "Despachante e responsável técnico, no mesmo lugar",
        paragraphs: [
          "Uma dúvida comum é a diferença entre contratar um despachante e um engenheiro civil. Na Carvalho Engenharia, unimos os dois papéis: além de cuidar de toda a tramitação documental, somos responsáveis técnicos habilitados pelo CREA para assinar ART, elaborar projetos e levantamentos técnicos quando o processo exige — evitando que você precise contratar dois profissionais separados.",
        ],
      },
      {
        heading: "Processos que agilizamos",
        bullets: [
          "Alvará de construção, regularização e aceite",
          "Habite-se e Carta de Ocupação",
          "Averbação de construção em cartório",
          "Desmembramento e remembramento",
          "Certidões diversas junto à Prefeitura e ao cartório",
        ],
      },
    ],
    faqs: [
      {
        question: "Preciso de procuração para contratar um despachante?",
        answer:
          "Sim, normalmente é necessária uma procuração simples autorizando o profissional a representá-lo nos órgãos competentes.",
      },
      {
        question: "O despachante substitui o engenheiro responsável técnico?",
        answer:
          "Não para todos os casos. Processos que exigem ART, como aprovação de projeto ou alvará de construção, precisam de um profissional habilitado no CREA — por isso vale contratar um serviço que já reúna as duas frentes.",
      },
      {
        question: "Quanto tempo um despachante economiza no processo?",
        answer:
          "Varia por tipo de processo, mas a principal economia não é só de tempo — é de retrabalho, já que erros de documentação costumam gerar exigências que atrasam meses o andamento.",
      },
    ],
    relatedSlugs: ["regularizacao-de-imoveis-goiania", "averbacao-de-imovel-goiania", "inss-de-obra-goiania", "analise-documental-compra-de-imovel-goiania"],
    whatsappMessage: "Olá! Preciso de um despachante imobiliário em Goiânia para agilizar um processo.",
  },
  {
    slug: "averbacao-de-imovel-goiania",
    icon: "averbacao",
    badge: "Averbação de Imóvel",
    metaTitle: "Averbação de Construção e de Imóvel em Goiânia",
    metaDescription:
      "Averbação de construção em Goiânia: averbamos a construção na matrícula do imóvel, do Habite-se ao Cartório, para liberar venda e financiamento.",
    h1: "Averbação de Construção e de Imóvel em Goiânia",
    subtitle:
      "Fazemos a averbação da construção na matrícula por você, do levantamento ao registro no Cartório, para liberar venda e financiamento.",
    intro: [
      "É comum ver imóveis com alvará e Habite-se em ordem, mas ainda assim recusados por bancos na hora do financiamento. Na maioria das vezes falta um passo final: a averbação da construção na matrícula do imóvel.",
      "Averbação de construção é o registro da construção na matrícula do imóvel, feito no Cartório de Registro de Imóveis. Enquanto o alvará e o Habite-se são emitidos pela Prefeitura, a averbação é o que efetivamente atualiza a matrícula — o documento que legalmente descreve o que existe no terreno. Sem ela, a matrícula pode continuar descrevendo um terreno vazio, mesmo com uma casa ou prédio construído há anos.",
    ],
    documents: [
      "Certidão de Registro do Imóvel de Inteiro Teor atualizada",
      "Certidão de Cadastramento emitida pela Prefeitura, para fins de averbação",
      "Termo de Habite-se e quadro de área",
      "Projeto arquitetônico aprovado",
      "Requerimento assinado pelo proprietário, com firma reconhecida",
    ],
    sections: [
      {
        heading: "Por que a averbação importa",
        bullets: [
          "Financiamento bancário: bancos exigem construção averbada para aceitar o imóvel como garantia",
          "Venda do imóvel: construção não averbada reduz o valor de mercado, pois o comprador herda o problema",
          "Inventário e partilha: a matrícula precisa refletir a realidade construída para dividir o patrimônio",
          "Segurança jurídica: a matrícula é o documento que juridicamente comprova o que existe no imóvel",
        ],
      },
      {
        heading: "Alvará, Habite-se e averbação: qual a diferença",
        bullets: [
          "Alvará de construção — autorização da Prefeitura para iniciar a obra",
          "Habite-se — certidão da Prefeitura de que a obra foi concluída e pode ser habitada",
          "Averbação — registro dessa construção na matrícula do imóvel, junto ao Cartório",
        ],
        paragraphs: [
          "Os três são etapas de um mesmo processo, mas emitidos por órgãos diferentes — e ter os dois primeiros não substitui o terceiro.",
        ],
      },
      {
        heading: "Como saber se sua construção está averbada",
        paragraphs: [
          "Basta solicitar uma certidão de matrícula atualizada no Cartório de Registro de Imóveis correspondente. Se a matrícula não menciona a área construída ou ainda descreve o imóvel como terreno, a construção não está averbada.",
        ],
      },
    ],
    faqs: [
      {
        question: "Como averbar uma construção em Goiânia?",
        answer:
          "Com a obra concluída e o Habite-se emitido, reunimos a certidão da Prefeitura, a CND do INSS da obra e a matrícula atualizada e protocolamos o pedido no Cartório de Registro de Imóveis. Se faltar o Habite-se ou a regularidade do INSS, cuidamos dessas etapas antes.",
      },
      {
        question: "Toda construção precisa ser averbada?",
        answer:
          "Sim — qualquer construção que altera a situação física do imóvel deveria estar refletida na matrícula, mesmo que a obra já tenha sido feita há muitos anos.",
      },
      {
        question: "Posso averbar uma construção antiga, feita há décadas?",
        answer:
          "Sim, desde que seja possível comprovar a existência e a época da construção, geralmente por meio de documentos como IPTU antigo ou imagens datadas.",
      },
      {
        question: "A averbação substitui o Habite-se?",
        answer:
          "Não — normalmente é necessário ter o Habite-se (ou processo equivalente de regularização) antes de conseguir averbar a construção no cartório.",
      },
    ],
    relatedSlugs: ["regularizacao-de-imoveis-goiania", "inss-de-obra-goiania", "despachante-imobiliario-goiania", "analise-documental-compra-de-imovel-goiania", "retificacao-de-area-goiania", "instituicao-de-condominio-goiania"],
    whatsappMessage: "Olá! Preciso averbar a construção do meu imóvel em Goiânia.",
    heroPriceLine: "Já tem Habite-se? Averbação a partir de R$\u00a01.000.",
    priceBlock: {
      title: "Averbação a partir de R$\u00a01.000",
      paragraphs: [
        "Já tem o Habite-se? Cuidamos da averbação da construção na matrícula, a partir de R$\u00a01.000. Conforme o tamanho do imóvel, esse valor já inclui o serviço de CNO, SERO e CND da obra.",
        "Ainda não tem? Primeiro regularizamos o imóvel na Prefeitura e depois fazemos a averbação. O orçamento é feito conforme o imóvel.",
      ],
      note: "Valor dos honorários. O INSS da obra (se houver), a ART (quando exigida), as taxas e as custas do cartório são pagos à parte pelo cliente.",
      buttonLabel: "Enviar matrícula ou IPTU no WhatsApp",
    },
  },
  {
    slug: "inss-de-obra-goiania",
    icon: "inss",
    badge: "INSS de Obra",
    metaTitle: "INSS de Obra em Goiânia: CNO, SERO e CND",
    metaDescription:
      "Regularização do INSS de obra em Goiânia: inscrição no CNO, aferição no SERO e emissão da CND, sem multa da Receita Federal. Responsabilidade técnica registrada no CREA.",
    h1: "INSS de Obra em Goiânia (CNO, SERO e CND)",
    subtitle:
      "Toda edificação gera uma obrigação previdenciária junto à Receita Federal, mesmo quando construída com mão de obra informal. Cuidamos da inscrição, do cálculo e da certidão final, evitando multa e pendências no Habite-se, no financiamento e na venda.",
    intro: [
      "Muita gente descobre que precisa regularizar o INSS de obra só na hora de vender o imóvel, pedir o Habite-se ou fazer um financiamento — e aí a pendência vira urgência. Essa regularização é regida pela Instrução Normativa RFB nº 2.061/2021, que trata do Cadastro Nacional de Obras.",
    ],
    steps: [
      "Inscrição da obra no CNO (se ainda não feita), em até 30 dias do início dos trabalhos",
      "Levantamento de ART, plantas, alvará e Habite-se, quando existentes",
      "Reunião de notas fiscais e comprovantes de recolhimento de INSS sobre mão de obra, se houver",
      "Aferição da obra no SERO, com cálculo do valor devido conforme área e padrão construtivo",
      "Pagamento de eventuais débitos apurados",
      "Emissão da CND de obra",
    ],
    sections: [
      {
        heading: "CNO, SERO e CND: o que significa cada sigla",
        bullets: [
          "CNO (Cadastro Nacional de Obras) — cadastro obrigatório de toda obra, feito pelo portal e-CAC da Receita Federal",
          "SERO (Sistema Eletrônico de Registro de Obras) — sistema onde é feita a aferição: o cálculo do INSS devido",
          "CND (Certidão Negativa de Débitos) — certidão emitida após a quitação de eventuais débitos, comprovando que não há pendência",
        ],
      },
      {
        heading: "Quando a CND de obra é exigida",
        bullets: [
          "Para obtenção do Habite-se em muitos municípios",
          "Para financiamento bancário do imóvel",
          "Para averbação da construção no Cartório de Registro de Imóveis",
          "Em processos de venda, quando o comprador exige documentação completa",
        ],
      },
      {
        heading: "O que acontece sem a regularização",
        paragraphs: [
          "A Receita Federal pode aplicar multa sobre o valor do INSS apurado, além de gerar pendência que trava o Habite-se, a averbação e a venda do imóvel. Quanto mais tempo passa, maior tende a ser o valor cobrado com juros e correção.",
        ],
      },
    ],
    faqs: [
      {
        question: "Toda reforma precisa de CNO?",
        answer:
          "Reformas de pequeno porte geralmente não exigem, mas construções novas, ampliações significativas e obras comerciais/industriais normalmente sim. Vale consultar um responsável técnico para o seu caso.",
      },
      {
        question: "Quanto tempo leva para regularizar o INSS de obra?",
        answer:
          "Depende do volume de documentação disponível e da complexidade da obra, mas o processo de aferição e emissão da CND costuma levar algumas semanas depois de toda a documentação reunida.",
      },
      {
        question: "Posso fazer isso sozinho, sem ajuda técnica?",
        answer:
          "É possível, mas o processo envolve sistemas específicos da Receita Federal e cálculo técnico da área construída — um responsável técnico reduz bastante o risco de erro e de cobrança indevida.",
      },
    ],
    relatedSlugs: ["averbacao-de-imovel-goiania", "regularizacao-de-imoveis-goiania", "despachante-imobiliario-goiania"],
    whatsappMessage: "Olá! Preciso regularizar o INSS de obra (CNO/SERO/CND) de um imóvel em Goiânia.",
  },
  {
    slug: "projeto-arquitetonico-goiania",
    icon: "arquitetonico",
    badge: "Projeto Arquitetônico",
    metaTitle: "Projeto Arquitetônico em Goiânia",
    metaDescription:
      "Projetos arquitetônicos residenciais e comerciais em Goiânia, prontos para aprovação na Prefeitura. Planta de situação, cortes, fachadas e quadro de áreas, com engenheiro responsável.",
    h1: "Projeto Arquitetônico em Goiânia",
    subtitle:
      "Todo processo de construção começa com um projeto arquitetônico — a base do alvará, do projeto estrutural e do Habite-se. Desenvolvemos projetos funcionais e personalizados, dentro dos parâmetros do Plano Diretor de Goiânia.",
    intro: [
      "O projeto arquitetônico é o conjunto de desenhos técnicos que representa como será a edificação — distribuição dos ambientes, dimensões, aberturas, materiais e a relação do imóvel com o terreno e a vizinhança. É a partir dele que os projetos complementares são desenvolvidos, e é ele que a Prefeitura analisa para conceder o alvará de construção.",
    ],
    sections: [
      {
        heading: "O que o projeto arquitetônico deve conter",
        bullets: [
          "Planta de situação — como a edificação se posiciona no terreno",
          "Planta baixa e de locação — distribuição interna dos ambientes",
          "Plantas dos pavimentos — detalhamento de cada andar",
          "Cortes — representação vertical, com pé-direito e níveis",
          "Fachadas — representação externa da edificação",
          "Quadro de áreas — área construída, área do terreno e índices urbanísticos",
          "ART/RRT do responsável técnico",
        ],
      },
      {
        heading: "Por que o projeto precisa atender ao Plano Diretor",
        paragraphs: [
          "Antes de desenhar qualquer coisa, o projeto precisa respeitar parâmetros da legislação municipal — recuos obrigatórios, taxa de ocupação, coeficiente de aproveitamento, gabarito de altura e área permeável mínima, entre outros. Um projeto que não considera esses limites é recusado na análise da Prefeitura, gerando retrabalho.",
        ],
      },
      {
        heading: "Projeto novo x levantamento de regularização",
        paragraphs: [
          "Quando a construção já existe e você está regularizando, o processo se chama levantamento arquitetônico: em vez de desenhar o que será construído, medimos e desenhamos o que já existe, para submeter à Prefeitura como parte do Alvará de Regularização ou de Aceite.",
        ],
      },
    ],
    faqs: [
      {
        question: "Posso alterar o projeto arquitetônico depois de aprovado?",
        answer:
          "Sim, mas alterações significativas exigem um processo de modificação de projeto junto à Prefeitura, que também precisa ser aprovado antes da execução da mudança.",
      },
      {
        question: "Quanto tempo leva para desenvolver um projeto arquitetônico?",
        answer:
          "Varia conforme a complexidade da edificação e o número de revisões até o cliente aprovar o layout final.",
      },
      {
        question: "O projeto arquitetônico já inclui o projeto estrutural?",
        answer:
          "Não — são projetos complementares desenvolvidos por profissionais diferentes, que precisam estar compatibilizados entre si.",
      },
    ],
    relatedSlugs: ["projeto-estrutural-goiania", "regularizacao-de-imoveis-goiania", "inss-de-obra-goiania", "levantamento-arquitetonico-goiania", "desmembramento-remembramento-goiania"],
    whatsappMessage: "Olá! Quero um orçamento para um projeto arquitetônico em Goiânia.",
  },
  {
    slug: "projeto-estrutural-goiania",
    icon: "estrutural",
    badge: "Projeto Estrutural",
    metaTitle: "Projeto Estrutural em Goiânia",
    metaDescription:
      "Projetos estruturais em concreto armado, metálico ou misto, com cálculo estrutural completo e ART registrada no CREA. Engenheiro estrutural em Goiânia.",
    h1: "Projeto Estrutural em Goiânia",
    subtitle:
      "O projeto estrutural é o que garante que a edificação fica em pé com segurança. Elaboramos projetos dimensionados para o seu terreno, compatibilizados com o projeto arquitetônico, com memorial de cálculo e ART registrada no CREA.",
    intro: [
      "O projeto estrutural é o conjunto de desenhos e cálculos técnicos que define como a edificação vai suportar as cargas a que estará sujeita — peso próprio, uso, vento e, em alguns casos, ações sísmicas — dentro das normas técnicas brasileiras. Ele define fundações, pilares, vigas, lajes e a interação entre todos esses elementos.",
    ],
    sections: [
      {
        heading: "O que o projeto estrutural deve conter",
        bullets: [
          "Plantas de fôrma — formato e posicionamento dos elementos estruturais",
          "Detalhamento de armação, para estruturas em concreto armado",
          "Memorial de cálculo, com as verificações de segurança",
          "Especificação dos materiais utilizados (resistência do concreto, tipo de aço, etc.)",
          "ART do responsável técnico pelo projeto",
        ],
      },
      {
        heading: "Concreto armado, metálico ou misto",
        bullets: [
          "Concreto armado — a solução mais comum no Brasil, com boa relação custo-benefício",
          "Estrutura metálica — indicada para prazo de execução menor, grandes vãos livres ou reformas",
          "Estrutura mista — combina os dois materiais, conforme a necessidade do projeto",
        ],
      },
      {
        heading: "O que verificar antes de aprovar um projeto estrutural",
        bullets: [
          "ART registrada por um engenheiro habilitado",
          "Compatibilidade com o projeto arquitetônico — pilares e vigas não podem conflitar com portas ou janelas",
          "Compatibilidade com projetos elétrico e hidrossanitário",
          "Memorial de cálculo disponível e acessível",
          "Conformidade com o Código de Obras do município",
        ],
      },
    ],
    faqs: [
      {
        question: "Todo projeto de construção precisa de projeto estrutural?",
        answer:
          "Praticamente sim — qualquer edificação precisa de uma estrutura dimensionada com segurança, mesmo que de forma simplificada para construções de pequeno porte.",
      },
      {
        question: "Posso usar um projeto estrutural pronto de outra obra?",
        answer:
          "Não é recomendado. Cada terreno tem características de solo, cargas e condições específicas que exigem um projeto dimensionado para aquele caso.",
      },
      {
        question: "Quanto tempo leva para desenvolver um projeto estrutural?",
        answer:
          "Varia conforme a complexidade da edificação, mas costuma acompanhar o cronograma geral do projeto arquitetônico e dos projetos complementares.",
      },
    ],
    relatedSlugs: ["projeto-arquitetonico-goiania", "regularizacao-de-imoveis-goiania", "inss-de-obra-goiania"],
    whatsappMessage: "Olá! Quero um orçamento para um projeto estrutural em Goiânia.",
  },
  {
    slug: "avaliador-de-imovel-goiania",
    icon: "avaliador",
    badge: "Avaliador de Imóvel",
    metaTitle: "Avaliador de Imóvel em Goiânia: Laudo de Avaliação",
    metaDescription:
      "Laudo de Avaliação de Imóvel assinado por engenheiro civil habilitado (CREA), com ART, para financiamento, inventário, partilha ou venda em Goiânia.",
    h1: "Avaliador de Imóvel em Goiânia",
    subtitle:
      "Financiamento bancário, inventário, partilha de bens, seguro — várias situações exigem um laudo de avaliação assinado por profissional habilitado. Emitimos com ART, seguindo a metodologia técnica reconhecida.",
    intro: [
      "O laudo de avaliação de imóvel é um documento técnico que determina o valor de mercado de um imóvel, elaborado por um profissional habilitado com registro ativo no CREA. Segue metodologias reconhecidas, como a NBR 14653, e considera localização, estado de conservação, área construída, padrão construtivo e valores de mercado de imóveis comparáveis.",
    ],
    steps: [
      "Solicitação e envio dos documentos básicos do imóvel",
      "Visita técnica ao local para levantamento das características",
      "Pesquisa de mercado com imóveis comparáveis na região",
      "Aplicação da metodologia técnica adequada ao caso",
      "Emissão do laudo assinado, com ART",
    ],
    sections: [
      {
        heading: "Quando você precisa de um laudo de avaliação",
        bullets: [
          "Financiamento bancário — bancos exigem avaliação própria ou aceitam laudo de profissional habilitado, dependendo da instituição",
          "Inventário e partilha — para dividir bens entre herdeiros de forma justa",
          "Divórcio e partilha de bens — mesma lógica do inventário, aplicada à separação de patrimônio",
          "Seguro — seguradoras podem exigir laudo para determinar o valor segurado",
          "Compra e venda — para negociar com segurança, sem depender só da percepção subjetiva de valor",
          "Processos judiciais — ações que envolvem disputa de valor patrimonial",
        ],
      },
      {
        heading: "O que garante que um laudo seja válido",
        bullets: [
          "Assinatura de profissional habilitado, com ART registrada no CREA",
          "Metodologia reconhecida (comparativa de dados de mercado, involutiva, de custo, conforme o caso)",
          "Visita técnica ao imóvel, com registro fotográfico e descritivo das características",
          "Fundamentação técnica clara do valor apresentado",
        ],
        paragraphs: [
          "Um laudo sem ART ou feito por quem não tem habilitação técnica pode ser rejeitado por bancos, cartórios e processos judiciais — o que gera atraso e necessidade de refazer o trabalho.",
        ],
      },
    ],
    faqs: [
      {
        question: "Quanto tempo demora para ficar pronto um laudo de avaliação?",
        answer:
          "Varia conforme a complexidade do imóvel e a disponibilidade de dados de mercado comparáveis, mas normalmente leva de alguns dias a poucas semanas após a visita técnica.",
      },
      {
        question: "O laudo de avaliação serve para qualquer banco?",
        answer:
          "A maioria dos bancos aceita laudo de profissional habilitado com ART, mas alguns fazem sua própria avaliação interna. Vale confirmar com a instituição antes de contratar.",
      },
      {
        question: "Preciso de avaliação para vender meu imóvel?",
        answer:
          "Não é obrigatório, mas ajuda a negociar com mais segurança e evita subvalorizar ou supervalorizar o imóvel no anúncio.",
      },
    ],
    relatedSlugs: ["regularizacao-de-imoveis-goiania", "averbacao-de-imovel-goiania", "consultoria-engenharia-civil-goiania"],
    whatsappMessage: "Olá! Preciso de um laudo de avaliação de imóvel em Goiânia.",
  },
  {
    slug: "gerenciamento-de-projetos-goiania",
    icon: "projetos",
    badge: "Gerenciamento de Projetos",
    metaTitle: "Gerenciamento de Projetos de Engenharia em Goiânia",
    metaDescription:
      "Coordenação técnica entre projeto arquitetônico, estrutural, elétrico e hidrossanitário em Goiânia, evitando retrabalho e agilizando a aprovação municipal.",
    h1: "Gerenciamento de Projetos de Engenharia em Goiânia",
    subtitle:
      "Um dos maiores motivos de atraso e custo extra em obras é a falta de coordenação entre os projetos. Centralizamos a compatibilização entre disciplinas antes da obra começar, quando corrigir é só ajustar um desenho.",
    intro: [
      "Gerenciamento de projetos de engenharia é a coordenação técnica de todas as etapas e disciplinas de um projeto de construção — desde a concepção arquitetônica até os projetos complementares (estrutural, elétrico, hidrossanitário) — garantindo que tudo esteja compatibilizado, dentro do prazo e pronto para aprovação nos órgãos competentes.",
    ],
    sections: [
      {
        heading: "Por que a compatibilização entre disciplinas importa",
        paragraphs: [
          "Um exemplo comum: o projeto elétrico posiciona um quadro de distribuição exatamente onde o projeto estrutural previu um pilar. Se isso só é percebido na obra, a solução vira improviso — e improviso em engenharia custa caro e pode comprometer a segurança da edificação. O gerenciamento de projetos identifica esses conflitos antes da obra começar, na fase de projeto.",
        ],
      },
      {
        heading: "O que está incluído",
        bullets: [
          "Coordenação entre projeto arquitetônico, estrutural, elétrico e hidrossanitário",
          "Verificação de compatibilidade entre as disciplinas",
          "Acompanhamento de prazos de cada etapa",
          "Interface com os profissionais responsáveis por cada projeto complementar",
          "Preparação da documentação completa para aprovação junto à Prefeitura",
        ],
      },
      {
        heading: "Gerenciamento de projetos x gerenciamento de obra",
        paragraphs: [
          "São etapas diferentes, embora complementares: o gerenciamento de projetos acontece antes da obra começar, na fase de planejamento e aprovação. Já o gerenciamento de obra acompanha a execução física, no canteiro. Muitos clientes contratam os dois em sequência, com o mesmo responsável técnico.",
        ],
      },
    ],
    faqs: [
      {
        question: "Gerenciamento de projetos é obrigatório por lei?",
        answer:
          "Não é uma exigência legal em si, mas a compatibilização entre disciplinas é essencial para que o projeto seja aprovado sem exigências repetidas da Prefeitura, e para evitar erros de execução.",
      },
      {
        question: "Quanto tempo leva o gerenciamento de um projeto até a aprovação?",
        answer:
          "Varia conforme a complexidade da edificação e o número de disciplinas envolvidas, mas projetos bem coordenados desde o início tendem a passar pela aprovação municipal com menos rodadas de exigência.",
      },
      {
        question: "Posso contratar gerenciamento de projetos mesmo já tendo os projetos prontos?",
        answer:
          "Sim — nesse caso, o trabalho foca em revisar a compatibilidade entre os projetos existentes e identificar conflitos antes da aprovação ou da execução.",
      },
    ],
    relatedSlugs: ["projeto-arquitetonico-goiania", "projeto-estrutural-goiania", "gerenciamento-de-obra-goiania"],
    whatsappMessage: "Olá! Preciso de gerenciamento de projetos de engenharia em Goiânia.",
  },
  {
    slug: "gerenciamento-de-obra-goiania",
    icon: "obra",
    badge: "Gerenciamento de Obra",
    metaTitle: "Gerenciamento de Obra em Goiânia",
    metaDescription:
      "Acompanhamento técnico de obras em Goiânia: cronograma, custo e qualidade, com responsabilidade técnica (ART) registrada no CREA, do início ao fim da execução.",
    h1: "Gerenciamento de Obra em Goiânia",
    subtitle:
      "Contratar uma equipe para construir é só parte do trabalho. Acompanhamos tecnicamente a execução — cronograma, custos e qualidade — para a obra não atrasar, estourar orçamento ou sair diferente do que foi planejado.",
    intro: [
      "Gerenciamento de obra é o acompanhamento técnico da execução de uma construção, do início ao fim, feito por um profissional habilitado com ART registrada. Cobre três frentes principais — cronograma, custo e qualidade — garantindo que a obra siga o que foi projetado e aprovado, dentro do prazo e do orçamento combinados.",
    ],
    sections: [
      {
        heading: "O que está incluído",
        bullets: [
          "Planejamento e acompanhamento do cronograma físico-financeiro",
          "Fiscalização da qualidade da execução, conforme normas técnicas",
          "Controle de custos e comparação com o orçamento previsto",
          "Verificação de conformidade com o projeto aprovado pela Prefeitura",
          "Interface com fornecedores, empreiteiros e equipe de obra",
          "Emissão de ART do responsável técnico pela execução",
        ],
      },
      {
        heading: "Gerenciamento de obra x mestre de obras",
        paragraphs: [
          "O mestre de obras coordena a equipe no dia a dia do canteiro — organiza tarefas, materiais e mão de obra. O gerenciamento técnico, feito por um engenheiro, vai além: garante que a execução está de acordo com o projeto, as normas técnicas e a legislação, além de assumir a responsabilidade técnica formal (ART) perante o CREA e a Prefeitura. Os dois papéis não competem — em obras maiores, é comum ter as duas funções trabalhando juntas.",
        ],
      },
      {
        heading: "Quando contratar",
        bullets: [
          "Construções novas, de qualquer porte",
          "Reformas estruturais ou ampliações",
          "Quando você não vai acompanhar pessoalmente a execução no dia a dia",
          "Quando a obra exige emissão de ART para o Habite-se ou INSS de obra",
        ],
      },
    ],
    faqs: [
      {
        question: "Gerenciamento de obra é obrigatório por lei?",
        answer:
          "A responsabilidade técnica (ART) é exigida para diversos tipos de construção, principalmente para obtenção de alvará, Habite-se e regularização junto ao INSS. Consulte um responsável técnico para confirmar a exigência do seu caso.",
      },
      {
        question: "Quanto custa o gerenciamento de obra?",
        answer:
          "O valor costuma ser calculado como percentual do custo total da obra ou por escopo de acompanhamento, variando conforme porte e complexidade.",
      },
      {
        question: "O gerenciamento de obra inclui o projeto também?",
        answer:
          "Pode incluir, dependendo do contrato — muitos clientes optam por contratar gerenciamento de projetos e de obra em conjunto, com o mesmo responsável técnico.",
      },
    ],
    relatedSlugs: ["gerenciamento-de-projetos-goiania", "projeto-estrutural-goiania", "emissao-de-art-goiania"],
    whatsappMessage: "Olá! Preciso de gerenciamento de obra em Goiânia.",
  },
  {
    slug: "consultoria-engenharia-civil-goiania",
    icon: "consultoria",
    badge: "Consultoria em Engenharia Civil",
    metaTitle: "Consultoria em Engenharia Civil em Goiânia",
    metaDescription:
      "Consultoria técnica para patologias construtivas, viabilidade de empreendimentos e pareceres técnicos em Goiânia. Engenheiro civil habilitado no CREA.",
    h1: "Consultoria em Engenharia Civil em Goiânia",
    subtitle:
      "Nem toda situação exige um projeto completo — às vezes o que você precisa é de uma opinião técnica confiável antes de tomar uma decisão. É esse o papel da consultoria em engenharia civil.",
    intro: [
      "Consultoria em engenharia civil é um serviço de análise e parecer técnico prestado por um engenheiro civil habilitado, sem necessariamente envolver a elaboração de um projeto completo ou a execução de uma obra. O objetivo é dar embasamento técnico para uma decisão.",
    ],
    sections: [
      {
        heading: "Quando a consultoria é indicada",
        bullets: [
          "Patologias construtivas — trincas, infiltrações, umidade, desplacamento de revestimento",
          "Viabilidade de empreendimentos — antes de comprar um terreno ou investir em um projeto",
          "Compra de imóvel usado — parecer técnico que identifica problemas não visíveis a olho leigo",
          "Dúvida entre soluções técnicas — comparação de caminhos possíveis para resolver um problema construtivo",
          "Segunda opinião técnica — avaliação independente de um orçamento, projeto ou diagnóstico já existente",
        ],
      },
      {
        heading: "O que você recebe",
        bullets: [
          "Visita técnica ao local, quando aplicável",
          "Análise da situação apresentada",
          "Parecer técnico por escrito, com a fundamentação da avaliação",
          "Recomendações de próximos passos, quando cabível",
        ],
      },
      {
        heading: "Consultoria x laudo pericial x projeto",
        bullets: [
          "Consultoria — análise e recomendação técnica, mais ágil e pontual",
          "Laudo pericial — documento técnico mais formal, usado para fins jurídicos, bancários ou de avaliação de imóvel",
          "Projeto — conjunto de desenhos técnicos detalhados para execução de uma obra, aprovação municipal etc.",
        ],
      },
    ],
    faqs: [
      {
        question: "Consultoria em engenharia civil serve para resolver disputa com vizinho ou construtora?",
        answer:
          "Pode servir como base técnica inicial, mas para processos judiciais formais geralmente é necessário um laudo pericial com metodologia específica.",
      },
      {
        question: "Quanto tempo leva uma consultoria?",
        answer:
          "Depende da complexidade da situação, mas costuma ser mais rápida que um projeto completo — muitas vezes resolvida em uma ou poucas visitas técnicas.",
      },
      {
        question: "Preciso de consultoria antes de comprar qualquer imóvel?",
        answer:
          "Não é obrigatório, mas é especialmente recomendado para imóveis mais antigos, com sinais visíveis de problema estrutural, ou quando o valor do negócio justifica reduzir o risco antes de fechar.",
      },
    ],
    relatedSlugs: ["avaliador-de-imovel-goiania", "projeto-estrutural-goiania", "regularizacao-de-imoveis-goiania"],
    whatsappMessage: "Olá! Preciso de consultoria em engenharia civil em Goiânia.",
  },
  {
    slug: "emissao-de-art-goiania",
    icon: "art",
    badge: "Emissão de ART",
    metaTitle: "Emissão de ART em Goiânia",
    metaDescription:
      "Emissão de ART (Anotação de Responsabilidade Técnica) para projetos, execuções e reformas em Goiânia, registrada no CREA com agilidade.",
    h1: "Emissão de ART em Goiânia",
    subtitle:
      "ART é o documento que formaliza a responsabilidade técnica de um engenheiro sobre um projeto, execução ou reforma. Sem ela, a documentação é rejeitada por Prefeitura, cartório e bancos.",
    intro: [
      "ART é a Anotação de Responsabilidade Técnica, um documento obrigatório registrado no CREA que formaliza a responsabilidade técnica de um engenheiro ou profissional habilitado sobre um projeto, execução, reforma ou serviço de engenharia. Na prática, é o que garante que existe um profissional legalmente responsável por aquele trabalho.",
    ],
    steps: [
      "O profissional habilitado assume formalmente a responsabilidade pelo serviço junto ao CREA",
      "A ART é registrada e paga (o valor varia conforme o tipo e a complexidade do serviço)",
      "O documento fica vinculado ao projeto, execução ou laudo, servindo como comprovação legal",
    ],
    sections: [
      {
        heading: "Quando a ART é obrigatória",
        bullets: [
          "Projetos de construção, reforma ou ampliação",
          "Execução de obras (construção, reforma, demolição)",
          "Aprovação de alvará de construção ou regularização junto à Prefeitura",
          "Laudos técnicos, vistorias e avaliações de imóvel",
          "Projetos estruturais, elétricos e hidrossanitários",
          "Regularização de INSS de obra",
        ],
      },
      {
        heading: "Por que contratar alguém sem ART é arriscado",
        bullets: [
          "Sem responsabilidade legal formalizada — se algo der errado, não há registro formal do responsável técnico",
          "Documentação rejeitada — Prefeitura, cartório e bancos exigem ART para aceitar projetos, laudos e processos",
          "Sem seguro de responsabilidade civil profissional",
          "Impossibilidade de regularizar depois sem levantamento técnico posterior",
        ],
      },
    ],
    faqs: [
      {
        question: "Toda reforma pequena precisa de ART?",
        answer:
          "Reformas estruturais, elétricas ou que envolvam responsabilidade técnica normalmente exigem. Reparos simples, sem alteração estrutural, podem não exigir — mas vale confirmar com um profissional.",
      },
      {
        question: "Quem pode emitir ART?",
        answer:
          "Engenheiros e outros profissionais habilitados com registro ativo no CREA, dentro das atribuições da sua formação.",
      },
      {
        question: "A ART tem validade?",
        answer:
          "A ART em si não expira, mas está vinculada ao serviço específico que ela cobre — cada novo projeto ou execução exige uma nova ART.",
      },
    ],
    relatedSlugs: ["gerenciamento-de-obra-goiania", "projeto-estrutural-goiania", "regularizacao-de-imoveis-goiania"],
    whatsappMessage: "Olá! Preciso de emissão de ART em Goiânia.",
  },
  {
    slug: "desmembramento-remembramento-goiania",
    priceFrom: "R$ 600",
    icon: "desmembramento",
    badge: "Desmembramento e Remembramento",
    metaTitle: "Desmembramento, Remembramento e Unificação de Lotes em Goiânia",
    metaDescription:
      "Desmembramento de imóvel, remembramento e unificação de lotes em Goiânia, a partir de R$ 600: aprovação na Prefeitura e registro em cartório.",
    h1: "Desmembramento e Remembramento em Goiânia",
    subtitle:
      "Quer dividir um terreno grande em lotes menores, ou unificar dois lotes vizinhos? Cuidamos do projeto, da aprovação na Prefeitura e do registro em cartório.",
    intro: [
      "Desmembramento (ou desdobro) é o processo de dividir um único lote em dois ou mais lotes independentes, cada um com sua própria matrícula. Remembramento é o processo inverso: a unificação de lotes vizinhos em um único lote, com uma matrícula unificada. Os dois servem tanto para terrenos vazios quanto para o desmembramento de imóvel já construído, como uma casa e um barracão no mesmo lote.",
    ],
    documents: [
      "Certidão de registro do(s) lote(s) atualizada",
      "Planta de desmembramento ou remembramento, com ART do responsável técnico",
      "Documento de Uso do Solo",
      "Documentos pessoais do(s) proprietário(s) ou CNPJ, se pessoa jurídica",
      "Comprovação de regularidade fiscal do imóvel (IPTU em dia)",
    ],
    sections: [
      {
        heading: "Quando cada processo é necessário",
        bullets: [
          "Desmembramento — divisão de herança entre herdeiros, venda de parte de um terreno, adequação de um lote para diferentes usos",
          "Remembramento — unificação de lotes para viabilizar um projeto maior, simplificação da gestão de propriedades adjacentes",
        ],
      },
      {
        heading: "Como funciona o processo em Goiânia",
        paragraphs: [
          "Ambos os processos passam pela análise da Prefeitura de Goiânia, que verifica se a divisão ou unificação está de acordo com o Plano Diretor e a legislação de parcelamento do solo — incluindo área mínima de lote, testada mínima e infraestrutura disponível. Depois da aprovação municipal, o processo segue para o Cartório de Registro de Imóveis, onde as novas matrículas são efetivamente registradas.",
        ],
      },
    ],
    faqs: [
      {
        question: "Quanto tempo leva um processo de desmembramento ou remembramento?",
        answer:
          "Varia conforme a complexidade e o volume de processos em análise na Prefeitura, mas geralmente envolve etapas de aprovação municipal seguidas de registro em cartório, o que pode levar alguns meses.",
      },
      {
        question: "Posso desmembrar um lote em quantas partes eu quiser?",
        answer:
          "Não — a legislação municipal define área mínima e testada mínima para cada lote resultante, então o número de divisões possíveis depende do tamanho do terreno original.",
      },
      {
        question: "Unificação de lotes e remembramento são a mesma coisa?",
        answer:
          "Sim. Unificação de lotes é o nome popular do remembramento: juntar dois ou mais lotes vizinhos em um só, com uma única matrícula.",
      },
      {
        question: "Dá para fazer o desmembramento de um imóvel que já tem construção?",
        answer:
          "Na maioria dos casos, sim, desde que cada parte resultante atenda à área e à testada mínimas e que as construções fiquem regulares. Normalmente regularizamos a construção junto com o desmembramento.",
      },
      {
        question: "Remembramento serve para juntar lotes de proprietários diferentes?",
        answer:
          "Normalmente não diretamente — antes é necessário que os lotes pertençam ao mesmo proprietário, para depois seguir com o remembramento.",
      },
    ],
    relatedSlugs: ["regularizacao-de-imoveis-goiania", "projeto-arquitetonico-goiania", "averbacao-de-imovel-goiania", "instituicao-de-condominio-goiania", "certidao-de-uso-do-solo-goiania"],
    whatsappMessage: "Olá! Preciso de desmembramento ou remembramento de um terreno em Goiânia.",
  },
  {
    slug: "alvara-de-construcao-e-habite-se-goiania",
    icon: "alvara",
    badge: "Alvará de Construção",
    metaTitle: "Alvará de Construção em Goiânia",
    metaDescription:
      "Alvará de construção em Goiânia: projeto, aprovação na SEPLANH e liberação da obra por engenheiro civil com CREA. Passo a passo e documentos exigidos.",
    h1: "Alvará de Construção em Goiânia",
    subtitle:
      "Tiramos o alvará de construção por você: projeto, aprovação na Prefeitura e acompanhamento até a liberação da obra, com engenheiro civil com CREA. Obra já pronta e sem Habite-se? Veja nossa página de Habite-se.",
    intro: [
      "Nenhuma obra pode começar sem alvará, nem ser ocupada sem Habite-se. Cuidamos da aprovação de projeto, do alvará e do Habite-se junto à SEPLANH — e também da regularização de obras já executadas sem licença.",
      "O alvará de construção é a licença emitida pela Prefeitura que autoriza a execução de uma obra, avaliando se o projeto está em conformidade com o Plano Diretor, a Lei de Uso e Ocupação do Solo e o Código de Obras de Goiânia. O Habite-se — o Auto de Conclusão de Obra — é o documento que atesta, depois de vistoria, que a edificação foi construída conforme o aprovado e está apta para uso. Sem os dois, a construção é considerada irregular desde o início.",
    ],
    steps: [
      "Consulta prévia de viabilidade (Certidão de Uso do Solo do terreno)",
      "Elaboração do projeto arquitetônico dentro dos parâmetros urbanísticos",
      "Recolhimento da ART de projeto no CREA-GO",
      "Protocolo do requerimento e pagamento das taxas na SEPLANH",
      "Análise técnica da Prefeitura e emissão do alvará",
      "Execução da obra e, ao final, vistoria técnica para emissão do Habite-se",
    ],
    documents: [
      "RG e CPF (pessoa física) ou CNPJ e contrato social (pessoa jurídica)",
      "Escritura definitiva ou contrato de compra e venda registrado",
      "Certidão de ônus e inteiro teor da matrícula atualizada (até 90 dias)",
      "IPTU do exercício atual e Certidão Negativa de Débitos municipais",
      "Certidão de Uso do Solo emitida pela SEPLANH",
      "Projeto arquitetônico completo e ART do responsável técnico",
    ],
    sections: [
      {
        heading: "Quando o alvará é obrigatório",
        bullets: [
          "Construção de edificações novas (residencial, comercial, industrial)",
          "Ampliações que aumentem a área construída",
          "Reformas estruturais que alterem estrutura, fachada ou planta original",
          "Demolições de edificações existentes",
          "Regularização de obras já executadas sem licença",
        ],
      },
      {
        heading: "Já construiu sem alvará? Também tem solução",
        paragraphs: [
          "É mais comum do que parece: residências construídas integralmente sem alvará, ampliações sem projeto aprovado, coberturas e varandas não documentadas. Na maioria dos casos, desde que a obra respeite os parâmetros urbanísticos do município, é possível regularizar — com levantamento da situação real do imóvel, elaboração do projeto de regularização, aprovação na Prefeitura e, na sequência, emissão do Habite-se e averbação em cartório.",
        ],
      },
      {
        heading: "Erros mais comuns que atrasam a aprovação",
        bullets: [
          "Projeto fora dos recuos obrigatórios (afastamento frontal, lateral e de fundos)",
          "Taxa de permeabilidade insuficiente no lote",
          "Documentação do imóvel desatualizada (matrícula vencida ou com divergências)",
          "ART com especialidade errada",
          "Planta sem escala ou sem todas as cotas",
        ],
      },
    ],
    faqs: [
      {
        question: "Quanto tempo leva para sair o alvará em Goiânia?",
        answer:
          "Varia conforme a complexidade: residências simples costumam levar de 30 a 60 dias, projetos comerciais de 60 a 120 dias. Pendências e exigências reiniciam o prazo a cada rodada de correção.",
      },
      {
        question: "Posso construir enquanto o alvará está em análise?",
        answer:
          "Não. Iniciar a obra antes de obter o alvará é considerado construção irregular e sujeita o proprietário a embargo imediato e multa.",
      },
      {
        question: "Minha obra já foi construída sem alvará. Ainda dá para regularizar?",
        answer:
          "Na maioria dos casos sim, desde que a obra respeite os parâmetros urbanísticos do município. Um engenheiro civil avalia a situação e indica o caminho — geralmente via projeto de regularização, seguido de Habite-se e averbação.",
      },
      {
        question: "Habite-se e Carta de Ocupação são a mesma coisa?",
        answer:
          "Cumprem a mesma função — atestar que o imóvel está apto para uso — mas o Habite-se é para imóveis residenciais e a Carta de Ocupação para imóveis comerciais, industriais e de serviços.",
      },
    ],
    relatedSlugs: ["habite-se-goiania", "regularizacao-de-imoveis-goiania", "averbacao-de-imovel-goiania", "inss-de-obra-goiania", "carta-de-ocupacao-goiania"],
    whatsappMessage: "Olá! Preciso de ajuda com alvará de construção ou Habite-se em Goiânia.",
  },
  {
    slug: "habite-se-goiania",
    icon: "alvara",
    priceFrom: "R$ 2.000",
    badge: "Habite-se",
    metaTitle: "Habite-se em Goiânia | Obra Pronta sem Habite-se",
    metaDescription:
      "Obra pronta sem Habite-se em Goiânia? Engenheiro civil com CREA cuida do laudo, da ART e do processo na Prefeitura. A partir de R$ 2.000, boleto em até 6x.",
    h1: "Habite-se em Goiânia",
    subtitle:
      "Obra pronta e ainda sem Habite-se? Cuidamos de tudo: vistoria técnica, laudo, ART e processo na Prefeitura até a emissão do documento, com engenheiro civil com CREA.",
    intro: [
      "O Habite-se é o documento da Prefeitura que atesta que a obra foi concluída e o imóvel pode ser ocupado. Sem ele, a construção não é averbada na matrícula, o banco não financia e a venda, o inventário e a partilha travam.",
      "Muita gente só descobre que falta o Habite-se na hora de vender, financiar ou fazer o inventário. Seja uma casa recém-terminada, uma obra antiga que nunca teve o documento ou um imóvel ampliado sem projeto, avaliamos o seu caso e conduzimos o processo do começo ao fim.",
    ],
    steps: [
      "Análise do caso: alvará, projeto aprovado e documentos do imóvel",
      "Vistoria técnica no local e levantamento do que foi construído",
      "Regularização das diferenças entre a obra e o projeto, quando houver",
      "Laudo técnico e ART do engenheiro responsável",
      "Protocolo na Prefeitura e acompanhamento até a emissão do Habite-se",
      "Orientação para o INSS da obra e a averbação no Cartório de Registro de Imóveis",
    ],
    documents: [
      "RG e CPF do proprietário (ou CNPJ e contrato social, se for empresa)",
      "Matrícula atualizada do imóvel",
      "IPTU do imóvel",
      "Alvará de construção e projeto aprovado, se houver",
      "Fotos da obra (ajudam na análise inicial pelo WhatsApp)",
    ],
    sections: [
      {
        heading: "Em quais situações fazemos o Habite-se",
        bullets: [
          "Obra nova concluída, com alvará e projeto aprovado",
          "Casa ou prédio pronto há anos que nunca teve Habite-se",
          "Obra construída diferente do projeto aprovado",
          "Imóvel construído ou ampliado sem alvará (passa antes pela regularização)",
          "Imóvel que precisa do Habite-se para vender, financiar, fazer inventário ou averbar",
        ],
      },
      {
        heading: "Construiu sem alvará? Ainda dá para tirar o Habite-se",
        paragraphs: [
          "Quando a obra foi feita sem alvará ou ficou diferente do projeto, o caminho começa pela regularização na Prefeitura (Alvará de Regularização ou Alvará de Aceite, conforme o caso). Na maioria das situações, desde que a construção respeite os parâmetros urbanísticos, é possível regularizar e, na sequência, emitir o Habite-se e averbar a construção.",
          "Fazemos esse diagnóstico antes de protocolar, para evitar exigências da Prefeitura e retrabalho.",
        ],
      },
      {
        heading: "Depois do Habite-se: INSS da obra e averbação",
        paragraphs: [
          "Para averbar a construção na matrícula, o Cartório costuma exigir, além do Habite-se, a regularidade do INSS da obra (CNO, SERO e CND). Orientamos e, se você quiser, cuidamos também dessa etapa e da averbação, para o imóvel ficar 100% regular.",
        ],
      },
      {
        heading: "Atendimento em Goiânia e região",
        paragraphs: [
          "Atendemos Goiânia e cidades da região metropolitana, como Aparecida de Goiânia, Trindade e Senador Canedo. A análise inicial pode ser feita pelo WhatsApp, com fotos e documentos do imóvel.",
        ],
      },
    ],
    faqs: [
      {
        question: "Quanto tempo demora para sair o Habite-se?",
        answer:
          "Depende da situação da obra e da fila da Prefeitura. Quando a obra está de acordo com o projeto aprovado, o processo é mais rápido; se houver diferenças a regularizar ou exigências da Prefeitura, o prazo aumenta. Informamos a previsão depois de analisar o seu caso.",
      },
      {
        question: "Meu imóvel foi construído há muitos anos e nunca teve Habite-se. Ainda dá?",
        answer:
          "Na maioria dos casos, sim. Avaliamos o que foi construído e o que existe de documentação na Prefeitura e indicamos o caminho: emissão direta do Habite-se ou regularização antes dele.",
      },
      {
        question: "Preciso de Habite-se para vender ou financiar o imóvel?",
        answer:
          "Para financiamento bancário, normalmente sim: o banco exige a construção averbada na matrícula, e a averbação depende do Habite-se. Na venda à vista, a falta do documento costuma desvalorizar o imóvel e afastar compradores.",
      },
      {
        question: "Habite-se e Carta de Ocupação são a mesma coisa?",
        answer:
          "Cumprem a mesma função. O Habite-se é usado para imóveis residenciais; para imóveis comerciais, industriais e de serviços, o documento equivalente é a Carta de Ocupação, que também fazemos.",
      },
      {
        question: "A ART está incluída no valor do serviço?",
        answer:
          "Não. A taxa da ART é recolhida no CREA e fica por conta do cliente, assim como as taxas da Prefeitura e do Cartório. Tudo isso é detalhado na proposta, antes da contratação.",
      },
    ],
    relatedSlugs: ["regularizacao-de-imoveis-goiania", "alvara-de-construcao-e-habite-se-goiania", "averbacao-de-imovel-goiania", "inss-de-obra-goiania", "carta-de-ocupacao-goiania"],
    whatsappMessage: "Olá! Minha obra está pronta e preciso do Habite-se. Podem me ajudar?",
  },
  {
    slug: "habite-se-brasilia",
    icon: "alvara",
    areaServed: ["Brasília"],
    badge: "Habite-se em Brasília",
    metaTitle: "Habite-se em Brasília e no DF | Regularização",
    metaDescription:
      "Carta de Habite-se, regularização, averbação e desmembramento em Brasília e no DF. Engenheiro civil com visto no CREA-DF cuida do levantamento ao cartório.",
    h1: "Habite-se e Regularização de Imóveis em Brasília e no DF",
    subtitle:
      "Imóvel pronto sem carta de Habite-se? Fazemos o levantamento no local, o projeto, o laudo técnico e o processo na Central de Aprovação de Projetos (CAP), com engenheiro civil com visto no CREA-DF.",
    intro: [
      "No Distrito Federal, o documento que atesta que a obra foi concluída e pode ser ocupada é a carta de Habite-se. Quem emite é a Central de Aprovação de Projetos (CAP), da Secretaria de Desenvolvimento Urbano e Habitação (Seduh), depois da vistoria do DF Legal. Sem ela, a construção não é averbada na matrícula, e isso atrapalha a venda, o financiamento e o inventário.",
      "Analisamos a documentação do imóvel, indicamos o caminho certo para o seu caso e cuidamos do processo até a carta de Habite-se e a averbação no cartório.",
    ],
    sections: [
      {
        heading: "O que fazemos em Brasília e no DF",
        bullets: [
          "Carta de Habite-se de obra concluída com alvará e projeto",
          "Carta de Habite-se de regularização, para construções já prontas",
          "Regularização de casa ampliada ou construída diferente do projeto",
          "Averbação da construção na matrícula do imóvel",
          "Desmembramento de terreno, quando as normas do lote permitem",
        ],
      },
      {
        heading: "Construiu antes de o lote ter registro em cartório?",
        paragraphs: [
          "Em muitas regiões do DF, a casa ficou pronta antes de o lote ter matrícula. Para esses casos existe a carta de Habite-se de regularização, prevista no artigo 153 do Código de Obras e Edificações do DF (Lei nº 6.138/2018), com redação atualizada pela Lei nº 7.899/2026.",
          "O pedido exige documentos como o título de propriedade, o projeto da construção como ela está hoje e um laudo de segurança e estabilidade, com responsabilidade técnica. Se o lote ainda não foi regularizado, avisamos antes de você gastar com o processo.",
        ],
      },
      {
        heading: "Atendimento presencial no DF",
        paragraphs: [
          "Nosso escritório fica em Goiânia, e o levantamento é feito pessoalmente no seu imóvel, em Brasília ou nas demais regiões do Distrito Federal, com data marcada. A análise inicial é pelo WhatsApp, com fotos e documentos, e o processo na CAP é digital.",
        ],
      },
    ],
    steps: [
      "Análise inicial pelo WhatsApp: matrícula, fotos e documentos do imóvel",
      "Proposta por escrito, com o serviço, o valor e as taxas separadas",
      "Levantamento no local, com medição do que foi construído",
      "Projeto, laudo técnico e ART do engenheiro responsável",
      "Protocolo na CAP e acompanhamento da vistoria do DF Legal até a carta de Habite-se",
      "Averbação da construção no cartório de registro de imóveis, se contratada",
    ],
    documents: [
      "RG e CPF do proprietário (ou CNPJ e contrato social, se for empresa)",
      "Matrícula atualizada ou outro título de propriedade do lote",
      "IPTU do imóvel",
      "Alvará de construção e projeto aprovado, se houver",
      "Fotos da construção (ajudam na análise inicial pelo WhatsApp)",
    ],
    faqs: [
      {
        question: "Quem emite o Habite-se em Brasília?",
        answer:
          "A Central de Aprovação de Projetos (CAP), ligada à Seduh. O DF Legal faz a vistoria e, se não houver exigências, a CAP emite a carta de Habite-se.",
      },
      {
        question: "Minha casa está pronta e nunca teve alvará. Dá para regularizar?",
        answer:
          "Depende da situação do lote e do que foi construído. Se o lote já tem registro em cartório e a construção atende às regras do Código de Obras, há caminho para a regularização. Analisamos a matrícula e as fotos antes de propor o serviço.",
      },
      {
        question: "Quanto tempo demora?",
        answer:
          "Varia conforme a documentação, as exigências e a fila dos órgãos. Informamos a previsão de cada etapa na proposta, depois de analisar o seu caso.",
      },
      {
        question: "Vocês atendem Vicente Pires, Jardim Botânico, Taguatinga e outras regiões?",
        answer:
          "Sim, atendemos em todo o Distrito Federal, com visita agendada. Em áreas em processo de regularização, primeiro verificamos se o lote já tem registro em cartório.",
      },
      {
        question: "A ART e as taxas estão incluídas no valor?",
        answer:
          "Não. A ART e as taxas dos órgãos e do cartório ficam por conta do cliente e aparecem separadas na proposta, antes da contratação.",
      },
    ],
    relatedSlugs: [],
    whatsappMessage: "Olá! Meu imóvel fica em Brasília/DF e preciso de Habite-se ou regularização. Podem me ajudar?",
    headerFooterWhatsappMessage: "Olá! Meu imóvel fica em Brasília/DF e preciso de ajuda para regularizar. Podem me atender?",
  },
  {
    slug: "numeracao-predial-goiania",
    icon: "despachante",
    badge: "Numeração Predial",
    metaTitle: "Numeração Predial em Goiânia | Certidão de Numeração",
    metaDescription:
      "Numeração predial e certidão de numeração em Goiânia para casas, lojas e salas. Pedido na Prefeitura e acompanhamento até a emissão, por engenheiro civil.",
    h1: "Numeração Predial em Goiânia",
    subtitle:
      "Imóvel sem número oficial, com número errado ou dividido em mais de uma unidade? Cuidamos do pedido de numeração predial na Prefeitura e da certidão de numeração.",
    intro: [
      "A numeração predial é o número oficial que a Prefeitura dá a cada imóvel ou unidade. Ela aparece no cadastro do IPTU e é pedida pela concessionária de energia para ligar um novo padrão, pelos Correios, por bancos e por cartórios.",
      "É comum precisar de numeração quando se constrói uma casa nova, divide um lote, separa uma loja ou sala comercial da casa principal ou descobre que o número usado na rua não é o oficial. Analisamos o caso, reunimos os documentos e acompanhamos o pedido até a certidão sair.",
    ],
    steps: [
      "Análise do imóvel e da situação no cadastro da Prefeitura",
      "Levantamento das unidades que precisam de número próprio",
      "Reunião dos documentos do imóvel e do proprietário",
      "Protocolo do pedido de numeração na Prefeitura",
      "Acompanhamento das exigências até a emissão da certidão de numeração",
    ],
    documents: [
      "RG e CPF do proprietário (ou CNPJ e contrato social, se for empresa)",
      "Matrícula ou escritura do imóvel",
      "IPTU do imóvel",
      "Planta ou croqui com a localização das unidades, quando houver mais de uma",
    ],
    sections: [
      {
        heading: "Quando você precisa de numeração predial",
        bullets: [
          "Construção nova que ainda não tem número oficial",
          "Lote desmembrado, em que cada parte precisa do seu número",
          "Loja, sala ou kitnet que precisa de número próprio, separado da casa principal",
          "Ligação de energia em unidade nova, quando a concessionária pede o número",
          "Número usado na fachada diferente do número cadastrado na Prefeitura",
        ],
      },
      {
        heading: "Numeração junto com a regularização",
        paragraphs: [
          "Quando o imóvel também precisa de regularização, desmembramento ou Habite-se, fazemos a numeração no mesmo atendimento, para que todos os documentos saiam com o número certo.",
        ],
      },
    ],
    faqs: [
      {
        question: "Quanto custa a numeração predial?",
        answer:
          "O valor depende do número de unidades e da situação do imóvel na Prefeitura. Passamos o orçamento depois de analisar os documentos pelo WhatsApp. As taxas da Prefeitura ficam por conta do cliente.",
      },
      {
        question: "Uma loja no mesmo terreno da casa pode ter número próprio?",
        answer:
          "Na maioria dos casos, sim. Cada unidade independente pode receber número ou complemento próprio, o que facilita a ligação de energia e o alvará de funcionamento da loja.",
      },
      {
        question: "A certidão de numeração serve para o cartório?",
        answer:
          "Sim. A certidão de numeração é aceita para atualizar o endereço na matrícula e costuma ser pedida em averbações, desmembramentos e escrituras.",
      },
    ],
    relatedSlugs: ["desmembramento-remembramento-goiania", "regularizacao-de-imoveis-goiania", "habite-se-goiania", "averbacao-de-imovel-goiania"],
    whatsappMessage: "Olá! Preciso de numeração predial para um imóvel em Goiânia.",
  },
  {
    slug: "vistoria-tecnica-de-imovel-goiania",
    icon: "vistoria",
    badge: "Vistoria Técnica de Imóvel",
    metaTitle: "Vistoria Técnica de Imóvel em Goiânia",
    metaDescription:
      "Vistoria técnica e inspeção predial em Goiânia: recebimento de chaves, laudos de patologias e verificação de fachadas, com laudo assinado por engenheiro civil.",
    h1: "Vistoria Técnica de Imóvel em Goiânia",
    subtitle:
      "Antes de assinar o recebimento de um imóvel novo, ou diante de trincas e infiltrações num imóvel existente, uma vistoria técnica documenta exatamente o estado real da construção — com laudo assinado por engenheiro civil habilitado.",
    intro: [
      "A vistoria técnica é uma inspeção detalhada do imóvel, feita por um engenheiro civil, que registra e documenta o estado de conservação da construção — estrutura, instalações, acabamentos e possíveis patologias. O resultado é um laudo técnico, com registro fotográfico e descrição das condições encontradas, que serve como prova formal do estado do imóvel naquele momento.",
    ],
    sections: [
      {
        heading: "Quando a vistoria técnica é indicada",
        bullets: [
          "Recebimento de chaves de imóvel novo — antes de assinar o termo de entrega da construtora",
          "Compra de imóvel usado — para identificar problemas antes de fechar negócio",
          "Início ou fim de locação — vistoria de entrada e saída para documentar o estado do imóvel",
          "Suspeita de patologia construtiva — trincas, infiltrações, umidade ou desplacamento de revestimento",
          "Antes de obras vizinhas — vistoria cautelar para documentar o estado do seu imóvel antes de uma construção ao lado",
        ],
      },
      {
        heading: "O que a vistoria verifica",
        bullets: [
          "Estrutura aparente — trincas, fissuras e sinais de comprometimento estrutural",
          "Instalações elétricas e hidrossanitárias visíveis",
          "Esquadrias, revestimentos, pisos e acabamentos",
          "Fachadas e áreas comuns, quando aplicável",
          "Conformidade com o que foi contratado ou com o memorial descritivo da construtora",
        ],
      },
      {
        heading: "Vistoria cautelar de imóveis vizinhos",
        paragraphs: [
          "Antes de uma obra começar ao lado do seu imóvel, é recomendável documentar o estado atual da construção com uma vistoria cautelar. Esse laudo serve como prova técnica caso a obra vizinha cause qualquer dano posterior — trincas, rachaduras ou outros problemas que só apareceriam depois do início dos trabalhos.",
        ],
      },
    ],
    faqs: [
      {
        question: "Quanto tempo leva uma vistoria técnica?",
        answer:
          "A visita em si costuma levar algumas horas, dependendo do tamanho do imóvel. O laudo completo, com registro fotográfico e descritivo, é entregue em seguida.",
      },
      {
        question: "A vistoria técnica tem validade jurídica?",
        answer:
          "Sim, quando assinada por profissional habilitado com ART, o laudo tem valor como prova técnica em disputas com construtora, vizinhos ou locador/locatário.",
      },
      {
        question: "Preciso de vistoria mesmo se o imóvel parece estar em ordem?",
        answer:
          "É especialmente recomendada nesses casos — muitos problemas construtivos não são visíveis a olho leigo, e documentar o estado do imóvel evita disputas futuras sobre responsabilidade por danos.",
      },
    ],
    relatedSlugs: ["vistoria-de-entrega-de-apartamento-goiania", "laudo-de-rachaduras-e-infiltracoes-goiania", "avaliador-de-imovel-goiania", "laudo-de-reforma-nbr-16280-goiania"],
    whatsappMessage: "Olá! Preciso de uma vistoria técnica de imóvel em Goiânia.",
  },
  {
    slug: "vistoria-cautelar-de-vizinhanca-goiania",
    icon: "vistoria",
    badge: "Vistoria Cautelar de Vizinhança",
    metaTitle: "Vistoria Cautelar de Vizinhança em Goiânia",
    metaDescription:
      "Vistoria cautelar de vizinhança em Goiânia: registro dos imóveis vizinhos antes de obra, demolição ou escavação, com fotos, laudo técnico e ART.",
    h1: "Vistoria Cautelar de Vizinhança em Goiânia",
    subtitle:
      "Registro técnico do estado dos imóveis vizinhos antes de obra, demolição ou escavação, com fotos, laudo e ART.",
    intro: [
      "A vistoria cautelar de vizinhança é o registro técnico do estado dos imóveis vizinhos antes do início de uma obra, demolição ou escavação. Ela documenta o que já existia, para que um dano anterior não seja confundido com um dano causado pelos serviços.",
      "Atendemos somente imóveis e obras. Não fazemos vistoria cautelar de veículos.",
    ],
    sections: [
      {
        heading: "Para quem é",
        bullets: [
          "Quem vai construir, demolir ou reformar — proteção contra reclamações de danos que já existiam antes da obra",
          "Vizinho de obra — prova do estado do seu imóvel antes do início dos serviços ao lado",
        ],
      },
      {
        heading: "O que você recebe",
        bullets: [
          "Vistoria feita por engenheiro civil especialista em patologia das construções",
          "Registro fotográfico de trincas, fissuras, infiltrações e demais danos existentes",
          "Laudo técnico com a descrição e a localização do que foi observado",
          "ART (Anotação de Responsabilidade Técnica) do engenheiro responsável",
        ],
      },
      {
        heading: "Onde atendemos",
        paragraphs: ["Goiânia, Aparecida de Goiânia e região."],
      },
    ],
    steps: [
      "Você chama no WhatsApp e informa o endereço da obra, o tipo de serviço previsto e quantos imóveis vizinhos serão vistoriados.",
      "Agendamos a visita, de preferência antes de qualquer demolição, escavação ou fundação.",
      "Vistoriamos os imóveis vizinhos e registramos as condições encontradas.",
      "Entregamos o laudo técnico com fotos e ART.",
    ],
    faqs: [
      {
        question: "Quando fazer a vistoria cautelar?",
        answer:
          "Antes do início dos serviços, em especial antes de demolição, escavação, fundação ou cravação de estacas. Com a obra já em andamento, a vistoria registra apenas o estado naquela data e fica mais difícil separar o que é anterior do que surgiu depois.",
      },
      {
        question: "O vizinho precisa autorizar?",
        answer:
          "Para entrar no imóvel, sim: é necessária a autorização do proprietário ou ocupante. Se ela for negada, é possível registrar o que se vê da via pública e dos limites do terreno da obra e anotar a recusa no laudo. Conforme o caso, um advogado pode avaliar as medidas jurídicas cabíveis.",
      },
      {
        question: "O laudo tem validade jurídica?",
        answer:
          "O laudo é um documento técnico, assinado por engenheiro civil registrado no CREA e acompanhado de ART, e pode ser apresentado como prova em uma negociação ou processo. Ele não garante o resultado de uma disputa nem substitui uma perícia judicial, quando o juiz a determinar.",
      },
      {
        question: "E se aparecer um dano durante a obra?",
        answer:
          "O laudo inicial serve de referência para comparar. Uma nova vistoria registra a situação atual e permite avaliar se o dano já existia, se evoluiu ou se é novo. A causa precisa ser analisada tecnicamente em cada caso. Ao término da obra, recomenda-se uma vistoria final para encerrar o acompanhamento com segurança.",
      },
    ],
    relatedSlugs: ["vistoria-tecnica-de-imovel-goiania", "laudo-de-rachaduras-e-infiltracoes-goiania", "alvara-de-demolicao-goiania"],
    paymentFaq: {
      question: "Quais são as formas de pagamento?",
      answer:
        "São três formas, e você escolhe uma: por etapas; no boleto bancário, em até 6 vezes, conforme o valor do serviço; ou no cartão de crédito. A forma escolhida fica registrada na proposta, antes da contratação.",
    },
    whatsappMessage: "Olá! Preciso de uma vistoria cautelar de vizinhança em Goiânia.",
    headerFooterWhatsappMessage: "Olá! Preciso de uma vistoria cautelar de vizinhança em Goiânia.",
  },
  {
    slug: "vistoria-de-entrega-de-apartamento-goiania",
    priceFrom: "R$ 500, com laudo técnico (taxa da ART à parte)",
    icon: "vistoria",
    badge: "Vistoria de Entrega de Apartamento",
    metaTitle: "Vistoria de Entrega de Apartamento",
    metaDescription:
      "Vistoria de entrega de apartamento novo em Goiânia por engenheiro civil, com equipamentos de medição. Laudo com fotos a partir de R$ 500, com a taxa da ART à parte.",
    h1: "Vistoria de Entrega de Apartamento em Goiânia",
    subtitle:
      "Antes de assinar o recebimento das chaves, um engenheiro civil testa o seu apartamento com equipamentos de medição — tomadas, umidade, pisos, caimentos, prumo e esquadrias — e entrega um laudo técnico com fotos para você cobrar os reparos da construtora.",
    intro: [
      "Muitos defeitos de um apartamento novo não aparecem numa olhada: piso oco, tomada sem aterramento, box com caimento invertido, vazamento dentro da parede. Eles só aparecem meses depois, quando a garantia já virou discussão. A vistoria de entrega encontra esses problemas no dia do recebimento, com medição, e registra tudo num laudo técnico.",
      "A vistoria é feita pessoalmente pelo engenheiro civil responsável, especialista em patologia das construções, com checklist por ambiente e equipamentos próprios. Você pode acompanhar e ver cada problema no momento em que ele é encontrado.",
    ],
    sections: [
      {
        heading: "O que você recebe",
        bullets: [
          "Vistoria completa de todos os ambientes, com equipamentos de medição",
          "Marcação de cada problema no local",
          "Laudo técnico com fotos, localização e descrição de cada não conformidade",
          "ART do engenheiro civil responsável (CREA 1017786453D-GO), com a taxa do CREA paga à parte",
          "Orientação sobre como pedir os reparos à construtora",
        ],
      },
    ],
    faqs: [
      {
        question: "Quando devo fazer a vistoria de entrega?",
        answer:
          "Antes de assinar o termo de recebimento das chaves. Depois de assinado, fica mais difícil provar que um defeito já existia na entrega.",
      },
      {
        question: "Posso acompanhar a vistoria?",
        answer:
          "Sim, e recomendamos. Você vê cada problema no momento em que ele é encontrado e entende o que será pedido à construtora.",
      },
      {
        question: "O laudo tem validade para cobrar a construtora?",
        answer:
          "Sim. O laudo é assinado por engenheiro civil com registro no CREA e acompanha ART, o que dá a ele valor técnico para exigir os reparos.",
      },
      {
        question: "E se a construtora já fez a vistoria dela?",
        answer:
          "A vistoria da construtora é feita por quem construiu. A vistoria independente é feita por um engenheiro que trabalha para você, com equipamentos e checklist próprios.",
      },
      {
        question: "A ART está incluída no valor?",
        answer:
          "Não. A taxa da ART é recolhida no CREA e fica por conta do cliente. Ela aparece separada na proposta, antes da contratação.",
      },
    ],
    relatedSlugs: ["vistoria-tecnica-de-imovel-goiania", "laudo-de-rachaduras-e-infiltracoes-goiania", "laudo-de-reforma-nbr-16280-goiania"],
    whatsappMessage:
      "Olá! Vou receber as chaves de um apartamento em Goiânia e quero agendar uma vistoria de entrega.",
  },
  {
    slug: "alvara-de-funcionamento-goiania",
    icon: "alvara",
    badge: "Alvará de Funcionamento",
    metaTitle: "Alvará de Funcionamento Travado em Goiânia? Resolvemos o Imóvel",
    metaDescription:
      "Alvará de funcionamento travado por causa do imóvel em Goiânia? Engenheiro com CREA resolve uso do solo, Habite-se e regularização até a liberação.",
    h1: "Alvará de Funcionamento em Goiânia",
    subtitle:
      "Abrir ou mudar uma empresa de endereço exige que o imóvel e a atividade estejam de acordo com as regras da Prefeitura. Verificamos se o local permite a atividade, resolvemos as pendências do imóvel e acompanhamos o processo até a liberação do alvará.",
    intro: [
      "O alvará de funcionamento — também chamado de alvará de localização e funcionamento — é a licença da Prefeitura que autoriza uma empresa a exercer sua atividade em um endereço específico. Ele depende de duas coisas: a atividade ser permitida naquela zona da cidade e o imóvel estar regular. É justamente no imóvel que muitos pedidos travam, e é aí que um engenheiro faz diferença.",
    ],
    steps: [
      "Consulta de viabilidade: verificação se a atividade é permitida no endereço (uso do solo)",
      "Análise da situação do imóvel (alvará de construção, Habite-se ou Carta de Ocupação)",
      "Regularização do imóvel, quando necessário",
      "Reunião da documentação da empresa e do imóvel",
      "Protocolo do pedido e acompanhamento das exigências",
      "Emissão do alvará de funcionamento",
    ],
    documents: [
      "CNPJ e contrato social (ou requerimento de empresário)",
      "Documentos pessoais dos sócios",
      "IPTU do imóvel e contrato de locação ou escritura",
      "Certidão de Uso do Solo do endereço",
      "Habite-se ou Carta de Ocupação do imóvel, quando exigido",
      "Licenças complementares conforme a atividade (sanitária, ambiental e outras)",
    ],
    sections: [
      {
        heading: "Quando você precisa do alvará de funcionamento",
        bullets: [
          "Abertura de uma nova empresa com endereço físico",
          "Mudança de endereço da empresa",
          "Inclusão de novas atividades no CNPJ",
          "Ampliação do espaço físico do estabelecimento",
          "Renovação ou regularização de um alvará vencido ou inexistente",
        ],
      },
      {
        heading: "Por que o imóvel costuma travar o processo",
        paragraphs: [
          "Muitos estabelecimentos funcionam em imóveis construídos ou ampliados sem alvará, sem Habite-se ou sem Carta de Ocupação. Quando o pedido de funcionamento chega à Prefeitura, essas pendências aparecem e o processo para. Como somos engenheiros com CREA, conseguimos resolver a parte do imóvel e a parte do alvará no mesmo atendimento, sem você precisar contratar dois profissionais.",
        ],
      },
      {
        heading: "Licenças que podem ser exigidas junto",
        bullets: [
          "Alvará sanitário, para atividades ligadas à saúde, alimentação e estética",
          "Certificado do Corpo de Bombeiros (CERCON), feito por empresa de prevenção contra incêndio. Esse serviço não fazemos, mas indicamos o que costuma ser exigido",
          "Licença ambiental, para atividades com potencial poluidor",
        ],
      },
    ],
    faqs: [
      {
        question: "Posso alugar um imóvel antes de saber se ele aceita minha atividade?",
        answer:
          "Não é recomendável. Antes de assinar o contrato, faça a consulta de uso do solo do endereço. Se a atividade não for permitida naquela zona, o alvará de funcionamento não será emitido.",
      },
      {
        question: "Quanto tempo leva para sair o alvará de funcionamento?",
        answer:
          "Para atividades de baixo risco com o imóvel regular, o processo costuma ser rápido. Quando o imóvel tem pendências ou a atividade exige outras licenças, o prazo aumenta conforme cada exigência.",
      },
      {
        question: "Meu imóvel não tem Habite-se. Consigo o alvará mesmo assim?",
        answer:
          "Depende da atividade e do porte, mas a falta de Habite-se ou Carta de Ocupação é uma das causas mais comuns de indeferimento. Nesse caso, regularizamos o imóvel primeiro.",
      },
    ],
    relatedSlugs: ["certidao-de-uso-do-solo-goiania", "alvara-sanitario-goiania", "carta-de-ocupacao-goiania"],
    whatsappMessage: "Olá! Preciso de alvará de funcionamento em Goiânia. Minha atividade é:",
  },
  {
    slug: "alvara-sanitario-goiania",
    icon: "alvara",
    badge: "Alvará Sanitário",
    metaTitle: "Alvará Sanitário em Goiânia",
    metaDescription:
      "Alvará sanitário em Goiânia para clínicas, consultórios, restaurantes e salões. Projeto, adequação do espaço e acompanhamento junto à Vigilância Sanitária.",
    h1: "Alvará Sanitário em Goiânia",
    subtitle:
      "Clínicas, consultórios, restaurantes, salões e outros estabelecimentos de interesse à saúde precisam do alvará sanitário para funcionar. Cuidamos do projeto, da adequação do espaço e do acompanhamento junto à Vigilância Sanitária de Goiânia.",
    intro: [
      "O alvará sanitário — também chamado de licença sanitária — é emitido pela Vigilância Sanitária e atesta que o estabelecimento atende às normas de higiene, saúde e segurança para a atividade que exerce. Para várias atividades, a Vigilância exige a análise de um projeto do espaço físico antes da vistoria, e esse projeto precisa ser feito por um profissional habilitado.",
    ],
    steps: [
      "Enquadramento da atividade e identificação das normas aplicáveis",
      "Visita técnica e levantamento do espaço existente",
      "Elaboração do projeto de adequação, quando exigido",
      "Orientação sobre as adequações físicas necessárias",
      "Protocolo do pedido junto à Vigilância Sanitária",
      "Acompanhamento da vistoria e das exigências até a emissão do alvará",
    ],
    sections: [
      {
        heading: "Quem precisa de alvará sanitário",
        bullets: [
          "Clínicas médicas, odontológicas e de fisioterapia",
          "Consultórios e laboratórios",
          "Restaurantes, lanchonetes, padarias e cozinhas industriais",
          "Salões de beleza, barbearias e clínicas de estética",
          "Farmácias, drogarias e outros estabelecimentos de interesse à saúde",
        ],
      },
      {
        heading: "Por que o projeto do espaço é tão importante",
        paragraphs: [
          "A Vigilância Sanitária avalia fluxos, dimensões dos ambientes, revestimentos, ventilação, pontos de água e esgoto, entre outros itens. Um projeto bem feito antes da obra ou da adaptação evita reformas refeitas depois da vistoria — que é onde costuma estar o maior prejuízo.",
        ],
      },
    ],
    faqs: [
      {
        question: "O alvará sanitário substitui o alvará de funcionamento?",
        answer:
          "Não. São licenças diferentes e complementares. Para atividades de interesse à saúde, normalmente as duas são exigidas.",
      },
      {
        question: "Preciso de projeto para tirar o alvará sanitário?",
        answer:
          "Depende da atividade e do risco sanitário. Para clínicas, consultórios com procedimentos e cozinhas, a análise de projeto costuma ser exigida.",
      },
      {
        question: "O alvará sanitário tem validade?",
        answer:
          "Sim, ele precisa ser renovado periodicamente. Também precisa ser atualizado se houver mudança de endereço, de atividade ou reforma no espaço.",
      },
    ],
    relatedSlugs: ["alvara-de-funcionamento-goiania", "projeto-arquitetonico-goiania"],
    whatsappMessage: "Olá! Preciso de alvará sanitário em Goiânia. Meu estabelecimento é:",
  },
  {
    slug: "certidao-de-uso-do-solo-goiania",
    priceFrom: "R$ 350 (certidão de uso do solo)",
    icon: "despachante",
    badge: "Certidão de Uso do Solo",
    metaTitle: "Uso do Solo e Numeração Predial",
    metaDescription:
      "Certidão de Uso do Solo (a partir de R$ 350) e de Numeração Predial em Goiânia, para abrir empresa, construir, financiar ou vender.",
    h1: "Certidão de Uso do Solo e Numeração Predial em Goiânia",
    subtitle:
      "Antes de construir, abrir uma empresa ou financiar um imóvel, a Prefeitura e os bancos pedem certidões que mostram o que pode ser feito no terreno e qual é o endereço oficial dele. Emitimos e explicamos o que cada certidão significa para o seu caso.",
    intro: [
      "A Certidão de Uso do Solo informa quais atividades e parâmetros de construção são permitidos para um imóvel, de acordo com o Plano Diretor de Goiânia. Já a Certidão de Numeração Predial confirma o número oficial do imóvel na rua — um documento muito pedido em financiamentos, ligações de energia e água e registros em cartório.",
    ],
    sections: [
      {
        heading: "Quando cada certidão é pedida",
        bullets: [
          "Uso do Solo: abertura de empresa e alvará de funcionamento",
          "Uso do Solo: consulta de viabilidade antes de comprar um terreno ou projetar uma obra",
          "Uso do Solo: aprovação de projeto e alvará de construção",
          "Numeração Predial: financiamento bancário e escritura",
          "Numeração Predial: averbação de construção e atualização da matrícula",
        ],
      },
      {
        heading: "Mais do que emitir: interpretar",
        paragraphs: [
          "A certidão de uso do solo traz informações técnicas como zona, atividades permitidas, taxa de ocupação e afastamentos. Como engenheiros, explicamos o que esses parâmetros significam na prática: se a sua atividade é permitida, quanto você pode construir e quais limites o projeto precisa respeitar.",
        ],
      },
    ],
    faqs: [
      {
        question: "Para que serve a Certidão de Uso do Solo?",
        answer:
          "Ela mostra o que é permitido naquele endereço — tanto em atividades (comércio, serviço, indústria) quanto em construção (altura, ocupação do lote, afastamentos).",
      },
      {
        question: "Meu imóvel não tem numeração oficial. O que fazer?",
        answer:
          "É possível solicitar a numeração predial à Prefeitura. É comum em imóveis novos, lotes desmembrados ou construções feitas sem aprovação.",
      },
      {
        question: "Vale a pena consultar o uso do solo antes de comprar um terreno?",
        answer:
          "Sim. Essa consulta evita comprar um terreno onde não é possível construir o que você planeja ou instalar a atividade que você quer.",
      },
    ],
    relatedSlugs: ["alvara-de-funcionamento-goiania", "alvara-de-construcao-e-habite-se-goiania", "despachante-imobiliario-goiania"],
    whatsappMessage: "Olá! Preciso de certidão de uso do solo ou numeração predial em Goiânia.",
  },
  {
    slug: "alvara-de-reforma-goiania",
    icon: "alvara",
    badge: "Alvará de Reforma",
    metaTitle: "Alvará de Reforma em Goiânia",
    metaDescription:
      "Alvará de reforma em Goiânia, com ou sem acréscimo de área. Projeto de modificação, ART e aprovação na Prefeitura por engenheiro civil com CREA.",
    h1: "Alvará de Reforma em Goiânia",
    subtitle:
      "Ampliar a casa, mudar a planta ou alterar a fachada exige aprovação da Prefeitura. Elaboramos o projeto de modificação, emitimos a ART e conduzimos a aprovação — com ou sem acréscimo de área.",
    intro: [
      "Toda reforma que altera a área construída, a estrutura, a fachada ou a planta aprovada do imóvel precisa de licença da Prefeitura de Goiânia. Sem ela, a reforma deixa o imóvel irregular: a área nova não pode ser averbada e o imóvel passa a ter divergência entre o que existe e o que está documentado.",
    ],
    steps: [
      "Análise do projeto aprovado e da situação atual do imóvel",
      "Verificação dos parâmetros urbanísticos para a ampliação",
      "Elaboração do projeto de modificação (com ou sem acréscimo de área)",
      "Emissão da ART do responsável técnico",
      "Protocolo e acompanhamento na Prefeitura até a emissão do alvará",
      "Após a obra: Habite-se ou Carta de Ocupação e averbação da nova área",
    ],
    sections: [
      {
        heading: "Reforma com ou sem acréscimo de área",
        paragraphs: [
          "Na reforma com acréscimo de área, a construção aumenta — um novo cômodo, um pavimento superior, uma área gourmet coberta. Nesse caso, o projeto precisa respeitar a taxa de ocupação, os afastamentos e a permeabilidade do lote.",
          "Na reforma sem acréscimo de área, a área total não muda, mas a planta, a estrutura ou a fachada são alteradas. Também exige projeto e aprovação, mas o processo costuma ser mais simples.",
        ],
      },
      {
        heading: "A reforma já foi feita sem alvará?",
        paragraphs: [
          "Nesse caso, o caminho é a regularização: fazemos o levantamento do imóvel como ele está, elaboramos o projeto de regularização e conduzimos o processo na Prefeitura até a averbação da nova área.",
        ],
      },
    ],
    faqs: [
      {
        question: "Toda reforma precisa de alvará?",
        answer:
          "Não. Pinturas, troca de pisos e revestimentos e pequenos reparos normalmente não precisam. Reformas que mudam área, estrutura, fachada ou a planta aprovada precisam.",
      },
      {
        question: "Posso começar a obra enquanto o alvará está em análise?",
        answer:
          "Não. Começar antes da aprovação sujeita a obra a embargo e multa da Prefeitura.",
      },
      {
        question: "Depois da reforma preciso fazer mais alguma coisa?",
        answer:
          "Sim. Quando há acréscimo de área, é preciso emitir o Habite-se (ou Carta de Ocupação) da parte nova e averbá-la na matrícula do imóvel.",
      },
    ],
    relatedSlugs: ["alvara-de-construcao-e-habite-se-goiania", "laudo-de-reforma-nbr-16280-goiania", "averbacao-de-imovel-goiania", "alvara-de-demolicao-goiania"],
    whatsappMessage: "Olá! Preciso de alvará de reforma em Goiânia. A reforma é:",
  },
  {
    slug: "laudo-de-reforma-nbr-16280-goiania",
    icon: "vistoria",
    badge: "Laudo de Reforma (NBR 16280)",
    metaTitle: "Laudo de Reforma em Apartamento (NBR 16280) em Goiânia",
    metaDescription:
      "Plano de reforma com ART conforme a NBR 16280, exigido pelos condomínios de Goiânia. Libere a reforma do seu apartamento ou sala comercial com segurança.",
    h1: "Laudo de Reforma em Apartamento (NBR 16280) em Goiânia",
    subtitle:
      "Para reformar um apartamento ou uma sala comercial, o condomínio exige um plano de reforma assinado por engenheiro ou arquiteto, conforme a NBR 16280. Elaboramos o documento com ART e acompanhamos a reforma para liberar sua obra sem atrito com o síndico.",
    intro: [
      "A NBR 16280 é a norma da ABNT que define como reformas em edificações devem ser planejadas e executadas. Ela determina que, antes de qualquer reforma que possa afetar a segurança do prédio, o proprietário apresente ao síndico um plano de reforma elaborado por um profissional habilitado, com a respectiva ART ou RRT.",
    ],
    steps: [
      "Visita técnica ao imóvel e entendimento do que será reformado",
      "Análise dos projetos do edifício, quando disponíveis",
      "Elaboração do plano de reforma conforme a NBR 16280",
      "Emissão da ART do responsável técnico",
      "Entrega do plano ao síndico para aprovação",
      "Acompanhamento técnico e termo de encerramento da reforma",
    ],
    sections: [
      {
        heading: "O que o plano de reforma informa",
        bullets: [
          "Descrição dos serviços que serão executados",
          "Impactos nos sistemas do edifício (estrutura, instalações, vedações)",
          "Responsável técnico pela reforma e pela execução",
          "Materiais, prazos e horários previstos",
          "Medidas para garantir a segurança dos moradores e do prédio",
        ],
      },
      {
        heading: "Reformas que mais exigem atenção",
        bullets: [
          "Remoção ou abertura de paredes",
          "Troca de pisos com mudança de carga ou de contrapiso",
          "Alterações em instalações hidráulicas, elétricas ou de gás",
          "Fechamento de sacadas e mudanças na fachada",
          "Instalação de banheiras, spas ou equipamentos pesados",
        ],
      },
    ],
    faqs: [
      {
        question: "Toda reforma em apartamento precisa de laudo NBR 16280?",
        answer:
          "Reformas que possam afetar estrutura, instalações ou segurança do edifício precisam. Serviços simples, como pintura, normalmente não — mas quem define as regras internas é o regulamento do condomínio.",
      },
      {
        question: "O síndico pode impedir a reforma?",
        answer:
          "O síndico pode não autorizar a reforma se ela não tiver o plano assinado por profissional habilitado ou se representar risco ao prédio. Por isso o plano técnico é tão importante.",
      },
      {
        question: "Posso tirar uma parede do meu apartamento?",
        answer:
          "Só depois de um engenheiro verificar se ela não é estrutural e não tem instalações importantes. Paredes estruturais não podem ser removidas sem projeto e reforço adequados.",
      },
    ],
    relatedSlugs: ["alvara-de-reforma-goiania", "emissao-de-art-goiania", "vistoria-tecnica-de-imovel-goiania"],
    whatsappMessage: "Olá! Preciso de laudo de reforma (NBR 16280) para meu apartamento em Goiânia.",
  },
  {
    slug: "alvara-de-demolicao-goiania",
    icon: "alvara",
    badge: "Alvará de Demolição",
    metaTitle: "Alvará de Demolição em Goiânia",
    metaDescription:
      "Alvará de demolição total ou parcial em Goiânia, com ART e acompanhamento na Prefeitura. Também cuidamos da baixa da construção na matrícula do imóvel.",
    h1: "Alvará de Demolição em Goiânia",
    subtitle:
      "Para demolir uma construção, total ou parcialmente, é preciso licença da Prefeitura. Cuidamos do alvará de demolição, da ART e, depois da obra, da atualização da matrícula do imóvel no cartório.",
    intro: [
      "O alvará de demolição autoriza a remoção de uma edificação ou de parte dela. Ele é necessário tanto para quem vai construir algo novo no lugar quanto para quem quer apenas retirar uma construção antiga. Demolir sem licença pode gerar multa, e a construção continua constando na matrícula do imóvel até que a demolição seja averbada.",
    ],
    steps: [
      "Análise da documentação do imóvel e da construção existente",
      "Emissão da ART de demolição",
      "Protocolo do pedido de alvará na Prefeitura",
      "Execução da demolição com segurança",
      "Averbação da demolição na matrícula, no Cartório de Registro de Imóveis",
    ],
    sections: [
      {
        heading: "Quando o alvará de demolição é necessário",
        bullets: [
          "Demolição total para construir uma nova edificação",
          "Demolição parcial durante uma reforma",
          "Retirada de construções antigas ou em mau estado",
          "Remoção de construções irregulares por exigência da Prefeitura",
        ],
      },
      {
        heading: "Não esqueça da matrícula",
        paragraphs: [
          "Mesmo depois de demolida, a construção continua registrada na matrícula do imóvel até que a demolição seja averbada no cartório. Isso causa problemas na venda, no financiamento e na aprovação de um novo projeto. Por isso, cuidamos também dessa etapa final.",
        ],
      },
    ],
    faqs: [
      {
        question: "Posso demolir minha casa sem alvará?",
        answer:
          "Não. A demolição sem licença está sujeita a multa e embargo, além de deixar a matrícula do imóvel desatualizada.",
      },
      {
        question: "A demolição precisa de engenheiro responsável?",
        answer:
          "Sim. A demolição exige ART de um profissional habilitado, que responde pela segurança da execução e dos imóveis vizinhos.",
      },
      {
        question: "Posso pedir o alvará de demolição e o de construção juntos?",
        answer:
          "Em muitos casos, sim. Quando a demolição faz parte de um novo projeto, os dois processos podem ser organizados juntos para ganhar tempo.",
      },
    ],
    relatedSlugs: ["alvara-de-construcao-e-habite-se-goiania", "averbacao-de-imovel-goiania", "inss-de-obra-goiania"],
    whatsappMessage: "Olá! Preciso de alvará de demolição em Goiânia.",
  },
  {
    slug: "carta-de-ocupacao-goiania",
    icon: "averbacao",
    badge: "Carta de Ocupação",
    metaTitle: "Carta de Ocupação em Goiânia",
    metaDescription:
      "Carta de Ocupação em Goiânia para imóveis comerciais, industriais e de serviços. Vistoria, documentação e acompanhamento na Prefeitura até a emissão.",
    h1: "Carta de Ocupação em Goiânia",
    subtitle:
      "A Carta de Ocupação é o documento que libera o uso de imóveis comerciais, industriais e de serviços depois da obra. Cuidamos da documentação, da vistoria e do acompanhamento na Prefeitura até a emissão.",
    intro: [
      "Assim como o Habite-se libera o uso de imóveis residenciais, a Carta de Ocupação atesta que um imóvel não residencial foi construído conforme o projeto aprovado e está apto para funcionar. Sem ela, o imóvel fica irregular, a construção não pode ser averbada e a empresa pode ter dificuldade para obter o alvará de funcionamento.",
    ],
    steps: [
      "Verificação do alvará de construção e do projeto aprovado",
      "Vistoria técnica da obra concluída",
      "Correção de eventuais divergências entre a obra e o projeto",
      "Reunião da documentação, incluindo a regularidade do INSS da obra",
      "Protocolo e acompanhamento da vistoria da Prefeitura",
      "Emissão da Carta de Ocupação e averbação da construção",
    ],
    sections: [
      {
        heading: "Quem precisa de Carta de Ocupação",
        bullets: [
          "Salas e lojas comerciais",
          "Galpões e imóveis industriais",
          "Clínicas, escolas e outros imóveis de serviços",
          "Imóveis de uso misto, na parte não residencial",
        ],
      },
      {
        heading: "Obra construída diferente do projeto?",
        paragraphs: [
          "É comum que a obra termine com diferenças em relação ao projeto aprovado. Nesse caso, a Carta de Ocupação não é emitida até que essas diferenças sejam resolvidas — normalmente com um projeto de modificação ou de regularização. Fazemos esse diagnóstico antes de pedir a vistoria, para evitar exigências e atrasos.",
        ],
      },
    ],
    faqs: [
      {
        question: "Qual a diferença entre Habite-se e Carta de Ocupação?",
        answer:
          "Os dois atestam que a obra está concluída e apta para uso. O Habite-se é para imóveis residenciais; a Carta de Ocupação, para comerciais, industriais e de serviços.",
      },
      {
        question: "Preciso de Carta de Ocupação para tirar o alvará de funcionamento?",
        answer:
          "Em muitos casos, sim. A falta da Carta de Ocupação é uma das causas mais comuns de problemas no alvará de funcionamento.",
      },
      {
        question: "Meu imóvel comercial foi construído sem alvará. Ainda consigo a Carta de Ocupação?",
        answer:
          "Na maioria dos casos, sim, desde que a construção respeite os parâmetros urbanísticos. O caminho começa pela regularização do imóvel.",
      },
    ],
    relatedSlugs: ["alvara-de-construcao-e-habite-se-goiania", "alvara-de-funcionamento-goiania", "averbacao-de-imovel-goiania"],
    whatsappMessage: "Olá! Preciso de Carta de Ocupação para um imóvel em Goiânia.",
  },
  {
    slug: "levantamento-arquitetonico-goiania",
    icon: "arquitetonico",
    badge: "Levantamento Arquitetônico (As Built)",
    metaTitle: "Levantamento Arquitetônico (As Built) em Goiânia",
    metaDescription:
      "Levantamento arquitetônico (as built) em Goiânia: medição e desenho do imóvel como ele está, para regularização, reforma, averbação ou venda. Com ART.",
    h1: "Levantamento Arquitetônico (As Built) em Goiânia",
    subtitle:
      "Antes de regularizar, reformar ou averbar, é preciso saber exatamente o que existe. Medimos o imóvel e desenhamos a planta como ele está construído hoje, com ART do responsável técnico.",
    intro: [
      "O levantamento arquitetônico — também chamado de as built, que em inglês significa “como construído” — é a medição completa de um imóvel existente e o desenho das suas plantas, cortes e fachadas. Ele é a base de quase todo processo de regularização, porque a Prefeitura e o Cartório precisam de um retrato fiel da construção real.",
    ],
    steps: [
      "Visita técnica e medição completa do imóvel",
      "Registro fotográfico e verificação de níveis e alturas",
      "Desenho das plantas, cortes, fachadas e situação no lote",
      "Cálculo das áreas construídas",
      "Comparação com o projeto aprovado e a matrícula, quando existentes",
      "Entrega dos arquivos e da ART",
    ],
    sections: [
      {
        heading: "Para que serve o levantamento",
        bullets: [
          "Regularização de imóveis construídos sem alvará",
          "Alvará de Aceite e Alvará de Regularização na Prefeitura",
          "Averbação de construção no cartório",
          "Base para projetos de reforma e ampliação",
          "Venda, financiamento e inventário de imóveis sem planta",
        ],
      },
      {
        heading: "O que você recebe",
        bullets: [
          "Plantas baixas de todos os pavimentos",
          "Cortes e fachadas",
          "Planta de situação e implantação no lote",
          "Quadro de áreas",
          "ART do responsável técnico",
        ],
      },
    ],
    faqs: [
      {
        question: "Meu imóvel não tem nenhuma planta. Dá para fazer o levantamento?",
        answer:
          "Sim. É exatamente para esses casos que o levantamento arquitetônico existe: medimos tudo no local e desenhamos as plantas do zero.",
      },
      {
        question: "Quanto tempo leva um levantamento arquitetônico?",
        answer:
          "Para uma casa, a medição costuma ser feita em uma visita. O prazo de entrega dos desenhos depende do tamanho e da complexidade do imóvel.",
      },
      {
        question: "O levantamento já serve para regularizar o imóvel?",
        answer:
          "Ele é a primeira etapa. A partir dele montamos o projeto e conduzimos o processo de regularização na Prefeitura e a averbação no cartório.",
      },
    ],
    relatedSlugs: ["regularizacao-de-imoveis-goiania", "projeto-arquitetonico-goiania", "averbacao-de-imovel-goiania"],
    whatsappMessage: "Olá! Preciso de levantamento arquitetônico (as built) de um imóvel em Goiânia.",
  },
  {
    slug: "laudo-de-rachaduras-e-infiltracoes-goiania",
    icon: "vistoria",
    badge: "Laudo de Rachaduras e Infiltrações",
    metaTitle: "Laudo Técnico de Rachaduras e Infiltrações em Goiânia",
    metaDescription:
      "Laudo técnico de rachaduras, trincas e infiltrações em Goiânia, com causa provável, gravidade e solução recomendada. Assinado por engenheiro civil com ART.",
    h1: "Laudo Técnico de Rachaduras e Infiltrações em Goiânia",
    subtitle:
      "Rachaduras, trincas, umidade e infiltrações podem ser apenas estéticas ou sinal de um problema sério. Inspecionamos o imóvel, identificamos a causa provável e emitimos um laudo com a solução recomendada, assinado por engenheiro civil.",
    intro: [
      "Problemas como fissuras, trincas, mofo, descolamento de revestimento e infiltrações são chamados de patologias construtivas. O laudo técnico identifica o que está acontecendo, avalia a gravidade e indica como corrigir — e também serve como prova em disputas com construtoras, vizinhos, condomínios ou seguradoras.",
    ],
    steps: [
      "Conversa inicial para entender o histórico do problema",
      "Vistoria no imóvel com registro fotográfico",
      "Análise das manifestações e da causa provável",
      "Classificação da gravidade e do risco",
      "Emissão do laudo com recomendações de correção e ART",
    ],
    sections: [
      {
        heading: "Problemas mais comuns que analisamos",
        bullets: [
          "Trincas e rachaduras em paredes, lajes e vigas",
          "Infiltrações em lajes, paredes e fachadas",
          "Umidade ascendente, mofo e bolor",
          "Descolamento de pisos e revestimentos",
          "Danos causados por obras vizinhas",
        ],
      },
      {
        heading: "Quando o laudo é indicado",
        bullets: [
          "Imóvel novo com defeitos dentro da garantia da construtora",
          "Disputa com vizinho por danos causados por obra ao lado",
          "Infiltração vinda de outra unidade ou de área comum do condomínio",
          "Acionamento de seguro",
          "Antes de comprar um imóvel usado com sinais de problema",
        ],
      },
    ],
    faqs: [
      {
        question: "Toda rachadura é perigosa?",
        answer:
          "Não. Muitas fissuras são superficiais e apenas estéticas. Mas trincas que aumentam com o tempo, que atravessam a parede ou que aparecem em vigas e lajes precisam de avaliação técnica rápida.",
      },
      {
        question: "O laudo serve para processar a construtora?",
        answer:
          "Sim. Um laudo assinado por engenheiro com ART é uma prova técnica importante em reclamações e processos contra construtoras, vizinhos ou condomínios.",
      },
      {
        question: "O laudo já diz como resolver o problema?",
        answer:
          "Sim. Além da causa provável e da gravidade, o laudo traz as recomendações de correção.",
      },
    ],
    relatedSlugs: ["vistoria-tecnica-de-imovel-goiania", "consultoria-engenharia-civil-goiania", "projeto-estrutural-goiania"],
    whatsappMessage: "Olá! Preciso de um laudo de rachaduras/infiltrações em um imóvel em Goiânia.",
  },
  {
    slug: "analise-documental-compra-de-imovel-goiania",
    icon: "consultoria",
    badge: "Análise Documental para Compra",
    metaTitle: "Análise Documental para Compra de Imóvel em Goiânia",
    metaDescription:
      "Antes de comprar um imóvel em Goiânia, verifique se ele está regular na Prefeitura e no Cartório. Análise técnica da documentação e da construção por engenheiro.",
    h1: "Análise Documental para Compra de Imóvel em Goiânia",
    subtitle:
      "Antes de assinar, verificamos se o imóvel está regular na Prefeitura e no Cartório e se a construção bate com o que está documentado. Assim você evita comprar um problema — e negocia com base em informação.",
    intro: [
      "Muitos compradores só descobrem depois da compra que o imóvel tem área construída não averbada, ampliação sem alvará ou falta de Habite-se. Essas pendências podem impedir o financiamento, atrasar a escritura e custar caro para resolver. A análise técnica antes da compra mostra exatamente a situação do imóvel e o que seria necessário para regularizá-lo.",
    ],
    steps: [
      "Análise da matrícula atualizada do imóvel",
      "Verificação de alvarás, Habite-se ou Carta de Ocupação na Prefeitura",
      "Vistoria para comparar a construção real com a documentada",
      "Identificação de pendências e do caminho para resolvê-las",
      "Relatório com os riscos e uma estimativa do que seria preciso regularizar",
    ],
    sections: [
      {
        heading: "O que verificamos",
        bullets: [
          "Se a área construída está averbada na matrícula",
          "Se existem alvará de construção e Habite-se",
          "Se houve ampliações ou reformas sem aprovação",
          "Se a construção respeita os parâmetros urbanísticos",
          "Se há divergência de área ou de medidas do terreno",
        ],
      },
      {
        heading: "Por que fazer antes de fechar negócio",
        paragraphs: [
          "Com o relatório em mãos, você decide com segurança: pode desistir, negociar o preço considerando o custo da regularização ou exigir que o vendedor resolva as pendências antes da escritura. É um investimento pequeno perto do valor do imóvel.",
        ],
      },
    ],
    faqs: [
      {
        question: "A análise jurídica do advogado não é suficiente?",
        answer:
          "Ela é importante, mas focada em dívidas, ônus e titularidade. A análise técnica verifica se a construção está regular e se bate com a documentação — algo que exige um engenheiro.",
      },
      {
        question: "O banco não faz essa verificação no financiamento?",
        answer:
          "O banco avalia o imóvel para a garantia do empréstimo, mas não resolve as pendências. Se encontrar irregularidades, o financiamento pode ser negado e a negociação trava.",
      },
      {
        question: "Quanto tempo leva a análise?",
        answer:
          "Depende da disponibilidade dos documentos, mas normalmente é rápida o suficiente para ser feita antes da assinatura do contrato.",
      },
    ],
    relatedSlugs: ["regularizacao-de-imoveis-goiania", "avaliador-de-imovel-goiania", "vistoria-tecnica-de-imovel-goiania"],
    whatsappMessage: "Olá! Vou comprar um imóvel em Goiânia e quero uma análise da documentação.",
  },
  {
    slug: "instituicao-de-condominio-goiania",
    icon: "desmembramento",
    badge: "Instituição de Condomínio",
    metaTitle: "Instituição de Condomínio em Goiânia",
    metaDescription:
      "Instituição de condomínio em Goiânia: cálculo de áreas e frações ideais (NBR 12721), documentação e registro no Cartório para individualizar as unidades.",
    h1: "Instituição de Condomínio em Goiânia",
    subtitle:
      "Casas geminadas, sobrados no mesmo lote ou pequenos prédios só podem ser vendidos e financiados separadamente depois que o condomínio é instituído e cada unidade ganha sua própria matrícula. Cuidamos da parte técnica e acompanhamos o registro no Cartório.",
    intro: [
      "A instituição de condomínio é o ato registrado no Cartório de Registro de Imóveis que transforma uma construção em unidades autônomas — cada casa, apartamento ou sala passa a ter sua própria matrícula, com sua fração ideal do terreno e das áreas comuns. Ela segue o Código Civil e a Lei nº 4.591/1964, e o cálculo das áreas segue a NBR 12721.",
    ],
    steps: [
      "Análise da matrícula e da situação do imóvel na Prefeitura",
      "Regularização da construção, quando necessário (alvará e Habite-se)",
      "Cálculo das áreas privativas, comuns e frações ideais (NBR 12721)",
      "Elaboração do memorial e da documentação técnica com ART",
      "Apoio na minuta da instituição e da convenção de condomínio",
      "Registro no Cartório e abertura das matrículas individuais",
    ],
    sections: [
      {
        heading: "Quando a instituição de condomínio é necessária",
        bullets: [
          "Duas ou mais casas construídas no mesmo lote",
          "Sobrados geminados para venda individual",
          "Pequenos edifícios residenciais ou comerciais",
          "Herdeiros que querem separar as unidades de um mesmo imóvel",
        ],
      },
      {
        heading: "Por que vale a pena",
        paragraphs: [
          "Sem a instituição, todas as unidades ficam em uma única matrícula. Isso impede vender ou financiar cada unidade separadamente e costuma desvalorizar o imóvel. Depois do registro, cada unidade passa a ter documentação própria, como qualquer apartamento.",
        ],
      },
    ],
    faqs: [
      {
        question: "Preciso ter o Habite-se antes de instituir o condomínio?",
        answer:
          "Em geral, sim. A construção precisa estar regular e averbada para que o cartório registre a instituição e abra as matrículas individuais.",
      },
      {
        question: "O que é fração ideal?",
        answer:
          "É a parte do terreno e das áreas comuns que pertence a cada unidade. Ela é calculada tecnicamente e aparece na matrícula de cada unidade.",
      },
      {
        question: "Posso instituir condomínio em duas casas no mesmo lote?",
        answer:
          "Na maioria dos casos, sim, desde que a construção esteja regular e respeite a legislação municipal.",
      },
    ],
    relatedSlugs: ["desmembramento-remembramento-goiania", "averbacao-de-imovel-goiania", "regularizacao-de-imoveis-goiania"],
    whatsappMessage: "Olá! Preciso fazer a instituição de condomínio de um imóvel em Goiânia.",
  },
  {
    slug: "retificacao-de-area-goiania",
    icon: "desmembramento",
    badge: "Retificação de Área",
    metaTitle: "Retificação de Área de Imóvel em Goiânia",
    metaDescription:
      "Retificação de área e de medidas do imóvel na matrícula, em Goiânia. Levantamento técnico, memorial descritivo com ART e processo junto ao Cartório.",
    h1: "Retificação de Área de Imóvel em Goiânia",
    subtitle:
      "Quando as medidas ou a área do terreno na matrícula não batem com a realidade, o imóvel pode travar na venda, no financiamento ou na aprovação de projetos. Fazemos o levantamento técnico e conduzimos a retificação junto ao Cartório.",
    intro: [
      "A retificação de área é o procedimento que corrige, na matrícula do imóvel, a área, as medidas ou as confrontações do terreno. Ela é prevista na Lei de Registros Públicos (Lei nº 6.015/1973) e, na maioria dos casos, pode ser feita diretamente no Cartório de Registro de Imóveis, sem processo judicial, com base em um levantamento técnico assinado por profissional habilitado.",
    ],
    steps: [
      "Análise da matrícula e dos documentos do imóvel",
      "Levantamento topográfico e técnico do terreno",
      "Elaboração da planta e do memorial descritivo com ART",
      "Coleta da anuência dos confrontantes (vizinhos), quando necessária",
      "Protocolo do pedido no Cartório de Registro de Imóveis",
      "Acompanhamento até a averbação da área corrigida",
    ],
    sections: [
      {
        heading: "Quando a retificação é necessária",
        bullets: [
          "A área do terreno na matrícula é diferente da área real",
          "As medidas ou os confrontantes estão errados ou desatualizados",
          "O banco ou a Prefeitura apontou divergência de área",
          "Antes de desmembrar, remembrar ou instituir condomínio",
          "Imóveis antigos com descrição incompleta na matrícula",
        ],
      },
      {
        heading: "Retificação no cartório: mais rápida que a judicial",
        paragraphs: [
          "Desde que não haja conflito com os vizinhos, a retificação pode ser feita de forma administrativa, diretamente no cartório. Um levantamento técnico bem feito e a documentação completa são o que garantem que o processo ande sem exigências.",
        ],
      },
    ],
    faqs: [
      {
        question: "Preciso da assinatura dos vizinhos?",
        answer:
          "Quando a retificação altera as divisas ou a área, normalmente é necessária a anuência dos confrontantes. Cuidamos dessa etapa junto com você.",
      },
      {
        question: "A retificação precisa ir para a Justiça?",
        answer:
          "Na maioria dos casos, não. Ela pode ser feita direto no Cartório. A via judicial costuma ser necessária só quando há conflito com vizinhos.",
      },
      {
        question: "A diferença de área é pequena. Mesmo assim preciso retificar?",
        answer:
          "Se a divergência estiver causando problemas em financiamento, venda ou aprovação de projetos, sim. Avaliamos o caso e indicamos se vale a pena.",
      },
    ],
    relatedSlugs: ["desmembramento-remembramento-goiania", "levantamento-arquitetonico-goiania", "averbacao-de-imovel-goiania"],
    whatsappMessage: "Olá! Preciso de retificação de área de um imóvel em Goiânia.",
  },
]

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return services.find((s) => s.slug === slug)
}

const BASE_URL = "https://www.carvalho-engenharia.com"

export function buildServiceSchema(data: ServiceData) {
  const url = `${BASE_URL}/${data.slug}`

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: data.badge,
    name: data.h1,
    description: data.metaDescription,
    url,
    provider: {
      "@type": "ProfessionalService",
      name: "Carvalho Engenharia",
      telephone: "+55-62-99806-2169",
      url: BASE_URL,
    },
    areaServed: (data.areaServed ?? ["Goiânia", "Aparecida de Goiânia", "Anápolis"]).map((name) => ({
      "@type": "City",
      name,
    })),
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [...data.faqs, data.paymentFaq ?? paymentFaq].map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Serviços", item: `${BASE_URL}/#servicos` },
      { "@type": "ListItem", position: 3, name: data.badge, item: url },
    ],
  }

  return [serviceSchema, faqSchema, breadcrumbSchema]
}

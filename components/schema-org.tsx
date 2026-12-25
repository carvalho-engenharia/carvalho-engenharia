export function SchemaOrg() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Carvalho Engenharia",
    description:
      "Especialistas em Alvará de Construção, Habite-se, Regularização de Obras e Projetos de Engenharia em Goiânia e Aparecida de Goiânia. Mais de 10 anos de experiência. CREA 1017786453D-GO · CNPJ 69.116.621/0001-31.",
    url: "https://www.carvalho-engenharia.com",
    telephone: "+55-62-99806-2169",
    email: "contato@carvalho-engenharia.com",
    taxID: "69.116.621/0001-31",
    openingHours: ["Mo-Fr 08:00-18:00", "Sa 08:00-13:00"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Av. Dep. Jamel Cecílio, 3310, Sala 301 - Edifício Office Flamboyant, Jardim Goiás",
      addressLocality: "Goiânia",
      addressRegion: "GO",
      addressCountry: "BR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -16.705966,
      longitude: -49.2379649,
    },
    areaServed: [
      { "@type": "City", name: "Goiânia" },
      { "@type": "City", name: "Aparecida de Goiânia" },
      { "@type": "City", name: "Anápolis" },
    ],
    priceRange: "$$",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5",
      reviewCount: "71",
      bestRating: "5",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Serviços de Engenharia e Regularização de Imóveis",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Regularização de Imóveis", url: "https://www.carvalho-engenharia.com/regularizacao-de-imoveis-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Despachante Imobiliário", url: "https://www.carvalho-engenharia.com/despachante-imobiliario-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "INSS de Obra", url: "https://www.carvalho-engenharia.com/inss-de-obra-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Avaliador de Imóvel", url: "https://www.carvalho-engenharia.com/avaliador-de-imovel-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Gerenciamento de Projetos", url: "https://www.carvalho-engenharia.com/gerenciamento-de-projetos-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Averbação de Imóvel", url: "https://www.carvalho-engenharia.com/averbacao-de-imovel-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Projeto Estrutural", url: "https://www.carvalho-engenharia.com/projeto-estrutural-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Projeto Arquitetônico", url: "https://www.carvalho-engenharia.com/projeto-arquitetonico-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Gerenciamento de Obra", url: "https://www.carvalho-engenharia.com/gerenciamento-de-obra-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Consultoria em Engenharia Civil", url: "https://www.carvalho-engenharia.com/consultoria-engenharia-civil-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Emissão de ART", url: "https://www.carvalho-engenharia.com/emissao-de-art-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Vistoria Técnica de Imóvel", url: "https://www.carvalho-engenharia.com/vistoria-tecnica-de-imovel-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Vistoria de Entrega de Apartamento", url: "https://www.carvalho-engenharia.com/vistoria-de-entrega-de-apartamento-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Alvará de Construção", url: "https://www.carvalho-engenharia.com/alvara-de-construcao-e-habite-se-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Habite-se", url: "https://www.carvalho-engenharia.com/habite-se-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Numeração Predial", url: "https://www.carvalho-engenharia.com/numeracao-predial-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Desmembramento e Remembramento", url: "https://www.carvalho-engenharia.com/desmembramento-remembramento-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Alvará de Funcionamento", url: "https://www.carvalho-engenharia.com/alvara-de-funcionamento-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Alvará Sanitário", url: "https://www.carvalho-engenharia.com/alvara-sanitario-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Certidão de Uso do Solo e Numeração Predial", url: "https://www.carvalho-engenharia.com/certidao-de-uso-do-solo-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Alvará de Reforma", url: "https://www.carvalho-engenharia.com/alvara-de-reforma-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Laudo de Reforma (NBR 16280)", url: "https://www.carvalho-engenharia.com/laudo-de-reforma-nbr-16280-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Alvará de Demolição", url: "https://www.carvalho-engenharia.com/alvara-de-demolicao-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Carta de Ocupação", url: "https://www.carvalho-engenharia.com/carta-de-ocupacao-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Levantamento Arquitetônico (As Built)", url: "https://www.carvalho-engenharia.com/levantamento-arquitetonico-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Laudo de Rachaduras e Infiltrações", url: "https://www.carvalho-engenharia.com/laudo-de-rachaduras-e-infiltracoes-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Análise Documental para Compra de Imóvel", url: "https://www.carvalho-engenharia.com/analise-documental-compra-de-imovel-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Instituição de Condomínio", url: "https://www.carvalho-engenharia.com/instituicao-de-condominio-goiania" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Retificação de Área", url: "https://www.carvalho-engenharia.com/retificacao-de-area-goiania" } },
      ],
    },
    founder: {
      "@type": "Person",
      name: "Caio Maracaípe",
      jobTitle: "Engenheiro Civil — CREA 1017786453D-GO",
    },
    sameAs: [
      "https://www.instagram.com/carvalho.eng",
      "https://maps.google.com/?cid=15465752454159730866",
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

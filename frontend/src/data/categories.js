// Metadados de cada categoria ("momento") da Glamour Noivas.
//
// Na Iara essas informações ficavam espalhadas (SEO numa página, cores no
// FabricTag, textos no Hub). Aqui ficam juntas: adicionar uma categoria nova
// é criar o arquivo em data/catalog/ e uma entrada aqui.
//
// O `slug` também é o segmento da URL: /colecoes/<slug>.

const categories = [
  {
    slug: "noivas",
    title: "Noivas",
    shortLabel: "Noiva",
    moment: "O sim",
    tagline: "Para o dia em que tudo começa.",
    description:
      "Vestidos de noiva princesa, sereia, evasê e minimalistas — para aluguel ou confecção sob medida.",
    tint: "bg-noivas",
    itemNoun: ["vestido", "vestidos"],
    whatsappMessage: "Olá! Estou procurando meu vestido de noiva e gostaria de agendar uma prova.",
    faq: [
      {
        q: "Com quanto tempo de antecedência devo escolher o vestido?",
        a: "O ideal é de 6 a 12 meses antes do casamento, para ter tempo de provas e ajustes com calma.",
      },
      {
        q: "Vocês fazem ajustes?",
        a: "Sim. Todos os vestidos passam por ajustes com nossa costureira para ficarem perfeitos em você.",
      },
    ],
  },
  {
    slug: "ternos",
    title: "Ternos",
    shortLabel: "Terno",
    moment: "O noivo",
    tagline: "Elegância para o noivo e os padrinhos.",
    description:
      "Ternos, smokings e trajes com colete para o noivo, padrinhos, pais e formandos — aluguel com ajuste.",
    tint: "bg-ternos",
    itemNoun: ["terno", "ternos"],
    whatsappMessage: "Olá! Gostaria de ver ternos para o casamento (noivo / padrinhos).",
    faq: [
      {
        q: "Vocês vestem o noivo e os padrinhos juntos?",
        a: "Sim! Montamos o grupo com a mesma linha de terno e combinamos gravatas e coletes com a paleta do casamento.",
      },
      {
        q: "O terno é ajustado?",
        a: "Sim. Barra, manga e cintura são ajustadas na prova para o terno cair perfeito.",
      },
    ],
  },
  {
    slug: "debutantes",
    title: "Debutantes",
    shortLabel: "Debutante",
    moment: "Os 15 anos",
    tagline: "Uma noite, mais de um look.",
    description:
      "Vestidos de debutante para a entrada, a valsa e a balada — incluindo modelos 2 em 1 com saia removível.",
    tint: "bg-debutantes",
    itemNoun: ["vestido", "vestidos"],
    whatsappMessage: "Olá! Estou organizando uma festa de 15 anos e gostaria de conhecer os vestidos de debutante.",
    faq: [
      {
        q: "O que é um vestido 2 em 1?",
        a: "É um vestido com saia removível: volumoso para a entrada e a valsa, e curto para curtir a festa.",
      },
      {
        q: "Posso alugar mais de um vestido para a festa?",
        a: "Pode! Temos pacotes para a troca de look (entrada + valsa + balada).",
      },
    ],
  },
  {
    slug: "festa",
    title: "Festa & Madrinhas",
    shortLabel: "Festa",
    moment: "A celebração",
    tagline: "Para madrinhas, mães e convidadas.",
    description: "Vestidos longos e midi para madrinhas, mães dos noivos, formaturas e convidadas.",
    tint: "bg-festa",
    itemNoun: ["vestido", "vestidos"],
    whatsappMessage: "Olá! Gostaria de ver vestidos de festa / madrinha.",
    faq: [
      {
        q: "Vocês atendem grupos de madrinhas?",
        a: "Sim! Separamos uma paleta de cores para o grupo e agendamos o atendimento juntas.",
      },
    ],
  },
  {
    slug: "daminhas",
    title: "Daminhas",
    shortLabel: "Daminha",
    moment: "Infantil",
    tagline: "Pequenas no tamanho, gigantes no encanto.",
    description: "Vestidos de daminha e florista de 1 a 12 anos, combinando com a paleta do casamento.",
    tint: "bg-daminhas",
    itemNoun: ["vestido", "vestidos"],
    whatsappMessage: "Olá! Gostaria de ver vestidos de daminha para o meu casamento.",
    faq: [
      {
        q: "Como sei o tamanho certo para a criança?",
        a: "Usamos a idade como referência, mas sempre confirmamos na prova. Crianças crescem rápido — recomendamos a prova até 30 dias antes.",
      },
      {
        q: "Tem vestido combinando com o da noiva?",
        a: "Sim, temos daminhas em branco, off-white e nas cores das madrinhas.",
      },
    ],
  },
  {
    slug: "pajens",
    title: "Pajens",
    shortLabel: "Pajem",
    moment: "Infantil",
    tagline: "Pequenos cavalheiros, grande entrada.",
    description: "Trajes de pajem de 1 a 12 anos: social completo, suspensório e gravata-borboleta.",
    tint: "bg-pajens",
    itemNoun: ["traje", "trajes"],
    whatsappMessage: "Olá! Gostaria de ver trajes de pajem para o meu casamento.",
    faq: [
      {
        q: "O traje do pajem combina com o do noivo?",
        a: "Podemos montar o pajem como um mini-noivo, com as mesmas cores de gravata e colete.",
      },
    ],
  },
];

export const CATEGORY_SLUGS = categories.map((category) => category.slug);

export const getCategory = (slug) => categories.find((category) => category.slug === slug);

export default categories;

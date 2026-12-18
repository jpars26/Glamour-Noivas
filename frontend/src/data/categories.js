// Metadados de cada categoria ("momento") da Glamour Noivas.
//
// Na Iara essas informações ficavam espalhadas (SEO numa página, cores no
// FabricTag, textos no Hub). Aqui ficam juntas: adicionar uma categoria nova
// é criar o arquivo em data/catalog/ e uma entrada aqui.
//
// O `slug` também é o segmento da URL: /colecoes/<slug>.
// Os campos `seo*` alimentam o título/descrição no Google e o parágrafo
// "Sobre a coleção" no fim da página (lido pelo Google e pelas IAs).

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
    seoTitle: "Vestidos de Noiva em Pouso Alegre (MG)",
    seoDescription:
      "Vestidos de noiva princesa, sereia, evasê e minimalistas na Glamour Noivas, em Pouso Alegre (MG). Prova com hora marcada e ajuste com costureira.",
    seoHeading: "Vestidos de noiva em Pouso Alegre",
    seoText:
      "Procurando vestido de noiva em Pouso Alegre ou no Sul de Minas? Na Glamour Noivas, no centro de Pouso Alegre, você prova vestidos de noiva princesa, sereia, evasê e minimalistas com atendimento com hora marcada. Cada vestido passa por ajuste com a nossa costureira para ficar perfeito no dia do casamento.",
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
    seoTitle: "Ternos para Noivo e Padrinhos em Pouso Alegre (MG)",
    seoDescription:
      "Ternos, smokings e trajes com colete para noivo, padrinhos, pais e formandos em Pouso Alegre (MG). Ajuste na prova e grupo combinando com o casamento.",
    seoHeading: "Ternos para casamento em Pouso Alegre",
    seoText:
      "Precisa de terno para casamento em Pouso Alegre? A Glamour Noivas veste o noivo, os padrinhos e os pais com ternos slim e tradicionais, smokings e trajes com colete, do 44 ao 56. Barra, manga e cintura são ajustadas na prova, e gravatas e coletes podem seguir a paleta do casamento. Também atendemos formaturas.",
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
    seoTitle: "Vestidos de Debutante (15 Anos) em Pouso Alegre (MG)",
    seoDescription:
      "Vestidos de debutante para festa de 15 anos em Pouso Alegre (MG): looks para a entrada, a valsa e a balada, incluindo vestidos 2 em 1 com saia removível.",
    seoHeading: "Vestidos de debutante em Pouso Alegre",
    seoText:
      "Para a festa de 15 anos, a Glamour Noivas tem vestidos de debutante para cada momento da noite: a entrada, a valsa e a balada. Os modelos 2 em 1 têm saia removível, volumosos na entrada e curtos para dançar. Atendemos debutantes de Pouso Alegre e de toda a região do Sul de Minas.",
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
    seoTitle: "Vestidos de Festa e de Madrinha em Pouso Alegre (MG)",
    seoDescription:
      "Vestidos longos e midi para madrinhas, mães dos noivos, formaturas e convidadas em Pouso Alegre (MG). Paleta de cores para grupos de madrinhas.",
    seoHeading: "Vestidos de festa e de madrinha em Pouso Alegre",
    seoText:
      "Vai ser madrinha, mãe dos noivos ou convidada? Na Glamour Noivas, em Pouso Alegre, você encontra vestidos de festa longos e midi em várias cores e modelagens. Para grupos de madrinhas, montamos a paleta do casamento e agendamos o atendimento de todas juntas.",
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
    seoTitle: "Vestidos de Daminha e Florista em Pouso Alegre (MG)",
    seoDescription:
      "Vestidos de daminha e florista de 1 a 12 anos em Pouso Alegre (MG), em branco, off-white e nas cores das madrinhas. Prova e ajuste para crianças.",
    seoHeading: "Vestidos de daminha em Pouso Alegre",
    seoText:
      "Na Glamour Noivas, em Pouso Alegre, as daminhas e floristas de 1 a 12 anos ganham vestidos em branco, off-white e nas cores das madrinhas, combinando com o casamento. Usamos a idade como referência e confirmamos o tamanho na prova, que recomendamos fazer até 30 dias antes da cerimônia.",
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
    seoTitle: "Roupa de Pajem para Casamento em Pouso Alegre (MG)",
    seoDescription:
      "Trajes de pajem de 1 a 12 anos em Pouso Alegre (MG): social completo, colete, suspensório e gravata-borboleta, combinando com o noivo.",
    seoHeading: "Roupa de pajem em Pouso Alegre",
    seoText:
      "Os pajens de 1 a 12 anos também se vestem na Glamour Noivas, em Pouso Alegre: social completo, colete, suspensório e gravata-borboleta. Podemos montar o pajem como um mini-noivo, com as mesmas cores de gravata e colete do noivo e dos padrinhos.",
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

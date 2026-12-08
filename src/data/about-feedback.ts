import { MEMBER_COUNTRIES, PARTICIPANTS, membershipMonth } from './initiative';

export type AboutLink = {
  label: string;
  href: string;
};

export const ABOUT_FEEDBACK = {
  header: {
    title: { en: 'About Caligo', es: 'Acerca de Caligo', pt: 'Sobre a Caligo' },
    intro: {
      en: 'Caligo is a Latin American-led scientific community working to produce 1,000 reference genomes for Neotropical butterflies and moths. Members in the region set priorities and lead the work from sampling and sequencing to analysis and publication.',
      es: 'Caligo es una comunidad científica liderada desde América Latina que trabaja para producir 1.000 genomas de referencia de mariposas y polillas neotropicales. Sus integrantes en la región definen las prioridades y lideran el trabajo, desde el muestreo y la secuenciación hasta el análisis y la publicación.',
      pt: 'A Caligo é uma comunidade científica liderada a partir da América Latina que trabalha para produzir 1.000 genomas de referência de borboletas e mariposas neotropicais. Os membros da região definem as prioridades e lideram o trabalho, da amostragem e sequenciamento à análise e publicação.',
    },
  },
  community: {
    body: {
      en: `As of ${membershipMonth('en')}, Caligo brings together ${PARTICIPANTS.value} members from ${MEMBER_COUNTRIES.latinAmerica} Latin American countries and ${MEMBER_COUNTRIES.outsideRegion} countries outside the region. Members span all career stages.`,
      es: `A ${membershipMonth('es')}, Caligo reúne a ${PARTICIPANTS.value} integrantes de ${MEMBER_COUNTRIES.latinAmerica} países de América Latina y ${MEMBER_COUNTRIES.outsideRegion} países fuera de la región. Sus integrantes se encuentran en todas las etapas profesionales.`,
      pt: `Em ${membershipMonth('pt')}, a Caligo reúne ${PARTICIPANTS.value} membros de ${MEMBER_COUNTRIES.latinAmerica} países da América Latina e ${MEMBER_COUNTRIES.outsideRegion} países fora da região. Os membros abrangem todas as etapas da carreira.`,
    },
  },
  goals: {
    eyebrow: { en: 'What we hope to achieve', es: 'Qué queremos lograr', pt: 'O que esperamos alcançar' },
    heading: {
      en: '1,000 genomes, built in and for Latin America',
      es: '1.000 genomas, producidos en y para América Latina',
      pt: '1.000 genomas, produzidos na e para a América Latina',
    },
    body: [
      {
        en: 'We select species according to regional scientific, cultural, conservation and economic priorities, while representing the major groups of Neotropical butterflies and moths.',
        es: 'Seleccionamos las especies según prioridades científicas, culturales, de conservación y económicas de la región, y buscamos representar los principales grupos de mariposas y polillas neotropicales.',
        pt: 'Selecionamos espécies de acordo com prioridades regionais científicas, culturais, de conservação e econômicas, representando os principais grupos de borboletas e mariposas neotropicais.',
      },
      {
        en: 'Each project is also a chance to teach and learn. The network develops skills in biology, computing, data science, project management, public engagement and leadership, while expanding lasting sequencing infrastructure across Latin America.',
        es: 'Cada proyecto también ofrece una oportunidad para enseñar y aprender. La red desarrolla capacidades en biología, computación, ciencia de datos, gestión de proyectos, comunicación pública y liderazgo, a la vez que amplía una infraestructura de secuenciación duradera en América Latina.',
        pt: 'Cada projeto também é uma oportunidade para ensinar e aprender. A rede desenvolve habilidades em biologia, computação, ciência de dados, gestão de projetos, divulgação científica e liderança, enquanto amplia uma infraestrutura duradoura de sequenciamento na América Latina.',
      },
    ],
  },
  name: {
    heading: { en: 'Why the name Caligo?', es: '¿Por qué el nombre Caligo?', pt: 'Por que o nome Caligo?' },
    body: [
      {
        en: 'Caligo is named after a Neotropical genus of owl butterflies with striking eyespots. Their beauty is easy to see, but most of the genetic history behind it is unknown. In Latin, caligo means mist or darkness. Research led from Latin America can clear some of it.',
        es: 'Caligo toma su nombre de un género neotropical de mariposas búho con llamativos ocelos. Su belleza salta a la vista, pero casi toda la historia genética que la originó se desconoce. En latín, caligo significa niebla u oscuridad. La investigación liderada desde América Latina puede despejar parte de ella.',
        pt: 'Caligo recebe o nome de um gênero neotropical de borboletas-coruja com ocelos marcantes. Sua beleza é fácil de ver, mas grande parte da história genética por trás dela ainda é desconhecida. Em latim, caligo significa névoa ou escuridão. A pesquisa liderada a partir da América Latina pode dissipar parte dela.',
      },
    ],
    etymologySource: {
      label: { en: 'Latin definition', es: 'Definición en latín', pt: 'Definição em latim' },
      href: 'https://logeion.uchicago.edu/morpho/caligo',
    },
  },
  principles: {
    eyebrow: { en: 'How we work', es: 'Cómo trabajamos', pt: 'Como trabalhamos' },
    heading: { en: 'Principles that guide Caligo', es: 'Principios que guían a Caligo', pt: 'Princípios que guiam a Caligo' },
  },
  network: {
    eyebrow: { en: 'The network', es: 'La red', pt: 'A rede' },
    heading: { en: 'The Caligo network', es: 'La red Caligo', pt: 'A rede Caligo' },
    leadershipHeading: { en: 'Leadership team', es: 'Equipo de liderazgo', pt: 'Equipe de liderança' },
    leadershipLink: { en: 'Meet the leadership team', es: 'Conoce al equipo de liderazgo', pt: 'Conheça a equipe de liderança' },
    leadershipIntro: {
      en: 'Eight researchers from institutions in Latin America and Europe coordinate the community.',
      es: 'Ocho investigadores de instituciones de América Latina y Europa coordinan la comunidad.',
      pt: 'Oito pesquisadores de instituições da América Latina e da Europa coordenam a comunidade.',
    },
    facilitiesHeading: { en: 'Sequencing facilities', es: 'Centros de secuenciación', pt: 'Centros de sequenciamento' },
    relationshipsHeading: { en: 'Related sequencing networks', es: 'Redes de secuenciación relacionadas', pt: 'Redes de sequenciamento relacionadas' },
    relationships: {
      beforeEarth: {
        en: 'Caligo is engaged with EBP Latin America, the regional initiative of the ',
        es: 'Caligo participa en EBP Latin America, la iniciativa regional del ',
        pt: 'A Caligo participa da EBP Latin America, iniciativa regional do ',
      },
      betweenEarthAndGeno: {
        en: ', and with ',
        es: ', y en ',
        pt: ', e da ',
      },
      afterGeno: {
        en: ', a network studying genomic diversity across Neotropical organisms. Some Caligo members also contribute to the European Lepidoptera initiatives ',
        es: ', una red que estudia la diversidad genómica de organismos neotropicales. Algunos integrantes de Caligo también participan en las iniciativas europeas de genómica de lepidópteros ',
        pt: ', uma rede que estuda a diversidade genômica de organismos neotropicais. Alguns membros da Caligo também contribuem para as iniciativas europeias de lepidópteros ',
      },
      betweenEuropean: { en: ' and ', es: ' y ', pt: ' e ' },
      end: { en: '.', es: '.', pt: '.' },
    },
  },
} as const satisfies Record<string, unknown>;

export const ABOUT_LINKS = {
  earthBioGenome: { label: 'Earth BioGenome Project', href: 'https://www.earthbiogenome.org/' },
  genoTropics: { label: 'GenoTropics', href: 'https://www.genotropics.org/' },
  projectPsyche: { label: 'Project Psyche', href: 'https://www.projectpsyche.org/' },
  lepEu: { label: 'LepEU', href: 'https://lepeu.github.io/' },
} as const satisfies Record<string, AboutLink>;

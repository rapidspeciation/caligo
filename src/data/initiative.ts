/**
 * src/data/initiative.ts — Canonical data module for Caligo initiative material.
 *
 * All factual content transcribed from:
 *   context/plan-mejora/01_INVENTARIO_MATERIAL_NICOL.md (sections A–N)
 * No names, affiliations, dates or counts are invented; if doc 01 does not
 * document it, it is omitted.
 *
 * consumers should import from './initiative'; './content' remains the raw store.
 */
import type { Locale } from '../i18n/config';
import { FACILITIES as _FACILITIES } from './content';
import { MEMBER_COUNTRY_LIST } from './members';

export type Bilingual = Record<Locale, string>;

/* ---------- Re-exports — content.ts remains the raw store ---------- */
export {
  OBJECTIVES,
  PRINCIPLES,
  TIERS,
  PROJECTS,
  FACILITIES,
  LINKS,
  LAST_REVIEWED,
  pick,
  italicizeSpecies,
} from './content';
export type { Project, Facility } from './content';

/* ---------- Initiative leaders ---------- */
export type Person = {
  name: string;
  photo: {
    path: string;
    width: number;
    height: number;
    alt: Bilingual;
    source: {
      label: Bilingual;
      href: string;
    };
  };
  role: Bilingual;
  bio: Bilingual;
  affiliation: string;
  regionalTies: Bilingual;
  source: {
    label: Bilingual;
    href: string;
  };
};

/**
 * Leadership names and regional connections follow the initiative leadership
 * slide supplied in July 2026. Affiliations and research summaries were checked
 * against official institutional profiles and research-group pages in July 2026.
 */
export const LEADERS: Person[] = [
  {
    name: 'Caroline Bacquet',
    photo: {
      path: 'media/people/caroline-bacquet-caligo.jpg',
      width: 480,
      height: 475,
      alt: { en: 'Portrait of Caroline Bacquet.', es: 'Retrato de Caroline Bacquet.', pt: 'Retrato de Caroline Bacquet.' },
      source: {
        label: { en: 'Photo supplied by Caligo', es: 'Foto proporcionada por Caligo', pt: 'Foto fornecida pela Caligo' },
        href: 'https://docs.google.com/presentation/d/11_jUsbEc9hDb45DSBlSCiLov8dTWd3_o/edit',
      },
    },
    role: {
      en: 'Butterfly ecology and environmental response',
      es: 'Ecología de mariposas y respuesta ambiental',
      pt: 'Ecologia de borboletas e resposta ambiental',
    },
    bio: {
      en: 'At Ikiam’s Scientific Insectary, Caroline studies the genetics, molecular evolution and behaviour of Amazonian Lepidoptera, including their responses to environmental change.',
      es: 'En el Insectario Científico de Ikiam, Caroline estudia la genética, la evolución molecular y el comportamiento de los lepidópteros amazónicos, incluidas sus respuestas al cambio ambiental.',
      pt: 'No Insetário Científico da Ikiam, Caroline estuda a genética, a evolução molecular e o comportamento de lepidópteros amazônicos, incluindo suas respostas às mudanças ambientais.',
    },
    affiliation: 'Universidad Regional Amazónica Ikiam',
    regionalTies: { en: 'Ecuador', es: 'Ecuador', pt: 'Equador' },
    source: {
      label: { en: 'Profile at Ikiam', es: 'Perfil en Ikiam', pt: 'Perfil na Ikiam' },
      href: 'https://pure.ikiam.edu.ec/en/persons/caroline-bacquet-p%C3%A9rez/',
    },
  },
  {
    name: 'Gyanpriya Maharaj',
    photo: {
      path: 'media/people/gyanpriya-maharaj-caligo.jpg',
      width: 365,
      height: 547,
      alt: { en: 'Portrait of Gyanpriya Maharaj.', es: 'Retrato de Gyanpriya Maharaj.', pt: 'Retrato de Gyanpriya Maharaj.' },
      source: {
        label: { en: 'Photo supplied by Caligo', es: 'Foto proporcionada por Caligo', pt: 'Foto fornecida pela Caligo' },
        href: 'https://docs.google.com/presentation/d/11_jUsbEc9hDb45DSBlSCiLov8dTWd3_o/edit',
      },
    },
    role: {
      en: 'Butterfly ecology and biodiversity monitoring',
      es: 'Ecología de mariposas y monitoreo de biodiversidad',
      pt: 'Ecologia de borboletas e monitoramento da biodiversidade',
    },
    bio: {
      en: 'Gyanpriya studies the diversity, genetics, physiology, ecology and behaviour of Neotropical butterflies, alongside broader work in entomology and insect monitoring.',
      es: 'Gyanpriya estudia la diversidad, la genética, la fisiología, la ecología y el comportamiento de las mariposas neotropicales, además de otros temas de entomología y monitoreo de insectos.',
      pt: 'Gyanpriya estuda a diversidade, a genética, a fisiologia, a ecologia e o comportamento de borboletas neotropicais, além de atuar de forma mais ampla em entomologia e monitoramento de insetos.',
    },
    affiliation: 'University of Guyana',
    regionalTies: { en: 'Guyana', es: 'Guyana', pt: 'Guiana' },
    source: {
      label: { en: 'University of Guyana profile', es: 'Perfil en la Universidad de Guyana', pt: 'Perfil na Universidade da Guiana' },
      href: 'https://expertguide.uog.edu.gy/dr-gyanpriya-maharaj',
    },
  },
  {
    name: 'Carmen Barragán',
    photo: {
      path: 'media/people/carmen-barragan-caligo.webp',
      width: 166,
      height: 156,
      alt: { en: 'Portrait of Carmen Barragán.', es: 'Retrato de Carmen Barragán.', pt: 'Retrato de Carmen Barragán.' },
      source: {
        label: { en: 'Photo supplied by Caligo', es: 'Foto proporcionada por Caligo', pt: 'Foto fornecida pela Caligo' },
        href: 'https://docs.google.com/presentation/d/11_jUsbEc9hDb45DSBlSCiLov8dTWd3_o/edit',
      },
    },
    role: {
      en: 'Conservation and population genetics',
      es: 'Genética de la conservación y de poblaciones',
      pt: 'Genética da conservação e de populações',
    },
    bio: {
      en: 'Carmen combines molecular ecology and conservation genetics to study Neotropical species, population history and biodiversity conservation.',
      es: 'Carmen combina la ecología molecular y la genética de la conservación para estudiar especies neotropicales, historia poblacional y conservación de la biodiversidad.',
      pt: 'Carmen combina ecologia molecular e genética da conservação para estudar espécies neotropicais, história populacional e conservação da biodiversidade.',
    },
    affiliation: 'Universidade Federal de Goiás',
    regionalTies: { en: 'Brazil / Colombia', es: 'Brasil / Colombia', pt: 'Brasil / Colômbia' },
    source: {
      label: { en: 'PUC Goiás research feature', es: 'Nota de investigación de PUC Goiás', pt: 'Matéria de pesquisa da PUC Goiás' },
      href: 'https://www.pucgoias.edu.br/noticias/coleta-de-dados-genomicos-em-especies-do-cerrado-impulsiona-pesquisa-coordenada-pela-puc/',
    },
  },
  {
    name: 'Carlos Arias',
    photo: {
      path: 'media/people/carlos-arias-caligo.jpg',
      width: 480,
      height: 480,
      alt: { en: 'Portrait of Carlos Arias.', es: 'Retrato de Carlos Arias.', pt: 'Retrato de Carlos Arias.' },
      source: {
        label: { en: 'Photo supplied by Caligo', es: 'Foto proporcionada por Caligo', pt: 'Foto fornecida pela Caligo' },
        href: 'https://docs.google.com/presentation/d/11_jUsbEc9hDb45DSBlSCiLov8dTWd3_o/edit',
      },
    },
    role: {
      en: 'Evolutionary genomics and speciation',
      es: 'Genómica evolutiva y especiación',
      pt: 'Genômica evolutiva e especiação',
    },
    bio: {
      en: 'Carlos studies how species form and what limits their divergence, using computational methods and Heliconius butterflies.',
      es: 'Carlos estudia cómo se forman las especies y qué limita su divergencia, con métodos computacionales y mariposas Heliconius.',
      pt: 'Carlos estuda como as espécies se formam e o que limita sua divergência, usando métodos computacionais e borboletas Heliconius.',
    },
    affiliation: 'Smithsonian Tropical Research Institute',
    regionalTies: { en: 'Panama', es: 'Panamá', pt: 'Panamá' },
    source: {
      label: { en: 'Smithsonian team profile', es: 'Perfil del equipo Smithsonian', pt: 'Perfil da equipe Smithsonian' },
      href: 'https://striresearch.si.edu/gamboa-heliconius/research/team/',
    },
  },
  {
    name: 'Nicol Rueda',
    photo: {
      path: 'media/people/nicol-rueda-caligo.jpg',
      width: 480,
      height: 556,
      alt: { en: 'Portrait of Nicol Rueda.', es: 'Retrato de Nicol Rueda.', pt: 'Retrato de Nicol Rueda.' },
      source: {
        label: { en: 'Photo supplied by Caligo', es: 'Foto proporcionada por Caligo', pt: 'Foto fornecida pela Caligo' },
        href: 'https://docs.google.com/presentation/d/11_jUsbEc9hDb45DSBlSCiLov8dTWd3_o/edit',
      },
    },
    role: { en: 'Chromosome evolution', es: 'Evolución cromosómica', pt: 'Evolução cromossômica' },
    bio: {
      en: 'Nicol studies chromosome structure and sex chromosome-autosome fusions in Heliconius, using reference genomes to investigate Lepidoptera evolution.',
      es: 'Nicol estudia la estructura cromosómica y las fusiones entre cromosomas sexuales y autosomas en Heliconius, y usa genomas de referencia para investigar la evolución de los lepidópteros.',
      pt: 'Nicol estuda a estrutura cromossômica e as fusões entre cromossomos sexuais e autossomos em Heliconius, usando genomas de referência para investigar a evolução dos lepidópteros.',
    },
    affiliation: 'Wellcome Sanger Institute',
    regionalTies: { en: 'Colombia / United Kingdom', es: 'Colombia / Reino Unido', pt: 'Colômbia / Reino Unido' },
    source: {
      label: { en: 'Profile at Sanger', es: 'Perfil en Sanger', pt: 'Perfil no Sanger' },
      href: 'https://www.sanger.ac.uk/person/rueda-nicol/',
    },
  },
  {
    name: 'Joana Meier',
    photo: {
      path: 'media/people/joana-meier-caligo.jpg',
      width: 447,
      height: 447,
      alt: { en: 'Portrait of Joana Meier.', es: 'Retrato de Joana Meier.', pt: 'Retrato de Joana Meier.' },
      source: {
        label: { en: 'Photo supplied by Caligo', es: 'Foto proporcionada por Caligo', pt: 'Foto fornecida pela Caligo' },
        href: 'https://docs.google.com/presentation/d/11_jUsbEc9hDb45DSBlSCiLov8dTWd3_o/edit',
      },
    },
    role: {
      en: 'Speciation and comparative genomics',
      es: 'Especiación y genómica comparativa',
      pt: 'Especiação e genômica comparativa',
    },
    bio: {
      en: 'Joana works on speciation and evolutionary genomics, studying how interbreeding and chromosomal rearrangements contribute to rapid adaptation and the formation of new species.',
      es: 'Joana trabaja en especiación y genómica evolutiva, y estudia cómo la hibridación y los reordenamientos cromosómicos contribuyen a la adaptación rápida y la formación de nuevas especies.',
      pt: 'Joana trabalha com especiação e genômica evolutiva, estudando como a hibridização e os rearranjos cromossômicos contribuem para a adaptação rápida e a formação de novas espécies.',
    },
    affiliation: 'Wellcome Sanger Institute',
    regionalTies: { en: 'Ecuador / Peru / United Kingdom', es: 'Ecuador / Perú / Reino Unido', pt: 'Equador / Peru / Reino Unido' },
    source: {
      label: { en: 'Profile at Sanger', es: 'Perfil en Sanger', pt: 'Perfil no Sanger' },
      href: 'https://www.sanger.ac.uk/person/meier-joana/',
    },
  },
  {
    name: 'Vicencio Oostra',
    photo: {
      path: 'media/people/vicencio-oostra-caligo.jpg',
      width: 300,
      height: 300,
      alt: { en: 'Portrait of Vicencio Oostra.', es: 'Retrato de Vicencio Oostra.', pt: 'Retrato de Vicencio Oostra.' },
      source: {
        label: { en: 'Photo supplied by Caligo', es: 'Foto proporcionada por Caligo', pt: 'Foto fornecida pela Caligo' },
        href: 'https://docs.google.com/presentation/d/11_jUsbEc9hDb45DSBlSCiLov8dTWd3_o/edit',
      },
    },
    role: {
      en: 'Tropical adaptation and genome resources',
      es: 'Adaptación tropical y recursos genómicos',
      pt: 'Adaptação tropical e recursos genômicos',
    },
    bio: {
      en: 'Vicencio combines development, genomics, evolutionary biology and ecology to study how tropical butterflies adapt to environmental change.',
      es: 'Vicencio combina desarrollo, genómica, biología evolutiva y ecología para estudiar cómo las mariposas tropicales se adaptan al cambio ambiental.',
      pt: 'Vicencio combina desenvolvimento, genômica, biologia evolutiva e ecologia para estudar como borboletas tropicais se adaptam às mudanças ambientais.',
    },
    affiliation: 'Queen Mary University of London',
    regionalTies: { en: 'Colombia / United Kingdom', es: 'Colombia / Reino Unido', pt: 'Colômbia / Reino Unido' },
    source: {
      label: { en: 'Profile at Queen Mary', es: 'Perfil en Queen Mary', pt: 'Perfil na Queen Mary' },
      href: 'https://www.seresearch.qmul.ac.uk/cefg/people/voostra/',
    },
  },
  {
    name: 'Geoff Gallice',
    photo: {
      path: 'media/people/geoff-gallice-caligo.jpg',
      width: 480,
      height: 422,
      alt: { en: 'Portrait of Geoff Gallice.', es: 'Retrato de Geoff Gallice.', pt: 'Retrato de Geoff Gallice.' },
      source: {
        label: { en: 'Photo supplied by Caligo', es: 'Foto proporcionada por Caligo', pt: 'Foto fornecida pela Caligo' },
        href: 'https://docs.google.com/presentation/d/11_jUsbEc9hDb45DSBlSCiLov8dTWd3_o/edit',
      },
    },
    role: {
      en: 'Amazonian entomology and conservation',
      es: 'Entomología y conservación amazónicas',
      pt: 'Entomologia e conservação amazônicas',
    },
    bio: {
      en: 'Geoff studies the taxonomy, systematics, ecology and conservation of Amazonian insects. He also teaches and supervises research on sustainable biodiversity management in Peru.',
      es: 'Geoff estudia la taxonomía, la sistemática, la ecología y la conservación de insectos amazónicos. También enseña y supervisa investigaciones sobre el manejo sostenible de la biodiversidad en Perú.',
      pt: 'Geoff estuda a taxonomia, a sistemática, a ecologia e a conservação de insetos amazônicos. Ele também ensina e orienta pesquisas sobre o manejo sustentável da biodiversidade no Peru.',
    },
    affiliation: 'Pontificia Universidad Católica del Perú / Alianza para una Amazonía Sostenible',
    regionalTies: { en: 'Peru / United States', es: 'Perú / Estados Unidos', pt: 'Peru / Estados Unidos' },
    source: {
      label: { en: 'Profile at PUCP', es: 'Perfil en la PUCP', pt: 'Perfil na PUCP' },
      href: 'https://www.pucp.edu.pe/profesor/geoffrey-gallice-',
    },
  },
];

/* ---------- Network size (doc 01 §J1) ---------- */
export type NetworkMetric = { value: number; asOf: string };

/**
 * Membership size and geography from the registration survey shared by Nicol
 * Rueda on 3 November 2026 (123 responses; see `./members`). Country counts
 * are derived from MEMBER_COUNTRY_LIST: a country with `lonLat` lies inside
 * the map's Latin American frame, one without lies outside the region.
 */
export const MEMBER_COUNTRIES = {
  latinAmerica: MEMBER_COUNTRY_LIST.filter((c) => c.lonLat).length,
  outsideRegion: MEMBER_COUNTRY_LIST.filter((c) => !c.lonLat).length,
} as const;

export const PARTICIPANTS: NetworkMetric = { value: 123, asOf: '2026-11' };

/** "November 2026" / "noviembre de 2026", from PARTICIPANTS.asOf. */
export function membershipMonth(locale: Locale): string {
  return new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(`${PARTICIPANTS.asOf}-01T12:00:00Z`));
}

/* ---------- Events with dates (doc 01 §L1, §L2) ---------- */
export type InitiativeEvent = {
  id: string;
  name: Bilingual;
  dates: Bilingual;
  location: Bilingual;
  summary: Bilingual;
  /** [longitude, latitude] of the host city, used on the network map. */
  lonLat: readonly [number, number];
  /** First and last day (ISO), for the "3 months ago" chips. */
  start: string;
  end: string;
};

export const EVENTS: InitiativeEvent[] = [
  {
    id: 'bogota-2026',
    name: {
      en: 'Bogotá sequencing workshop',
      es: 'Taller de secuenciación en Bogotá',
      pt: 'Oficina de sequenciamento em Bogotá',
    },
    dates: {
      en: '20–23 July 2026',
      es: 'Del 20 al 23 de julio de 2026',
      pt: '20 a 23 de julho de 2026',
    },
    location: {
      en: 'Bogotá, Colombia',
      es: 'Bogotá, Colombia',
      pt: 'Bogotá, Colômbia',
    },
    lonLat: [-74.07, 4.62],
    start: '2026-07-20',
    end: '2026-07-23',
    summary: {
      en: 'The network’s first activity in Latin America, with the Red Colombiana de Genómica. Eight Heliconius species were sequenced during the workshop.',
      es: 'La primera actividad de la red en América Latina, con la Red Colombiana de Genómica. Durante el taller se secuenciaron ocho especies de Heliconius.',
      pt: 'A primeira atividade da rede na América Latina, com a Red Colombiana de Genómica. Oito espécies de Heliconius foram sequenciadas durante a oficina.',
    },
  },
  {
    // Joana Meier's flyer, 21 November 2026 (see ./hackathon.ts).
    id: 'campinas-2027',
    name: {
      en: 'Genome Assembly & Curation Hackathon',
      es: 'Hackatón de Ensamblaje y Curación de Genomas',
      pt: 'Hackathon de Montagem e Curadoria de Genomas',
    },
    dates: {
      en: '5–9 April 2027',
      es: 'Del 5 al 9 de abril de 2027',
      pt: '5 a 9 de abril de 2027',
    },
    location: {
      en: 'UNICAMP, Campinas, Brazil',
      es: 'UNICAMP, Campinas, Brasil',
      pt: 'UNICAMP, Campinas, Brasil',
    },
    lonLat: [-47.06, -22.91],
    start: '2027-04-05',
    end: '2027-04-09',
    summary: {
      en: 'In person or online: researchers from Latin America and the Caribbean, with or without experience, assemble and curate Caligo’s Oxford Nanopore data into our first Lepidoptera reference genomes.',
      es: 'Presencial o virtual: investigadores de América Latina y el Caribe, con o sin experiencia previa, ensamblan y curan los datos de Oxford Nanopore de Caligo para obtener nuestros primeros genomas de referencia de lepidópteros.',
      pt: 'Presencial ou online: pesquisadores da América Latina e do Caribe, com ou sem experiência, montam e fazem a curadoria dos dados Oxford Nanopore da Caligo para gerar nossos primeiros genomas de referência de lepidópteros.',
    },
  },
];

/* ---------- Language policy (doc 01 §H10) ---------- */
/** DOC L69; PRES L81 — English and Spanish official; Portuguese informal in meetings. */
/* ---------- Derived aggregates — principle 4: never hardcoded ---------- */
/**
 * Derive facility and country counts from the FACILITIES data array at call time.
 * Never hardcode these numbers — derive from data so build-time tripwires stay green.
 */
export function facilityStats(): { facilities: number; countries: number } {
  const countries = new Set(_FACILITIES.map((f) => f.country.en));
  return { facilities: _FACILITIES.length, countries: countries.size };
}

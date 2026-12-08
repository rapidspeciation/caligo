import type { Locale } from '../i18n';

type BilingualText = Record<Locale, string>;

interface PublicationExample {
  readonly title: string;
  readonly url: string;
  readonly citation: string;
  readonly figure: {
    readonly src: string;
    readonly width: number;
    readonly height: number;
    readonly alt: BilingualText;
    readonly caption: BilingualText;
    readonly licence: string;
    readonly licenceUrl: string;
    readonly changes?: BilingualText;
  };
}

interface ScienceFeedbackContent {
  readonly pageTitle: string;
  readonly pageIntro: string;
  readonly reference: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly body: readonly string[];
    readonly goalHeading: string;
    readonly goalBody: string;
    readonly standardsLink: string;
  };
  readonly analysis: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly body: readonly string[];
    readonly projectsLink: string;
  };
  readonly publications: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly intro: string;
    readonly figureLabel: string;
  };
  readonly evidence: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly intro: string;
  };
  readonly ethics: {
    readonly heading: string;
    readonly body: readonly string[];
    /** Only the requirements the paragraphs above already name. */
    readonly checklistHeading: string;
    readonly checklist: readonly string[];
  };
}

export const scienceFeedback: Record<Locale, ScienceFeedbackContent> = {
  en: {
    pageTitle: 'Reference genomes',
    pageIntro: 'A shared scientific resource for understanding and conserving Neotropical butterflies and moths.',
    reference: {
      eyebrow: 'The shared resource',
      heading: 'What is a reference genome?',
      body: [
        'A reference genome is the assembled DNA sequence of one individual, used as the standard for its species. It supports research in conservation, ecology, evolution, taxonomy, behaviour, agriculture and forestry.',
        'Researchers can compare it with other species to see how genes and chromosomes have changed. They can also align lower-cost short-read data from many individuals to the reference, then study relationships, population size and connectivity, natural selection and gene exchange.',
      ],
      goalHeading: 'species at chromosome scale',
      goalBody: 'Caligo aims to generate 1,000 reference genomes of Neotropical butterflies and moths in and for Latin America.',
      standardsLink: 'EBP assembly standards',
    },
    analysis: {
      eyebrow: 'Analysis and training',
      heading: 'Learn by analysing together',
      body: [
        'Caligo will analyse these genomes together, so each dataset is also a chance to train. Courses and learning materials come with hands-on work that pairs experienced genomicists with researchers learning new skills.',
        'This starts with the first pilot projects. To take part, contact the project leads.',
      ],
      projectsLink: 'Explore the proposed pilot projects',
    },
    publications: {
      eyebrow: 'Published examples',
      heading: 'What Neotropical genomes already reveal',
      intro: 'These studies show how reference genomes and population data can uncover chromosome change, rapid radiations and hybrid origins.',
      figureLabel: 'Published figure',
    },
    evidence: {
      eyebrow: 'Questions for Caligo',
      heading: 'From published evidence to new questions',
      intro: 'Four published findings lead into Caligo’s proposed pilot projects and show what new samples or genomic data could reveal next.',
    },
    ethics: {
      heading: 'Planning responsible sampling',
      body: [
        'Sampling plans need permits, specimen records, agreements on how research results, training and other benefits will be shared, and a plan for managing data.',
        'Requirements differ among countries, and sequencing or exporting samples may require additional permits. Sampling on Indigenous Peoples’ lands requires their consent. Caligo will only support sampling with strong involvement from local researchers.',
      ],
      checklistHeading: 'What a sampling plan needs',
      checklist: [
        'Permits',
        'Specimen records',
        'Agreements on sharing results, training and other benefits',
        'A data management plan',
        'Any additional permits to sequence or export samples',
        'Consent of Indigenous Peoples to sample on their lands',
        'Strong involvement from local researchers',
      ],
    },
  },
  es: {
    pageTitle: 'Genomas de referencia',
    pageIntro: 'Un recurso científico compartido para comprender y conservar las mariposas y polillas neotropicales.',
    reference: {
      eyebrow: 'El recurso compartido',
      heading: '¿Qué es un genoma de referencia?',
      body: [
        'Un genoma de referencia es la secuencia de ADN ensamblada de un individuo, que sirve de patrón para su especie. Se usa en investigación sobre conservación, ecología, evolución, taxonomía, comportamiento, agricultura y silvicultura.',
        'Se puede comparar con los genomas de otras especies para estudiar cambios en sus genes y cromosomas. También permite alinear datos de lecturas cortas, más económicos, de muchos individuos y analizar parentesco, tamaño y conectividad de las poblaciones, selección natural e intercambio genético.',
      ],
      goalHeading: 'especies a escala cromosómica',
      goalBody: 'Caligo busca generar 1.000 genomas de referencia de mariposas y polillas neotropicales en y para América Latina.',
      standardsLink: 'Estándares de ensamblaje del EBP',
    },
    analysis: {
      eyebrow: 'Análisis y formación',
      heading: 'Aprender mientras analizamos juntos',
      body: [
        'Caligo analizará estos genomas en conjunto, así que cada conjunto de datos servirá también para formar. Los cursos y materiales se combinarán con trabajo práctico que reúne a especialistas en genómica con investigadores que quieren aprender.',
        'El trabajo empieza con los primeros proyectos piloto. Para participar, escribe a quienes lideran cada proyecto.',
      ],
      projectsLink: 'Explora los proyectos piloto propuestos',
    },
    publications: {
      eyebrow: 'Ejemplos publicados',
      heading: 'Lo que ya revelan los genomas neotropicales',
      intro: 'Estos estudios muestran cómo los genomas de referencia y los datos poblacionales revelan cambios cromosómicos, radiaciones rápidas y orígenes híbridos.',
      figureLabel: 'Figura publicada',
    },
    evidence: {
      eyebrow: 'Preguntas para Caligo',
      heading: 'De la evidencia publicada a nuevas preguntas',
      intro: 'Cuatro hallazgos publicados conducen a los proyectos piloto propuestos por Caligo y muestran lo que podrían revelar nuevas muestras o datos genómicos.',
    },
    ethics: {
      heading: 'Planificar un muestreo responsable',
      body: [
        'Los planes de muestreo necesitan permisos, registros de los ejemplares, acuerdos sobre cómo compartir los resultados, la formación y otros beneficios, además de un plan para gestionar los datos.',
        'Los requisitos varían entre países, y secuenciar o exportar muestras puede exigir permisos adicionales. El muestreo en tierras de pueblos indígenas requiere su consentimiento. Caligo solo apoyará muestreos con una participación sólida de investigadores locales.',
      ],
      checklistHeading: 'Qué necesita un plan de muestreo',
      checklist: [
        'Permisos',
        'Registros de los ejemplares',
        'Acuerdos para compartir resultados, formación y otros beneficios',
        'Un plan de gestión de datos',
        'Permisos adicionales para secuenciar o exportar muestras, si se exigen',
        'Consentimiento de los pueblos indígenas para muestrear en sus tierras',
        'Participación sólida de investigadores locales',
      ],
    },
  },
  pt: {
    pageTitle: 'Genomas de referência',
    pageIntro: 'Um recurso científico compartilhado para compreender e conservar borboletas e mariposas neotropicais.',
    reference: {
      eyebrow: 'O recurso compartilhado',
      heading: 'O que é um genoma de referência?',
      body: [
        'Um genoma de referência é a sequência de DNA montada de um indivíduo, usada como padrão para a sua espécie. Ele apoia pesquisas em conservação, ecologia, evolução, taxonomia, comportamento, agricultura e silvicultura.',
        'Pesquisadores podem compará-lo com outras espécies para ver como genes e cromossomos mudaram. Também podem alinhar dados de leituras curtas, mais econômicos, de muitos indivíduos à referência para estudar parentesco, tamanho e conectividade populacional, seleção natural e troca gênica.',
      ],
      goalHeading: 'espécies em escala cromossômica',
      goalBody: 'A Caligo busca gerar 1.000 genomas de referência de borboletas e mariposas neotropicais na e para a América Latina.',
      standardsLink: 'Padrões de montagem do EBP',
    },
    analysis: {
      eyebrow: 'Análise e treinamento',
      heading: 'Aprender analisando juntos',
      body: [
        'A Caligo analisará esses genomas em conjunto, de modo que cada conjunto de dados também seja uma oportunidade de treinamento. Cursos e materiais didáticos acompanham o trabalho prático que reúne especialistas em genômica e pesquisadores em formação.',
        'Isso começa com os primeiros projetos piloto. Para participar, entre em contato com os líderes dos projetos.',
      ],
      projectsLink: 'Explore os projetos piloto propostos',
    },
    publications: {
      eyebrow: 'Exemplos publicados',
      heading: 'O que os genomas neotropicais já revelam',
      intro: 'Estes estudos mostram como genomas de referência e dados populacionais podem revelar mudanças cromossômicas, radiações rápidas e origens híbridas.',
      figureLabel: 'Figura publicada',
    },
    evidence: {
      eyebrow: 'Perguntas para a Caligo',
      heading: 'Da evidência publicada a novas perguntas',
      intro: 'Quatro descobertas publicadas conduzem aos projetos piloto propostos pela Caligo e mostram o que novas amostras ou dados genômicos podem revelar a seguir.',
    },
    ethics: {
      heading: 'Planejando uma amostragem responsável',
      body: [
        'Os planos de amostragem precisam de autorizações, registros de espécimes, acordos sobre como resultados de pesquisa, treinamento e outros benefícios serão compartilhados, além de um plano de gestão de dados.',
        'Os requisitos variam entre os países, e sequenciar ou exportar amostras pode exigir autorizações adicionais. A amostragem em terras de povos indígenas exige o consentimento deles. A Caligo só apoiará amostragens com forte participação de pesquisadores locais.',
      ],
      checklistHeading: 'O que um plano de amostragem precisa',
      checklist: [
        'Autorizações',
        'Registros de espécimes',
        'Acordos sobre o compartilhamento de resultados, treinamento e outros benefícios',
        'Um plano de gestão de dados',
        'Autorizações adicionais para sequenciar ou exportar amostras, quando exigidas',
        'Consentimento dos povos indígenas para amostrar em suas terras',
        'Forte participação de pesquisadores locais',
      ],
    },
  },
};

export const publicationExamples: readonly PublicationExample[] = [
  {
    title: 'Genomic evidence reveals three W-autosome fusions in Heliconius butterflies',
    url: 'https://doi.org/10.1371/journal.pgen.1011318',
    citation: 'Rueda-M et al. 2024 · PLOS Genetics',
    figure: {
      src: 'media/figures-published/rueda-2024-fig1-chromosome-counts.jpg',
      width: 1600,
      height: 1187,
      alt: {
        en: 'A phylogeny of Heliconius butterflies beside chromosome counts, distribution maps and wing photographs.',
        es: 'Una filogenia de mariposas Heliconius junto a conteos cromosómicos, mapas de distribución y fotografías de alas.',
        pt: 'Uma filogenia de borboletas Heliconius ao lado de contagens cromossômicas, mapas de distribuição e fotografias de asas.',
      },
      caption: {
        en: 'Chromosome counts and three inferred fusions between the female-specific W chromosome and autosomes.',
        es: 'Conteos cromosómicos y tres fusiones inferidas entre el cromosoma W, específico de las hembras, y autosomas.',
        pt: 'Contagens cromossômicas e três fusões inferidas entre o cromossomo W, específico das fêmeas, e autossomos.',
      },
      licence: 'CC0 1.0',
      licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
  },
  {
    title: 'Genomics of Neotropical biodiversity indicators: Two butterfly radiations with rampant chromosomal rearrangements and hybridization',
    url: 'https://doi.org/10.1073/pnas.2410939122',
    citation: 'van der Heijden et al. 2025 · PNAS · Fig. 2',
    figure: {
      src: 'media/figures-published/van-der-heijden-2025-fig2-radiations.jpg',
      width: 1200,
      height: 1467,
      alt: {
        en: 'Time-calibrated phylogenies of Mechanitis and Melinaea butterflies with wing patterns, hybridisation arrows, chromosome counts, maps and elevation ranges.',
        es: 'Filogenias calibradas en el tiempo de mariposas Mechanitis y Melinaea con patrones alares, flechas de hibridación, conteos cromosómicos, mapas y rangos de elevación.',
        pt: 'Filogenias calibradas no tempo de borboletas Mechanitis e Melinaea com padrões alares, setas de hibridização, contagens cromossômicas, mapas e faixas de altitude.',
      },
      caption: {
        en: 'Two rapid radiations viewed through evolutionary relationships, geography, chromosome number and evidence of hybridisation.',
        es: 'Dos radiaciones rápidas vistas a través de sus relaciones evolutivas, geografía, número de cromosomas y evidencia de hibridación.',
        pt: 'Duas radiações rápidas vistas por meio de relações evolutivas, geografia, número de cromossomos e evidências de hibridização.',
      },
      licence: 'CC BY 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
      changes: {
        en: 'Resized and re-encoded from the PMC-hosted figure.',
        es: 'Redimensionada y recodificada a partir de la figura alojada en PMC.',
        pt: 'Redimensionada e recodificada a partir da figura hospedada no PMC.',
      },
    },
  },
  {
    title: 'Hybrid speciation driven by multilocus introgression of ecological traits',
    url: 'https://doi.org/10.1038/s41586-024-07263-w',
    citation: 'Rosser et al. 2024 · Nature · Fig. 1e',
    figure: {
      src: 'media/figures-published/rosser-2024-fig1e-hybrid-origin.png',
      width: 900,
      height: 764,
      alt: {
        en: 'An evolutionary tree showing Heliconius elevatus arising mainly from H. pardalinus, with a smaller genomic contribution from H. melpomene.',
        es: 'Un árbol evolutivo que muestra el origen de Heliconius elevatus principalmente desde H. pardalinus, con una contribución genómica menor de H. melpomene.',
        pt: 'Uma árvore evolutiva mostrando Heliconius elevatus originando-se principalmente de H. pardalinus, com uma contribuição genômica menor de H. melpomene.',
      },
      caption: {
        en: 'A cropped panel showing the inferred hybrid origin of Heliconius elevatus and the genomic contribution from each parental lineage.',
        es: 'Un panel recortado que muestra el origen híbrido inferido de Heliconius elevatus y la contribución genómica de cada linaje parental.',
        pt: 'Um painel recortado mostrando a origem híbrida inferida de Heliconius elevatus e a contribuição genômica de cada linhagem parental.',
      },
      licence: 'CC BY 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
      changes: {
        en: 'Cropped to panel e, with the panel letter removed and a white margin added.',
        es: 'Recortada al panel e; se retiró la letra del panel y se añadió un margen blanco.',
        pt: 'Recortada para o painel e, com a letra do painel removida e uma margem branca adicionada.',
      },
    },
  },
];

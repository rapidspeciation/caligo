/**
 * Local pilot projects selected in Caligo's calls.
 *
 * Source for Colombia: Nicol Rueda's Google Doc "Pilot projects Colombia
 * website", shared on 24 November 2026 with the titles, English and Spanish
 * summaries, leaders and the first photos ("faltan unas fotos pero mañana me
 * las envían; si puedes ir adicionando los que ya tienen foto"). Summaries are
 * the doc's own text in both languages; titles were in one language only, so
 * the other is our translation, and obvious typos were fixed. On 27 November
 * Nicol said two more projects had photos (Lymanopoda, Oidaematophorus); the
 * doc then also carried new summaries for both and Lymanopoda's two
 * institutions. The moth figure's panel number "1" was painted out and the
 * photo padded to 4:3 with its own grey. On 8 December Nicol said Pedaliodes
 * sent its information and photo (Pedaliodes ochrotaenia) and Lymanopoda
 * updated its photo to a wild Lymanopoda samius. Portuguese translations were
 * added on 8 December 2026.
 *
 * A project is shown once it has a photo (`photo`), as Nicol asked. To add a
 * photo: put the file in public/media/local-pilots/, run
 * `python3 scripts/make-image-variants.py`, and fill in `photo` below.
 */
import type { Locale } from '../i18n';

type Text = Record<Locale, string>;

export interface LocalPilot {
  id: string;
  /** Which call selected it (see PAST_CALLS in pilot-call.ts). */
  call: 'colombia';
  title: Text;
  summary: Text;
  /** People leading the project, as the team wrote them. */
  leaders: readonly string[];
  /** Institutions and city, as the team wrote them. */
  where?: Text;
  photo?: {
    /** Relative to public/. */
    path: string;
    width: number;
    height: number;
    alt: Text;
    /** Taxon in the photo: the species when the team gave it, otherwise the genus from the title. */
    caption?: string;
    /** `contain` for specimens on a plain background, so nothing is cut off. */
    fit?: 'cover' | 'contain';
    /** Photographed on a pale sheet or card: dimmed a little in dark mode. */
    lightBackdrop?: boolean;
    position?: string;
  };
}

export const LOCAL_PILOTS: readonly LocalPilot[] = [
  {
    id: 'eurytides',
    call: 'colombia',
    title: {
      en: 'Untangling phylogenetic discordance in Eurytides (Protesilaus): incomplete lineage sorting, gene flow, or fewer species than currently recognized?',
      es: 'Desentrañando la discordancia filogenética en Eurytides (Protesilaus): ¿sorteo incompleto de linajes, flujo génico o menos especies de las que se reconocen actualmente?',
      pt: 'Desvendando a discordância filogenética em Eurytides (Protesilaus): sorteamento incompleto de linhagens, fluxo gênico ou menos espécies do que as reconhecidas atualmente?',
    },
    summary: {
      en: 'The subgenus Protesilaus (Leptocircini) comprises kite swallowtail butterflies characterized by highly similar color patterns and unresolved phylogenetic relationships. Using population genomics and a reference genome, we aim to clarify species boundaries, distinguish between cryptic speciation and taxonomic inflation, and uncover demographic and evolutionary processes underlying genomic diversity.',
      es: 'El subgénero Protesilaus (Leptocircini) está formado por mariposas que se caracterizan por patrones de coloración muy similares y relaciones filogenéticas aún sin resolver. Mediante el uso de la genómica de poblaciones y un genoma de referencia, nuestro objetivo es aclarar los límites entre especies, distinguir entre especiación críptica e inflación taxonómica, y descubrir los procesos demográficos y evolutivos que subyacen a la diversidad genómica.',
      pt: 'O subgênero Protesilaus (Leptocircini) reúne borboletas caracterizadas por padrões de coloração muito semelhantes e relações filogenéticas ainda não resolvidas. Usando genômica de populações e um genoma de referência, buscamos esclarecer os limites entre espécies, distinguir entre especiação críptica e inflação taxonômica e desvendar os processos demográficos e evolutivos subjacentes à diversidade genômica.',
    },
    leaders: ['Juan Camilo Dumar', 'Frasella de Martino', 'Camilo Salazar'],
    where: {
      en: 'Universidad del Rosario, Bogotá',
      es: 'Universidad del Rosario, Bogotá',
      pt: 'Universidad del Rosario, Bogotá',
    },
    photo: {
      path: 'media/local-pilots/eurytides-protesilaus.jpg',
      width: 1400,
      height: 1381,
      alt: {
        en: 'A kite swallowtail of the subgenus Protesilaus, white with black stripes and long tails, wings spread on a white background.',
        es: 'Una mariposa cola de golondrina del subgénero Protesilaus, blanca con franjas negras y colas largas, con las alas abiertas sobre fondo blanco.',
        pt: 'Uma borboleta rabo-de-andorinha do subgênero Protesilaus, branca com listras pretas e caudas longas, com as asas abertas sobre fundo branco.',
      },
      caption: 'Eurytides (Protesilaus)',
      fit: 'contain',
    },
  },
  {
    id: 'neoleucinodes',
    call: 'colombia',
    title: {
      en: 'Whole-genome sequencing and transcriptome analysis of Neoleucinodes elegantalis (Lepidoptera: Crambidae)',
      es: 'Secuenciación del genoma completo y análisis transcriptómico de Neoleucinodes elegantalis (Lepidoptera: Crambidae)',
      pt: 'Sequenciamento do genoma completo e análise transcriptômica de Neoleucinodes elegantalis (Lepidoptera: Crambidae)',
    },
    summary: {
      en: 'We will generate the first reference genome of Neoleucinodes elegantalis, a major pest of solanaceous crops in tropical America. Together with transcriptomes from antennae, pheromone glands and larvae, it will reveal genes for chemical communication and insecticide detoxification, as well as differences between populations from Suriname and Colombia, to support more precise and sustainable pest control.',
      es: 'Generaremos el primer genoma de referencia de Neoleucinodes elegantalis, una plaga importante de cultivos de solanáceas en América tropical. Junto con transcriptomas de antenas, glándulas de feromonas y larvas, permitirá identificar genes de comunicación química y detoxificación de insecticidas, así como diferencias entre poblaciones de Surinam y Colombia, para apoyar un control de plagas más preciso y sostenible.',
      pt: 'Geraremos o primeiro genoma de referência de Neoleucinodes elegantalis, uma importante praga de cultivos de solanáceas na América tropical. Junto com transcriptomas de antenas, glândulas de feromônio e larvas, ele revelará genes de comunicação química e desintoxicação de inseticidas, bem como diferenças entre populações do Suriname e da Colômbia, para apoiar um controle de pragas mais preciso e sustentável.',
    },
    leaders: ['Clara Saldamando'],
    where: {
      en: 'Universidad Nacional de Colombia, Medellín',
      es: 'Universidad Nacional de Colombia, Medellín',
      pt: 'Universidad Nacional de Colombia, Medellín',
    },
    photo: {
      path: 'media/local-pilots/neoleucinodes-elegantalis.jpg',
      width: 208,
      height: 156,
      alt: {
        en: 'A Neoleucinodes elegantalis moth, white with rust-brown patches, wings spread on a beige background.',
        es: 'Una polilla Neoleucinodes elegantalis, blanca con manchas pardo rojizas, con las alas abiertas sobre fondo beige.',
        pt: 'Uma mariposa Neoleucinodes elegantalis, branca com manchas marrom-avermelhadas, com as asas abertas sobre fundo bege.',
      },
      caption: 'Neoleucinodes elegantalis',
      lightBackdrop: true,
    },
  },
  {
    id: 'macrosoma',
    call: 'colombia',
    title: {
      en: 'Filling the gap: new genomic and distributional data for Macrosoma Hübner (Lepidoptera: Hedylidae) from the Colombian Caribbean',
      es: 'Cerrando la brecha: nuevos datos genómicos y de distribución de Macrosoma Hübner (Lepidoptera: Hedylidae) del Caribe colombiano',
      pt: 'Preenchendo a lacuna: novos dados genômicos e de distribuição de Macrosoma Hübner (Lepidoptera: Hedylidae) do Caribe colombiano',
    },
    summary: {
      en: 'Hedylidae are the only nocturnal lineage of butterflies and, although exclusively Neotropical, their diversity in Colombia remains poorly known, particularly in the Caribbean region. We aim to document at least five Hedylidae species for the first time in the Colombian Caribbean and provide genetic evidence to assess their morphological identifications. We will also generate the first reference genome for Macrosoma heliconiaria (Guenée, 1858), expanding the genomic resources available for the study of this Neotropical family.',
      es: 'Los Hedylidae son el único linaje nocturno de mariposas y, aunque son exclusivamente neotropicales, su diversidad en Colombia sigue siendo poco conocida, especialmente en el Caribe. En este proyecto buscamos documentar al menos cinco especies de Hedylidae por primera vez para el Caribe colombiano y aportar evidencia genética para evaluar sus identificaciones morfológicas. Asimismo, generaremos el primer genoma de referencia de Macrosoma heliconiaria (Guenée, 1858), ampliando los recursos genómicos disponibles para el estudio de esta familia neotropical.',
      pt: 'Hedylidae é a única linhagem noturna de borboletas e, embora exclusivamente neotropical, sua diversidade na Colômbia continua pouco conhecida, especialmente na região do Caribe. Buscamos documentar pelo menos cinco espécies de Hedylidae pela primeira vez no Caribe colombiano e fornecer evidências genéticas para avaliar suas identificações morfológicas. Também geraremos o primeiro genoma de referência de Macrosoma heliconiaria (Guenée, 1858), ampliando os recursos genômicos disponíveis para o estudo desta família neotropical.',
    },
    // Not in the doc yet: leaders and institution (asked of Nicol).
    leaders: [],
    photo: {
      path: 'media/local-pilots/macrosoma.jpg',
      width: 1400,
      height: 926,
      alt: {
        en: 'A Macrosoma moth-butterfly, dark grey with white patches near the wing tips, resting on a white sheet.',
        es: 'Una mariposa Macrosoma, gris oscura con manchas blancas cerca de las puntas de las alas, posada sobre una sábana blanca.',
        pt: 'Uma borboleta noturna Macrosoma, cinza-escura com manchas brancas perto das pontas das asas, pousada sobre um lençol branco.',
      },
      caption: 'Macrosoma',
      lightBackdrop: true,
    },
  },
  {
    id: 'satyrinae',
    call: 'colombia',
    title: {
      en: 'Genomics for species delimitation in Neotropical Satyrinae butterflies',
      es: 'Genómica para delimitar especies de mariposas Satyrinae neotropicales',
      pt: 'Genômica para delimitação de espécies em borboletas Satyrinae neotropicais',
    },
    summary: {
      en: 'We will use genome-scale data, together with morphology, ecology and geography, to delimit species in three taxonomically challenging Neotropical Satyrinae groups: Hermeuptychia, the Pareuptychia ocirrhoe complex, and the Pedaliodes obstructa complex in the Belmira Páramo (Colombia). We will test for cryptic species, gene flow and the role of elevational isolation in Andean diversification, and propose a revised taxonomy for these groups.',
      es: 'Usaremos datos genómicos, junto con morfología, ecología y geografía, para delimitar especies en tres grupos de Satyrinae neotropicales taxonómicamente complejos: Hermeuptychia, el complejo Pareuptychia ocirrhoe y el complejo Pedaliodes obstructa en el Páramo de Belmira (Colombia). Evaluaremos la existencia de especies crípticas, el flujo génico y el papel del aislamiento altitudinal en la diversificación andina, y propondremos una taxonomía revisada para estos grupos.',
      pt: 'Usaremos dados em escala genômica, junto com morfologia, ecologia e geografia, para delimitar espécies em três grupos de Satyrinae neotropicais taxonomicamente complexos: Hermeuptychia, o complexo Pareuptychia ocirrhoe e o complexo Pedaliodes obstructa no Páramo de Belmira (Colômbia). Testaremos a existência de espécies crípticas, o fluxo gênico e o papel do isolamento altitudinal na diversificação andina, e proporemos uma taxonomia revisada para esses grupos.',
    },
    leaders: ['Mario Marin'],
    where: {
      en: 'Universidad Nacional de Colombia, Medellín',
      es: 'Universidad Nacional de Colombia, Medellín',
      pt: 'Universidad Nacional de Colombia, Medellín',
    },
    photo: {
      path: 'media/local-pilots/hermeuptychia-harmonia.jpg',
      width: 1050,
      height: 1400,
      alt: {
        en: 'A brown Hermeuptychia harmonia butterfly with eyespots on its wings, perched among green leaves.',
        es: 'Una mariposa Hermeuptychia harmonia, parda y con ocelos en las alas, posada entre hojas verdes.',
        pt: 'Uma borboleta marrom Hermeuptychia harmonia com ocelos nas asas, pousada entre folhas verdes.',
      },
      caption: 'Hermeuptychia harmonia',
      position: '62% 42%',
    },
  },
  {
    id: 'lymanopoda',
    call: 'colombia',
    title: {
      en: 'Reference genomes for Lymanopoda Westwood, 1851 (Nymphalidae, Satyrinae, Pronophilina): elevational adaptation and wing colour-pattern evolution in Andean butterflies',
      es: 'Genomas de referencia de Lymanopoda Westwood, 1851 (Nymphalidae, Satyrinae, Pronophilina): adaptación altitudinal y evolución del color y patrón alar en mariposas andinas',
      pt: 'Genomas de referência de Lymanopoda Westwood, 1851 (Nymphalidae, Satyrinae, Pronophilina): adaptação altitudinal e evolução dos padrões de coloração alar em borboletas andinas',
    },
    summary: {
      en: 'This project aims to generate high-quality reference genomes for seven Andean butterfly species of Lymanopoda occurring in Colombia, strategically selected to represent phylogenetic, phenotypic, ecological, and elevational contrasts. By comparing closely and distantly related species, including sympatric taxa with contrasting wing coloration, the project will establish a comparative genomic framework for investigating elevational adaptation and wing color-pattern evolution. These genomic resources will support future research in phylogenomics, population genomics, developmental biology, and conservation, advancing our understanding of diversification and adaptation in tropical mountain environments across Lymanopoda and the broader Pronophilina radiation.',
      es: 'Este proyecto tiene como objetivo generar genomas de referencia de alta calidad para siete especies de mariposas andinas del género Lymanopoda presentes en Colombia, seleccionadas estratégicamente para representar contrastes filogenéticos, fenotípicos, ecológicos y altitudinales. Mediante la comparación de especies cercana y lejanamente emparentadas, incluidos taxones simpátricos con coloración alar contrastante, el proyecto establecerá un marco genómico comparativo para investigar la adaptación altitudinal y la evolución de los patrones de color alar. Estos recursos genómicos servirán de base para futuras investigaciones en filogenómica, genómica de poblaciones, biología del desarrollo y conservación, y contribuirán a comprender mejor la diversificación y la adaptación en ambientes de montaña tropicales, tanto en Lymanopoda como en la radiación más amplia de Pronophilina.',
      pt: 'Este projeto tem como objetivo gerar genomas de referência de alta qualidade para sete espécies de borboletas andinas do gênero Lymanopoda presentes na Colômbia, selecionadas estrategicamente para representar contrastes filogenéticos, fenotípicos, ecológicos e altitudinais. Ao comparar espécies próxima e distantemente aparentadas, incluindo táxons simpátricos com coloração alar contrastante, o projeto estabelecerá uma base genômica comparativa para investigar a adaptação altitudinal e a evolução dos padrões de cor das asas. Esses recursos genômicos apoiarão futuras pesquisas em filogenômica, genômica de populações, biologia do desenvolvimento e conservação, ampliando nossa compreensão sobre diversificação e adaptação em ambientes de montanha tropicais em Lymanopoda e na radiação mais ampla de Pronophilina.',
    },
    leaders: ['Oscar Javier Mahecha Jiménez', 'Miguel Gonzalo Andrade Correa'],
    where: {
      en: 'Universidad Distrital Francisco José de Caldas, Bogotá; Instituto de Ciencias Naturales (ICN), Universidad Nacional de Colombia',
      es: 'Universidad Distrital Francisco José de Caldas, Bogotá; Instituto de Ciencias Naturales (ICN), Universidad Nacional de Colombia',
      pt: 'Universidad Distrital Francisco José de Caldas, Bogotá; Instituto de Ciencias Naturales (ICN), Universidad Nacional de Colombia',
    },
    photo: {
      path: 'media/local-pilots/lymanopoda-samius.jpg',
      width: 1400,
      height: 1050,
      alt: {
        en: 'A Lymanopoda samius butterfly resting on green leaves with its wings open, showing iridescent pale blue inner wings bordered in dark brown with small white and blue spots.',
        es: 'Una mariposa Lymanopoda samius posada sobre hojas verdes con las alas abiertas, mostrando el centro azul pálido iridiscente y bordes marrón oscuro con pequeñas manchas blancas y azules.',
        pt: 'Uma borboleta Lymanopoda samius pousada sobre folhas verdes com as asas abertas, exibindo o centro azul-claro iridescente e bordas marrom-escuras com pequenas manchas brancas e azuis.',
      },
      caption: 'Lymanopoda samius',
    },
  },
  {
    id: 'pedaliodes',
    call: 'colombia',
    title: {
      en: 'Comparative genomics of elevational diversification in Pedaliodes Butler, 1867 (Nymphalidae: Satyrinae: Pronophilina) of the Colombian Eastern Andes',
      es: 'Genómica comparativa de la diversificación altitudinal en Pedaliodes Butler, 1867 (Nymphalidae: Satyrinae: Pronophilina) de la Cordillera Oriental de Colombia',
      pt: 'Genômica comparativa da diversificação altitudinal em Pedaliodes Butler, 1867 (Nymphalidae: Satyrinae: Pronophilina) da Cordilheira Oriental da Colômbia',
    },
    summary: {
      en: 'The project aims to investigate the genomic processes underlying the diversification of Pedaliodes butterflies in the Colombian Andes, focusing on their distribution across different altitudinal gradients and mountain environments. As part of the Caligo pilot project, Pedaliodes ochrotaenia has been selected for reference genome sequencing due to its marked genetic structure and contrasting patterns of differentiation compared with related species. This genomic resource will provide an important foundation for future research on the evolution, adaptation, divergence and diversification of Andean butterflies.',
      es: 'El proyecto busca investigar los procesos genómicos asociados con la diversificación de mariposas del género Pedaliodes en los Andes colombianos, aprovechando su distribución a lo largo de diferentes gradientes altitudinales y ambientes montañosos. Como parte del proyecto piloto Caligo, se ha seleccionado Pedaliodes ochrotaenia para la generación de su genoma de referencia, debido a su marcada estructuración genética y a los patrones de diferenciación contrastantes con especies relacionadas. Este recurso genómico será fundamental para futuras investigaciones sobre evolución, adaptación, divergencia y diversificación de las mariposas andinas.',
      pt: 'O projeto busca investigar os processos genômicos associados à diversificação de borboletas do gênero Pedaliodes nos Andes colombianos, com foco em sua distribuição ao longo de diferentes gradientes altitudinais e ambientes montanhosos. Como parte do projeto piloto da Caligo, Pedaliodes ochrotaenia foi selecionada para o sequenciamento de seu genoma de referência devido à sua acentuada estruturação genética e aos padrões contrastantes de diferenciação em comparação com espécies relacionadas. Esse recurso genômico fornecerá uma base importante para futuras pesquisas sobre evolução, adaptação, divergência e diversificação de borboletas andinas.',
    },
    leaders: ['Astrid Muñoz Ortiz', 'Leidy Vanessa Hilary Díaz Suárez'],
    where: {
      en: 'Universidad Distrital Francisco José de Caldas; Universidad de La Salle, Bogotá',
      es: 'Universidad Distrital Francisco José de Caldas; Universidad de La Salle, Bogotá',
      pt: 'Universidad Distrital Francisco José de Caldas; Universidad de La Salle, Bogotá',
    },
    photo: {
      path: 'media/local-pilots/pedaliodes-ochrotaenia.jpg',
      width: 1400,
      height: 1050,
      alt: {
        en: 'A Pedaliodes ochrotaenia butterfly hanging from a green grass blade with wings closed, dark brown with cream-white patches and a bright ochre-orange band.',
        es: 'Una mariposa Pedaliodes ochrotaenia posada sobre una hoja alargada verde con las alas cerradas, marrón oscura con manchas blanco crema y una banda ocre anaranjada brillante.',
        pt: 'Uma borboleta Pedaliodes ochrotaenia pousada em uma folha verde estreita com as asas fechadas, marrom-escura com manchas branco-creme e uma faixa ocre-alaranjada viva.',
      },
      caption: 'Pedaliodes ochrotaenia',
    },
  },
  {
    id: 'oidaematophorus',
    call: 'colombia',
    title: {
      en: 'Reference genome of Oidaematophorus espeletiae, a plume moth native to the Colombian páramos',
      es: 'Genoma de referencia de Oidaematophorus espeletiae, una polilla pluma nativa de los páramos de Colombia',
      pt: 'Genoma de referência de Oidaematophorus espeletiae, uma mariposa-pluma nativa dos páramos da Colômbia',
    },
    summary: {
      en: 'Oidaematophorus espeletiae (Pterophoridae) is a moth from the Colombian páramos whose larvae feed on frailejón meristems. This weakens the plants and leaves them prone to fatal fungal infections (Hernández et al., 2014). Despite its ecological importance and wide distribution across páramo complexes, it has no genetic resources at all, not even a DNA barcode. This project will collect larvae from frailejones to generate a high-quality reference genome. The genome will support future studies on adaptation to extreme environments, plant–insect interactions and evolution within the genus.',
      es: 'Oidaematophorus espeletiae (Pterophoridae) es una polilla de los páramos colombianos cuyas larvas se alimentan del meristemo de los frailejones. Esto debilita las plantas y las hace propensas a infecciones fúngicas letales (Hernández et al., 2014). A pesar de su importancia ecológica y de su amplia distribución en varios complejos de páramo, la especie no cuenta con ningún recurso genético, ni siquiera un código de barras de ADN. Este proyecto recolectará larvas en frailejones para generar un genoma de referencia de alta calidad. El genoma servirá de base para futuros estudios sobre adaptación a ambientes extremos, interacciones planta–insecto y evolución dentro del género.',
      pt: 'Oidaematophorus espeletiae (Pterophoridae) é uma mariposa dos páramos colombianos cujas larvas se alimentam dos meristemas dos frailejones. Isso enfraquece as plantas e as torna suscetíveis a infecções fúngicas letais (Hernández et al., 2014). Apesar de sua importância ecológica e ampla distribuição em complexos de páramo, a espécie não possui nenhum recurso genético, nem mesmo um código de barras de DNA. Este projeto coletará larvas em frailejones para gerar um genoma de referência de alta qualidade. O genoma servirá de base para futuros estudos sobre adaptação a ambientes extremos, interações planta–inseto e evolução dentro do gênero.',
    },
    leaders: ['Fabian Camilo Zapata Sierra', 'Jose Vladimir Sandoval', 'Juan Alejandro Guerrero Cupacan', 'Mailyn Gonzalez'],
    where: {
      en: 'Instituto de Investigación de Recursos Biológicos Alexander von Humboldt, Bogotá',
      es: 'Instituto de Investigación de Recursos Biológicos Alexander von Humboldt, Bogotá',
      pt: 'Instituto de Investigación de Recursos Biológicos Alexander von Humboldt, Bogotá',
    },
    photo: {
      path: 'media/local-pilots/oidaematophorus-espeletiae.jpg',
      width: 661,
      height: 496,
      alt: {
        en: 'A pinned Oidaematophorus espeletiae plume moth on a grey background, its narrow, feathery wings spread wide.',
        es: 'Un ejemplar de la polilla pluma Oidaematophorus espeletiae sobre fondo gris, con sus alas estrechas y plumosas extendidas.',
        pt: 'Um espécime da mariposa-pluma Oidaematophorus espeletiae sobre fundo cinza, com suas asas estreitas e plumosas abertas.',
      },
      caption: 'Oidaematophorus espeletiae',
      lightBackdrop: true,
    },
  },
  {
    id: 'lonomia',
    call: 'colombia',
    title: {
      en: 'Genomic basis of the variation in toxicity between venomous and non-venomous Lonomia species',
      es: 'Bases genómicas de la variación en toxicidad entre especies venenosas y no venenosas de Lonomia',
      pt: 'Bases genômicas da variação na toxicidade entre espécies venenosas e não venenosas de Lonomia',
    },
    summary: {
      en: 'Lonomia caterpillars carry a venom that can cause serious and sometimes fatal hemorrhagic syndromes. Only some species are known or suspected to envenom humans, yet several venomous species share common toxins, which suggests convergent venom evolution. We have already published the genome of the medically important L. casanarensis. We now propose to sequence L. venezuelensis, a species with no reported envenomations, and compare the two to find the genomic basis of differences in venom toxicity. The results will shed light on venom evolution and support bioprospecting and better treatments for the hundreds of envenomations that occur each year in South America.',
      es: 'Las orugas del género Lonomia tienen un veneno que puede causar síndromes hemorrágicos graves y a veces mortales. Solo algunas especies causan o se sospecha que causan envenenamiento en humanos, pero varias especies venenosas comparten toxinas, lo que sugiere una evolución convergente del veneno. Ya publicamos el genoma de L. casanarensis, una especie de importancia médica. Ahora proponemos secuenciar L. venezuelensis, una especie sin accidentes reportados, y comparar ambas para identificar las bases genómicas de las diferencias en toxicidad. Los resultados ayudarán a entender la evolución del veneno y apoyarán la bioprospección y el desarrollo de mejores tratamientos para los cientos de accidentes que ocurren cada año en Sudamérica.',
      pt: 'As lagartas do gênero Lonomia possuem um veneno que pode causar síndromes hemorrágicas graves e por vezes fatais. Apenas algumas espécies são conhecidas ou suspeitas de causar envenenamento em humanos, mas várias espécies venenosas compartilham toxinas comuns, o que sugere uma evolução convergente do veneno. Já publicamos o genoma de L. casanarensis, uma espécie de importância médica. Agora propomos sequenciar L. venezuelensis, uma espécie sem acidentes relatados, e comparar ambas para identificar as bases genômicas das diferenças na toxicidade do veneno. Os resultados esclarecerão a evolução do veneno e apoiarão a bioprospecção e melhores tratamentos para as centenas de acidentes que ocorrem todos os anos na América do Sul.',
    },
    leaders: ['Diana M. Toro-Vargas', 'Camila González Rosas', 'Gustavo A. Bravo'],
    where: {
      en: 'Centro de Investigaciones en Microbiología y Parasitología Tropical (CIMPAT), Departamento de Ciencias Biológicas, Universidad de los Andes, Bogotá; Instituto Alexander von Humboldt, Villa de Leyva',
      es: 'Centro de Investigaciones en Microbiología y Parasitología Tropical (CIMPAT), Departamento de Ciencias Biológicas, Universidad de los Andes, Bogotá; Instituto Alexander von Humboldt, Villa de Leyva',
      pt: 'Centro de Investigaciones en Microbiología y Parasitología Tropical (CIMPAT), Departamento de Ciencias Biológicas, Universidad de los Andes, Bogotá; Instituto Alexander von Humboldt, Villa de Leyva',
    },
  },
];

/** The projects shown on the site: those with a photo, as Nicol asked. */
export const SHOWN_LOCAL_PILOTS = LOCAL_PILOTS.filter((p) => p.photo);

export const LOCAL_PILOTS_COPY = {
  en: {
    title: 'Selected pilot projects in Colombia',
    lead: 'Our first call, which closed in September 2026, selected eight local projects. Caligo covers the sequencing and each team leads its own research.',
    more: '{Shown} are shown here; the other {rest} will follow soon.',
    moreOne: '{Shown} are shown here; the last one will follow soon.',
    jump: 'Jump to the projects proposed by the network',
    photoOpen: 'Enlarge the photo',
    leaders: 'Led by',
    leadersOne: 'Led by',
    where: 'Institution',
    whereMany: 'Institutions',
    numbers: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'],
    proposedTitle: 'Pilot projects proposed by the network',
    seeSelected: 'See the Colombia pilot projects',
  },
  es: {
    title: 'Proyectos piloto seleccionados en Colombia',
    lead: 'Nuestra primera convocatoria, que cerró en septiembre de 2026, seleccionó ocho proyectos locales. Caligo cubre la secuenciación y cada equipo lidera su propia investigación.',
    more: 'Aquí presentamos {shown}; pronto publicaremos los otros {rest}.',
    moreOne: 'Aquí presentamos {shown}; pronto publicaremos el último.',
    jump: 'Ir a los proyectos propuestos por la red',
    photoOpen: 'Ampliar la foto',
    leaders: 'Lideran',
    leadersOne: 'Lidera',
    where: 'Institución',
    whereMany: 'Instituciones',
    numbers: ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho'],
    proposedTitle: 'Proyectos piloto propuestos por la red',
    seeSelected: 'Ver los proyectos piloto de Colombia',
  },
  pt: {
    title: 'Projetos piloto selecionados na Colômbia',
    lead: 'Nossa primeira chamada, encerrada em setembro de 2026, selecionou oito projetos locais. A Caligo cobre o sequenciamento e cada equipe lidera sua própria pesquisa.',
    more: 'Aqui apresentamos {shown}; em breve publicaremos os outros {rest}.',
    moreOne: 'Aqui apresentamos {shown}; em breve publicaremos o último.',
    jump: 'Ir para os projetos propostos pela rede',
    photoOpen: 'Ampliar a foto',
    leaders: 'Lideram',
    leadersOne: 'Lidera',
    where: 'Instituição',
    whereMany: 'Instituições',
    numbers: ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito'],
    proposedTitle: 'Projetos piloto propostos pela rede',
    seeSelected: 'Ver os projetos piloto da Colômbia',
  },
} as const;

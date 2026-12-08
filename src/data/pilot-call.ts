// Source: the Ecuador call flyer supplied by Franz on 13 October 2026. Its
// QR code leads to the same form the Colombia call used. Deadline extended to
// 15 November 2026 (Nicol's message supplied by Franz on 3 November 2026).
export const PILOT_APPLICATION_URL: string = 'https://docs.google.com/forms/d/e/1FAIpQLScCX2XIzecHAMZ8lr4lZE1vYkubZawt4zXKywHD9qnJNLIfaw/viewform';

// Last day applications are accepted (inclusive, visitor's local date).
export const PILOT_DEADLINE = '2026-11-15';

// Calls that have closed, kept on the timeline. Source for Colombia:
// Nicole's message supplied by Franz on 18 September 2026; eight projects
// were selected (Nicol's message supplied by Franz on 6 November 2026).
export const PAST_CALLS = [
  {
    id: 'colombia',
    deadline: '2026-09-30',
    country: { en: 'Colombia', es: 'Colombia', pt: 'Colômbia' },
    /** Local pilot projects selected in this call. */
    selected: 8,
    name: {
      en: 'Sequencing support for Lepidoptera from Colombia',
      es: 'Apoyo para secuenciar lepidópteros de Colombia',
      pt: 'Apoio para sequenciar lepidópteros da Colômbia',
    },
    date: { en: '30 September 2026', es: '30 de septiembre de 2026', pt: '30 de setembro de 2026' },
    summary: {
      en: 'Our first call selected eight local pilot projects to sequence Lepidoptera species from Colombia.',
      es: 'Nuestra primera convocatoria seleccionó ocho proyectos piloto locales para secuenciar especies de lepidópteros de Colombia.',
      pt: 'Nossa primeira chamada selecionou oito projetos piloto locais para sequenciar espécies de lepidópteros da Colômbia.',
    },
    coverage: {
      en: 'All sequencing expenses were covered, with samples to be delivered to the Universidad Nacional de Colombia in Bogotá.',
      es: 'Se cubrieron todos los gastos de secuenciación; las muestras debían entregarse en la Universidad Nacional de Colombia, en Bogotá.',
      pt: 'Todas as despesas de sequenciamento foram cobertas, com entrega das amostras na Universidad Nacional de Colombia, em Bogotá.',
    },
  },
];

/** Local pilot projects selected across all closed calls. */
export const LOCAL_PILOT_COUNT: number = PAST_CALLS.reduce((n, call) => n + call.selected, 0);

export const PILOT_INTRO = {
  en: {
    opening: 'Caligo starts with what the network can do now and will expand as funding and partnerships grow.',
    body: [
      'We invite researchers across the network to propose pilot projects that can begin with the resources and expertise already available in Latin America. These projects will demonstrate our capacity while we seek funding for larger collaborative efforts.',
      'Each pilot project is modest in scope, with two aims: produce scientific results and develop the shared infrastructure, protocols and partnerships needed for larger genomics initiatives in the region.',
    ],
    why: 'Why start with pilot projects?',
    reasons: [
      ['Demonstrate capacity', 'Show funders that Caligo is an active network capable of generating and collaboratively analysing genomes in Latin America.'],
      ['Build core workflows', 'Develop and test the full process, from field sampling to final data deposition.'],
      ['Train and standardise', 'Train the regional network in shared protocols for consistent, high-quality work across sites.'],
      ['Meet regulatory requirements', 'Establish clear, replicable processes for permits, Nagoya Protocol compliance and benefit-sharing agreements.'],
      ['Set data standards early', 'Define data and quality standards before scaling to larger sample sizes.'],
      ['Build realistic budgets', 'Estimate costs based on the actual logistics of fieldwork and sequencing in Latin America.'],
      ['Deliver early results', 'Publish scientific results that give the initiative credibility.'],
      ['Connect ongoing work', 'Bring existing projects and ideas from the Caligo community together under a shared initiative.'],
    ],
    closing: 'Starting small and working together will help build genomics infrastructure by and for Latin America.',
    funding: 'Funding opportunities',
    browse: 'Explore the proposed pilot projects',
    projects: 'Proposed pilot projects',
    call: 'Sequencing support for Lepidoptera from Ecuador',
    country: 'Ecuador',
    deadline: 'Application deadline',
    date: '15 November 2026',
    description: 'This call funds local research teams to sequence Lepidoptera species native to Ecuador.',
    descriptionClosed: 'This call funded local research teams to sequence Lepidoptera species native to Ecuador.',
    covered: 'All sequencing expenses are covered.',
    logistics: 'Samples are processed at the Universidad Regional Amazónica Ikiam in Tena and must be delivered before 20 November 2026.',
    past: 'Past calls',
    eligibility: 'Who can apply and which species qualify?',
    conditions: [
      'Projects must be proposed and led exclusively by local researchers affiliated with academic institutions in Latin America.',
      'Species must not already be in a proposed Caligo pilot project.',
      'Species must be native or endemic to Ecuador.',
      'Species must not already have a published or in-progress reference genome.',
      'Applicants must provide evidence of available, high-quality biological samples or a short-term plan to obtain them.',
      'Samples must have valid collection permits and, where required in the country concerned, Access and Benefit-Sharing (ABS) permits.',
    ],
    check: 'See the proposed pilot projects',
    /* One label per call link: the apply button, a text link to the open
       call, and a link to a call that has closed. */
    apply: 'Apply',
    seeCall: 'See the call',
    seePast: 'See past call',
    pending: 'Application form link pending.',
    share: 'Please share this opportunity with your collaborators.',
    closedNote: 'Register with the network to hear about future calls.',
    chip: {
      open: 'Open until 15 November',
      days: 'Closes in {n} days',
      tomorrow: 'Closes tomorrow',
      today: 'Closes today',
      closed: 'Applications closed',
      closedAgo: 'Closed {ago}',
    },
    banner: 'Ecuador sequencing call',
    bannerAction: 'Apply',
    dismiss: 'Dismiss announcement',
  },
  es: {
    opening: 'Caligo empieza con lo que la red puede hacer hoy y crecerá a medida que aumenten el financiamiento y las alianzas.',
    body: [
      'Invitamos a quienes integran la red a proponer proyectos piloto que puedan comenzar con los recursos y la experiencia ya disponibles en América Latina. Estos proyectos permitirán demostrar nuestra capacidad mientras buscamos financiamiento para colaboraciones de mayor escala.',
      'Cada proyecto piloto tiene un alcance acotado y dos objetivos: producir resultados científicos y desarrollar la infraestructura, los protocolos y las alianzas que necesitamos para iniciativas genómicas de mayor escala en la región.',
    ],
    why: '¿Por qué empezar con proyectos piloto?',
    reasons: [
      ['Demostrar nuestra capacidad', 'Mostrar a las entidades financiadoras que Caligo es una red activa, capaz de generar y analizar genomas de forma colaborativa en América Latina.'],
      ['Desarrollar flujos de trabajo', 'Desarrollar y probar el proceso completo, desde el muestreo en campo hasta el depósito final de los datos.'],
      ['Capacitar y estandarizar', 'Capacitar a la red regional en protocolos compartidos para mantener la calidad y la consistencia del trabajo entre centros.'],
      ['Cumplir los requisitos regulatorios', 'Establecer procesos claros y replicables para los permisos, el cumplimiento del Protocolo de Nagoya y los acuerdos de distribución de beneficios.'],
      ['Definir estándares de datos', 'Establecer estándares de datos y calidad antes de trabajar con un mayor número de muestras.'],
      ['Preparar presupuestos realistas', 'Estimar los costos a partir de la logística real del trabajo de campo y la secuenciación en América Latina.'],
      ['Obtener los primeros resultados', 'Publicar resultados científicos que den credibilidad a la iniciativa.'],
      ['Conectar el trabajo en marcha', 'Reunir los proyectos e ideas que ya existen en la comunidad Caligo dentro de una iniciativa compartida.'],
    ],
    closing: 'Empezar con proyectos pequeños y trabajar en conjunto permitirá construir infraestructura genómica desde y para América Latina.',
    funding: 'Oportunidades de financiamiento',
    browse: 'Explora los proyectos piloto propuestos',
    projects: 'Proyectos piloto propuestos',
    call: 'Apoyo para secuenciar lepidópteros de Ecuador',
    country: 'Ecuador',
    deadline: 'Fecha límite de postulación',
    date: '15 de noviembre de 2026',
    description: 'Esta convocatoria financia a equipos de investigación locales para secuenciar especies de lepidópteros nativas de Ecuador.',
    descriptionClosed: 'Esta convocatoria financió a equipos de investigación locales para secuenciar especies de lepidópteros nativas de Ecuador.',
    covered: 'Se cubren todos los gastos de secuenciación.',
    logistics: 'Las muestras se procesan en la Universidad Regional Amazónica Ikiam, en Tena, y deben entregarse antes del 20 de noviembre de 2026.',
    past: 'Convocatorias anteriores',
    eligibility: '¿Quiénes pueden postular y qué especies son elegibles?',
    conditions: [
      'Los proyectos deben ser propuestos y liderados exclusivamente por investigadores locales afiliados a instituciones académicas de América Latina.',
      'Las especies no deben formar parte de un proyecto piloto propuesto de Caligo.',
      'Las especies deben ser nativas o endémicas de Ecuador.',
      'Las especies no deben tener ya un genoma de referencia publicado o en proceso de generación.',
      'Se debe presentar evidencia de disponibilidad de muestras biológicas de calidad o un plan para obtenerlas a corto plazo.',
      'Las muestras deben contar con permisos de recolección vigentes y, cuando el país lo requiera, permisos de acceso y distribución de beneficios (ABS).',
    ],
    check: 'Consulta los proyectos piloto propuestos',
    apply: 'Postula',
    seeCall: 'Ver la convocatoria',
    seePast: 'Ver convocatoria anterior',
    pending: 'Enlace al formulario de postulación pendiente.',
    share: 'Comparte esta oportunidad con tus colaboradores.',
    closedNote: 'Inscríbete en la red para enterarte de próximas convocatorias.',
    chip: {
      open: 'Abierta hasta el 15 de noviembre',
      days: 'Cierra en {n} días',
      tomorrow: 'Cierra mañana',
      today: 'Cierra hoy',
      closed: 'Convocatoria cerrada',
      closedAgo: 'Cerró {ago}',
    },
    banner: 'Convocatoria de secuenciación en Ecuador',
    bannerAction: 'Postula',
    dismiss: 'Cerrar anuncio',
  },
  pt: {
    opening: 'A Caligo começa com o que a rede pode fazer agora e se expandirá à medida que o financiamento e as parcerias crescerem.',
    body: [
      'Convidamos pesquisadores de toda a rede a propor projetos piloto que possam começar com os recursos e a experiência já disponíveis na América Latina. Esses projetos demonstrarão nossa capacidade enquanto buscamos financiamento para esforços colaborativos maiores.',
      'Cada projeto piloto tem escopo modesto e dois objetivos: produzir resultados científicos e desenvolver a infraestrutura, os protocolos e as parcerias compartilhadas necessárias para iniciativas genômicas maiores na região.',
    ],
    why: 'Por que começar com projetos piloto?',
    reasons: [
      ['Demonstrar capacidade', 'Mostrar a financiadores que a Caligo é uma rede ativa, capaz de gerar e analisar genomas de forma colaborativa na América Latina.'],
      ['Construir fluxos de trabalho essenciais', 'Desenvolver e testar todo o processo, da coleta em campo ao depósito final dos dados.'],
      ['Treinar e padronizar', 'Treinar a rede regional em protocolos compartilhados para garantir trabalho consistente e de alta qualidade entre os centros.'],
      ['Atender aos requisitos regulatórios', 'Estabelecer processos claros e replicáveis para autorizações, conformidade com o Protocolo de Nagoya e acordos de repartição de benefícios.'],
      ['Definir padrões de dados desde o início', 'Definir padrões de dados e qualidade antes de ampliar o número de amostras.'],
      ['Elaborar orçamentos realistas', 'Estimar custos com base na logística real de trabalho de campo e sequenciamento na América Latina.'],
      ['Entregar resultados iniciais', 'Publicar resultados científicos que deem credibilidade à iniciativa.'],
      ['Conectar trabalhos em andamento', 'Reunir projetos e ideias já existentes na comunidade da Caligo sob uma iniciativa compartilhada.'],
    ],
    closing: 'Começar pequeno e trabalhar juntos ajudará a construir infraestrutura genômica feita pela e para a América Latina.',
    funding: 'Oportunidades de financiamento',
    browse: 'Explore os projetos piloto propostos',
    projects: 'Projetos piloto propostos',
    call: 'Apoio para sequenciar lepidópteros do Equador',
    country: 'Equador',
    deadline: 'Prazo para inscrições',
    date: '15 de novembro de 2026',
    description: 'Esta chamada financia equipes locais de pesquisa para sequenciar espécies de lepidópteros nativas do Equador.',
    descriptionClosed: 'Esta chamada financiou equipes locais de pesquisa para sequenciar espécies de lepidópteros nativas do Equador.',
    covered: 'Todas as despesas de sequenciamento são cobertas.',
    logistics: 'As amostras são processadas na Universidad Regional Amazónica Ikiam, em Tena, e devem ser entregues até 20 de novembro de 2026.',
    past: 'Chamadas anteriores',
    eligibility: 'Quem pode se inscrever e quais espécies são elegíveis?',
    conditions: [
      'Os projetos devem ser propostos e liderados exclusivamente por pesquisadores locais vinculados a instituições acadêmicas na América Latina.',
      'As espécies não devem fazer parte de um projeto piloto proposto da Caligo.',
      'As espécies devem ser nativas ou endêmicas do Equador.',
      'As espécies não devem possuir um genoma de referência já publicado ou em andamento.',
      'Os candidatos devem apresentar evidências de disponibilidade de amostras biológicas de alta qualidade ou um plano de curto prazo para obtê-las.',
      'As amostras devem contar com autorizações de coleta válidas e, quando exigido no país, autorizações de Acesso e Repartição de Benefícios (ABS).',
    ],
    check: 'Ver os projetos piloto propostos',
    apply: 'Inscreva-se',
    seeCall: 'Ver a chamada',
    seePast: 'Ver chamada anterior',
    pending: 'Link do formulário de inscrição pendente.',
    share: 'Compartilhe esta oportunidade com seus colaboradores.',
    closedNote: 'Inscreva-se na rede para saber sobre futuras chamadas.',
    chip: {
      open: 'Aberta até 15 de novembro',
      days: 'Encerra em {n} dias',
      tomorrow: 'Encerra amanhã',
      today: 'Encerra hoje',
      closed: 'Inscrições encerradas',
      closedAgo: 'Encerrada {ago}',
    },
    banner: 'Chamada de sequenciamento no Equador',
    bannerAction: 'Inscreva-se',
    dismiss: 'Fechar aviso',
  },
};

/** True once the deadline day has passed (build-time default; Base.astro re-checks in the browser). */
export function isCallClosed(now: Date = new Date()): boolean {
  const [y, m, d] = PILOT_DEADLINE.split('-').map(Number);
  return new Date(now.getFullYear(), now.getMonth(), now.getDate()) > new Date(y, m - 1, d);
}

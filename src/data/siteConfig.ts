export const siteConfig = {
  brandName: 'Kaline Marçal',
  subtitle: 'Neuropsicopedagoga Clínica • Aplicadora ABA',
  tagline: 'A ciência do aprender com a leveza da infância.',
  // Atualize abaixo com os dados reais da Kaline quando tiver
  whatsappNumber: '5500999999999',
  whatsappDisplay: '(00) 99999-9999',
  email: 'contato@kalinemarcal.com.br',
  instagram: '@kalinemarcal.neuro',
  location: 'Atendimento Clínico & Orientações a Famílias',
  schedule: 'Segunda a Sexta • 08h às 18h',
  registration: 'Neuropsicopedagoga Clínica • Aplicadora ABA',
};

export type AudienceKey = 'desenvolvimento' | 'aprendizagem' | 'familias';

export interface SignItem {
  id: string;
  title: string;
  description: string;
}

export const audienceTabs: { key: AudienceKey; label: string; age: string }[] = [
  { key: 'aprendizagem', label: 'Aprendizagem Infantil', age: 'Leitura & Escrita' },
  { key: 'desenvolvimento', label: 'Desenvolvimento & ABA', age: 'Comportamento & TEA' },
  { key: 'familias', label: 'Famílias & Escolas', age: 'Orientação' },
];

export const signsByAudience: Record<AudienceKey, SignItem[]> = {
  aprendizagem: [
    {
      id: 'alfabetizacao',
      title: 'Dificuldade na alfabetização ou leitura',
      description: 'Troca de letras frequente, leitura muito silabada ou resistência na hora de ler e escrever.',
    },
    {
      id: 'atencao',
      title: 'Desatenção ou agitação nas tarefas',
      description: 'Começa atividades mas se distrai facilmente, esquece combinados ou precisa de supervisão constante.',
    },
    {
      id: 'matematica',
      title: 'Insegurança com números e raciocínio',
      description: 'Dificuldade para compreender conceitos numéricos, contas simples ou interpretação de problemas.',
    },
    {
      id: 'frustracao',
      title: 'Choro ou frustração na lição de casa',
      description: 'O momento dos estudos virou fonte de desgaste emocional, cansaço excessivo ou baixa autoestima.',
    },
    {
      id: 'memoria',
      title: 'Esquecimento rápido do que acabou de ver',
      description: 'Aprende um conteúdo hoje e no dia seguinte parece não lembrar como aplicar.',
    },
    {
      id: 'coordenacao',
      title: 'Atraso em habilidades motoras ou escrita',
      description: 'Dificuldade na pega do lápis, organização espacial no caderno ou estruturação de frases.',
    },
  ],
  desenvolvimento: [
    {
      id: 'interacao-comunicacao',
      title: 'Atraso na comunicação ou interação social',
      description: 'Dificuldade para brincar de forma compartilhada, manter contato visual ou expressar desejos e necessidades.',
    },
    {
      id: 'comportamento-rotina',
      title: 'Rigidez com mudanças ou crises de frustração',
      description: 'Dificuldade em lidar com transições na rotina, birras intensas ou comportamentos repetitivos.',
    },
    {
      id: 'intervencao-aba',
      title: 'Indicação de intervenção ABA (TEA / atraso)',
      description: 'Acompanhamento estruturado baseado na Análise do Comportamento Aplicada para desenvolver autonomia e repertório.',
    },
    {
      id: 'autonomia-diaria',
      title: 'Desenvolvimento de habilidades do dia a dia',
      description: 'Estímulo à independência, seguimento de instruções, atenção compartilhada e brincar funcional.',
    },
  ],
  familias: [
    {
      id: 'rotina-casa',
      title: 'Dúvida de como conduzir a rotina em casa',
      description: 'Pais que buscam orientações práticas e acolhedoras para lidar com estudos, limites e estímulos no dia a dia.',
    },
    {
      id: 'sinal-escola',
      title: 'A escola sinalizou alguma dificuldade',
      description: 'A coordenação sugeriu uma avaliação neuropsicopedagógica para compreender melhor o desenvolvimento da criança.',
    },
    {
      id: 'pei-adaptacao',
      title: 'Necessidade de relatório e alinhamento escolar',
      description: 'Ponte entre clínica, família e escola para adaptações pedagógicas e acompanhamento contínuo.',
    },
    {
      id: 'estimulacao-preventiva',
      title: 'Estimulação precoce e preventiva',
      description: 'Fortalecer linguagem, atenção, memória e funções executivas desde os primeiros anos.',
    },
  ],
};

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tags: string[];
  accent: 'sage' | 'terracotta' | 'honey';
}

export const servicesList: ServiceItem[] = [
  {
    id: 'avaliacao',
    title: 'Avaliação Neuropsicopedagógica',
    subtitle: 'Investigação sensível & científica',
    description:
      'Avaliação completa para aprendizagem e desenvolvimento infantil, mapeando funções cognitivas, leitura, escrita, atenção, memória e funções executivas em ambiente acolhedor.',
    image: '/assets/card-avaliacao.jpg',
    tags: ['Instrumentos Validados', 'Relatório Clínico', 'Devolutiva Clara'],
    accent: 'sage',
  },
  {
    id: 'intervencao',
    title: 'Intervenção Clínica & Aplicação ABA',
    subtitle: 'Aprendizagem e desenvolvimento infantil',
    description:
      'Sessões individualizadas que integram neuropsicopedagogia clínica e Análise do Comportamento Aplicada (ABA) para fortalecer autonomia, comunicação, foco, alfabetização e repertório comportamental.',
    image: '/assets/card-intervencao.jpg',
    tags: ['Aplicação ABA', 'TEA & TDAH', 'Dislexia', 'Alfabetização'],
    accent: 'terracotta',
  },
  {
    id: 'familia-escola',
    title: 'Orientações a Famílias & Escolas',
    subtitle: 'Ponte entre clínica, casa e escola',
    description:
      'Acompanhamento próximo e orientações práticas para pais e responsáveis, além de diálogo com a escola para estender os ganhos terapêuticos à rotina diária da criança.',
    image: '/assets/card-familia-escola.jpg',
    tags: ['Orientação Parental', 'Rotina em Casa', 'Parceria Escolar'],
    accent: 'honey',
  },
];

export const processSteps = [
  {
    number: '01',
    title: 'Anamnese & Escuta',
    description:
      'Conversa inicial exclusiva com os responsáveis para compreender a história de desenvolvimento, rotina, conquistas e principais inquietações.',
  },
  {
    number: '02',
    title: 'Sessões de Avaliação',
    description:
      'Encontros lúdicos e estruturados nos quais observamos aprendizagem, atenção, memória, comunicação, comportamento e marcos do desenvolvimento.',
  },
  {
    number: '03',
    title: 'Devolutiva & Relatório',
    description:
      'Apresentação clara e acolhedora dos achados, com entrega de relatório clínico e plano de metas compreensível para a família e para a escola.',
  },
  {
    number: '04',
    title: 'Intervenção & Orientação',
    description:
      'Acompanhamento contínuo em clínica (Neuropsicopedagogia e ABA) aliado a orientações periódicas para fortalecer a família em cada avanço.',
  },
];

export const faqItems = [
  {
    question: 'Como funciona a atuação como Neuropsicopedagoga Clínica e Aplicadora ABA?',
    answer:
      'Unimos o olhar da neuropsicopedagogia sobre os processos cerebrais de aprendizagem com estratégias estruturadas da Análise do Comportamento Aplicada (ABA). Isso permite trabalhar tanto dificuldades escolares (alfabetização, leitura, atenção, funções executivas) quanto marcos do desenvolvimento infantil, autonomia e habilidades comportamentais com metas mensuráveis e afeto.',
  },
  {
    question: 'A partir de qual idade posso procurar atendimento?',
    answer:
      'O acompanhamento pode começar desde a primeira infância, de forma preventiva e lúdica, acompanhando todo o desenvolvimento infantil e escolar. Quanto mais cedo acolhemos os sinais, mais leve e efetiva é a evolução.',
  },
  {
    question: 'Como funcionam as orientações às famílias?',
    answer:
      'A família é parte essencial do processo. Além das sessões clínicas com a criança, realizamos encontros de orientação para compartilhar estratégias práticas de rotina, manejo comportamental, estímulo à autonomia e apoio às tarefas escolares — sempre de forma realista e acolhedora.',
  },
  {
    question: 'Quantas sessões dura a avaliação neuropsicopedagógica?',
    answer:
      'Em média, o processo avaliativo envolve de 6 a 8 encontros, incluindo a entrevista inicial com a família (anamnese), as sessões com a criança, o contato com a escola quando necessário e a sessão final de devolutiva com relatório.',
  },
  {
    question: 'Você emite relatório ou parecer para a escola e outros especialistas?',
    answer:
      'Sim! Ao final da avaliação, entregamos um relatório neuropsicopedagógico detalhado com recomendações práticas para a família, sugestões de adaptações pedagógicas para a escola e integração com neuropediatra, fonoaudióloga, terapeuta ocupacional ou psicóloga.',
  },
  {
    question: 'Preciso ter um diagnóstico médico fechado antes de agendar?',
    answer:
      'Não é necessário. Muitas famílias chegam apenas observando sinais no desenvolvimento ou na aprendizagem — e é justamente essa primeira escuta que traz tranquilidade e clareza sobre os próximos passos.',
  },
];

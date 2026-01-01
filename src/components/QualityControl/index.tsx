import Carousel, { SlideContent } from '../Carousel'

export default function QualityControl() {
const slides: SlideContent[] =  [
  {
    id: 1,
    category: 'Controle de Qualidade',
    subtitle: 'FVS • FVM • Controle Tecnológico • Controle de Cimbramento • Avaliação de Fornecedor • Checklists',
    title: 'Mobilidade para inspeções de serviço',
    features: [
      {
        title: 'App mobile exclusivo',
        description: 'Facilidade na gestão de não conformidades, registro de evidências e controle de aprovações'
      },
      {
        title: 'Integração com Produção e Custos',
        description: 'Relatório comparativo entre Avanço Físico x FVS e Boletins de fornecedores lastreados pelas inspeções de Qualidade'
      },
      {
        title: 'Indicadores gerenciais',
        description: 'Dashboards automatizados do portfólio de obras'
      }
    ],
  image: '/img/slide/9.png',
    imageAlt: 'App mobile de inspeção de serviço'
  },
  {
    id: 2,
    category: 'Controle de Qualidade',
    subtitle: 'FVS • FVM • Controle Tecnológico • Controle de Cimbramento • Avaliação de Fornecedor • Checklists',
    title: 'Recebimento de materiais otimizado',
    features: [
      {
        title: 'App mobile exclusivo',
        description: 'Leitor de código de barras para preenchimento automático do número da NF e CNPJ do fornecedor'
      },
      {
        title: 'Rastreabilidade de desvios',
        description: 'Facilidade na gestão de não conformidades, registro de evidências e controle de itens não recebidos'
      },
      {
        title: 'Indicadores gerenciais',
        description: 'Dashboards automatizados do portfólio de obras'
      }
    ],
     image: '/img/slide/10.png',
    imageAlt: 'App de recebimento de materiais'
  },
  {
    id: 3,
    category: 'Controle de Qualidade',
    subtitle: 'FVS • FVM • Controle Tecnológico • Controle de Cimbramento • Avaliação de Fornecedor • Checklists',
    title: 'Rastreabilidade para concretagens',
    features: [
      {
        title: 'Mobilidade',
        description: 'Ficha e Mapa de Concretagem diretamente no App Mobile, a partir de projetos previamente cadastrados no Portal Web'
      },
      {
        title: 'Lançamentos e controle de perdas',
        description: 'Fácil identificação da conformidade dos ensaios, do slump e do tempo de vencimento do concreto por meio de relatório de faróis'
      },
      {
        title: 'Informações consolidadas',
        description: 'Formalize tratativas para resultados abaixo do esperado, informe os responsáveis, anexe laudos e acompanhe as ocorrências'
      }
    ],
    image: '/img/slide/11.png',
    imageAlt: 'Controle tecnológico de concretagem'
  },
  {
    id: 4,
    category: 'Controle de Qualidade',
    subtitle: 'FVS • FVM • Controle Tecnológico • Controle de Cimbramento • Avaliação de Fornecedor • Checklists',
    title: 'Controle lógico de estoque para Cimbramento',
    features: [
      {
        title: 'Romaneios',
        description: 'Gestão dos romaneios de entrada e de saída, associados à Nota Fiscal preenchida no recebimento da carga'
      },
      {
        title: 'Relatório de estoque',
        description: 'Planejamento de concretagens atrelado aos recebimentos das peças: visão clara de peças à solicitar ou à devolver'
      },
      {
        title: 'Rastreio de informações',
        description: 'Argumentação necessária para negociar possíveis indenizações, embasada no registro de entradas e saídas atrelado à FVM e NF'
      }
    ],
   image: '/img/slide/12.png',
    imageAlt: 'Gestão de cimbramento'
  },
  {
    id: 5,
    category: 'Controle de Qualidade',
    subtitle: 'FVS • FVM • Controle Tecnológico • Controle de Cimbramento • Avaliação de Fornecedor • Checklists',
    title: 'Painel de desempenho de fornecedores',
    features: [
      {
        title: 'Formulário de avaliação',
        description: 'Defina critérios e atribua pesos para cada um, configurando um formulário de avaliação personalizado, com notas mensais'
      },
      {
        title: 'Integração com as inspeções de Qualidade',
        description: 'Realize as avaliações mensais dos fornecedores lastreadas pelas não conformidades apontadas em FVS e FVM'
      },
      {
        title: 'Indicadores gerenciais',
        description: 'Dashboards automatizados do portfólio de obras'
      }
    ],
     image: '/img/slide/13.png',
    imageAlt: 'Dashboard de avaliação de fornecedores'
  },
  {
    id: 6,
    category: 'Controle de Qualidade',
    subtitle: 'FVS • FVM • Controle Tecnológico • Controle de Cimbramento • Avaliação de Fornecedor • Checklists',
    title: 'Mais agilidade na inspeção de processos',
    features: [
      {
        title: 'Notificação',
        description: 'Ocorrências enviadas para o e-mail dos responsáveis'
      },
      {
        title: 'Histórico de inspeções',
        description: 'Consulta do histórico de todas as inspeções realizadas na obra, facilitando a identificação de reprovas reincidentes'
      },
      {
        title: 'Rastreabilidade',
        description: 'Simplificação na auditoria de processos e rastreabilidade das evidências'
      }
    ],
    image: '/img/slide/14.png',
    imageAlt: 'Checklists de processos'
  }
]
  return (

    <Carousel
      slides={slides}
      iconType="Award"
      backgroundColor="bg-white"
      sectionId="controle"
      
    />


  )
}
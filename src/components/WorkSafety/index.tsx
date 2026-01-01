import Carousel, { SlideContent } from '../Carousel'

export default function WorkSafety() {
const slides: SlideContent[] = [
  {
    id: 1,
    category: 'Segurança do Trabalho',
    subtitle: 'Checklist NRs • Checklist Comportamental • Checklist Máquinas e Equipamentos • Gestão de Acidentes • Controles Customizados',
    title: 'Antecipação na identificação de riscos, para agir em sua mitigação',
    features: [
      {
        title: 'Ferramenta exclusiva',
        description: 'Portal web e App mobile para inspeções, registro de ocorrências e agilidade no rastreio de informações'
      },
      {
        title: 'Relatórios',
        description: 'Relatórios exclusivos apontando reincidências e histórico de avaliações'
      },
      {
        title: 'Informações consolidadas',
        description: 'Relatórios padronizados e gerados automaticamente a partir das inspeções do App, diretamente do canteiro de obras'
      }
    ],
   image: '/img/slide/15.png',
    imageAlt: 'Checklist de segurança NRs'
  },
  {
    id: 2,
    category: 'Segurança do Trabalho',
    subtitle: 'Checklist NRs • Checklist Comportamental • Checklist Máquinas e Equipamentos • Gestão de Acidentes • Controles Customizados',
    title: 'Situações que levam a acidentes podem ser identificadas previamente',
    features: [
      {
        title: 'Monitoramento',
        description: 'Registro simples de comportamentos de risco através do App Mobile'
      },
      {
        title: 'Indicadores',
        description: 'Dashboard automatizado, apontando em tempo real os riscos mais frequentes'
      },
      {
        title: 'Definição de tratativas',
        description: 'Indicadores claros e objetivos para cobrança, comunicação e treinamentos'
      }
    ],
      image: '/img/slide/16.png',
    imageAlt: 'Checklist comportamental de segurança'
  },
  {
    id: 3,
    category: 'Segurança do Trabalho',
    subtitle: 'Checklist NRs • Checklist Comportamental • Checklist Máquinas e Equipamentos • Gestão de Acidentes • Controles Customizados',
    title: 'Facilidade na gestão de grandes volumes de inspeções',
    features: [
      {
        title: 'Organização',
        description: 'Calendário de inspeções vencidas e a vencer'
      },
      {
        title: 'Rastreabilidade de evidências',
        description: 'Registros claros e organizados de todas as inspeções realizadas'
      },
      {
        title: 'Indicadores',
        description: 'Dashboard automatizado com os principais indicadores'
      }
    ],
   image: '/img/slide/17.png',
    imageAlt: 'Checklist de máquinas e equipamentos'
  },
  {
    id: 4,
    category: 'Segurança do Trabalho',
    subtitle: 'Checklist NRs • Checklist Comportamental • Checklist Máquinas e Equipamentos • Gestão de Acidentes • Controles Customizados',
    title: 'Estatísticas como base para as tomadas de decisão',
    features: [
      {
        title: 'Acompanhamento',
        description: 'Registro detalhado de acidentes, com evidências, anexos e acompanhamento de causa raiz'
      },
      {
        title: 'Rastreabilidade de evidências',
        description: 'Armazenamento das informações em um só local, com busca ágil por meio de filtros'
      },
      {
        title: 'Indicadores',
        description: 'Dashboard visual com estatísticas dos acidentes, que retroalimentam o ciclo de gestão de segurança das obras'
      }
    ],
       image: '/img/slide/18.png',
    imageAlt: 'Gestão de acidentes de trabalho'
  },
  {
    id: 5,
    category: 'Segurança do Trabalho',
    subtitle: 'Checklist NRs • Checklist Comportamental • Checklist Máquinas e Equipamentos • Gestão de Acidentes • Controles Customizados',
    title: 'Plataforma flexível para criação de controles e checklists',
    features: [
      {
        title: 'Checklists',
        description: 'Inspeções de alojamento, procedimentos de segurança e outras inspeções customizadas'
      },
      {
        title: 'Formulários',
        description: 'Registros de paralisação da obra, de incidentes, e rondas de segurança'
      },
      {
        title: 'Indicadores operacionais de Segurança',
        description: 'Facilidade na gestão de não conformidades e análise de estatísticas dos registros'
      }
    ],
      image: '/img/slide/19.png',
    imageAlt: 'Controles customizados de segurança'
  }
]
  return (

    <Carousel
      slides={slides}
      iconType="HardHat"
      backgroundColor="bg-white"
      sectionId="seguranca"
      reverseLayout
      
    />

  )
}
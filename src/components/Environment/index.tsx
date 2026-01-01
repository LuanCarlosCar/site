import Carousel, { SlideContent } from '../Carousel'

export default function Environment() {
const slides: SlideContent[] = [
  {
    id: 1,
    category: 'Meio Ambiente',
    subtitle: 'Gestão de indicadores • Checklists',
    title: 'Principais indicadores de Meio Ambiente em uma única plataforma',
    features: [
      {
        title: 'Indicadores operacionais',
        description: 'Acompanhe mensalmente dados de consumo de água, descarte de resíduos, combustível, consumo de energia renovável e não renovável'
      },
      {
        title: 'Ranking de consumo das obras',
        description: 'Compare os dados entre diferentes obras, para análise de desvios de consumo'
      },
      {
        title: 'Gestão à vista',
        description: 'Dashboards e relatórios visuais para compor os quadros de Gestão à vista da obra'
      }
    ],
    image: '/img/slide/20.png',
    imageAlt: 'Dashboard de indicadores de meio ambiente'
  },
  {
    id: 2,
    category: 'Meio Ambiente',
    subtitle: 'Gestão de indicadores • Checklists',
    title: 'Checklists na palma da sua mão',
    features: [
      {
        title: 'Agilidade',
        description: 'Inspeções feitas no canteiro de obras, diretamente pelo App Mobile'
      },
      {
        title: 'Gestão de Ocorrências',
        description: 'Acompanhamento das tratativas para não conformidades'
      },
      {
        title: 'Relatórios',
        description: 'Relatórios padronizados e gerados automaticamente a partir das inspeções do App Mobile'
      }
    ],
   image: '/img/slide/21.png',
    imageAlt: 'App mobile de checklists ambientais'
  }
]
  return (

    <Carousel
      slides={slides}
      iconType="Leaf"
      backgroundColor="bg-white"
      sectionId="meio"  
    />

  )
}
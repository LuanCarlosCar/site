import Carousel, { SlideContent } from '../Carousel'

export default function ProductionPlanning() {
  const slides: SlideContent[] = [
    {
      id: 1,
      category: 'Planejamento de Produção',
      subtitle: 'Medição de Avanço Físico • Dashboards • Diário de Obras',
      title: 'O controle da sua obra na palma da sua mão',
      features: [
        {
          title: 'Sincronização com MS-Project',
          description: 'Cronograma sincronizado com o App de medição de avanço físico da obra e com o Portal Web'
        },
        {
          title: 'Mobilidade',
          description: 'App Mobile exclusivo para captura de dados de medição, datas reais de execução, registro de fotos, fornecedores e ocorrências'
        },
        {
          title: 'Replanejamento de atividades',
          description: 'Retroalimentação automática das metas de produção para o Engenheiro da Obra'
        }
      ],
      image: '/img/slide/1.png',
      imageAlt: 'App de medição de obra'
    },
    {
      id: 2,
      category: 'Planejamento de Produção',
      subtitle: 'Medição de Avanço Físico • Dashboards • Diário de Obras',
      title: 'Análise dos desvios de produção',
      features: [
        {
          title: 'Planejamento Semanal',
          description: 'Acompanhamento de curto prazo, com divisão semanal das metas de produção'
        },
        {
          title: 'Previsto x Realizado Mensal',
          description: 'Comparativo mês a mês do real executado com relação às curvas Planejado, Baseline Contratual e Desafio'
        },
        {
          title: 'Dashboard Gerencial',
          description: 'Dashboard automatizado com dados históricos, evolução da obra na linha do tempo, curva S, acompanhamento de datas marco e registro fotográfico.'
        }
      ],
      image: '/img/slide/2.png',
      imageAlt: 'Dashboard de produção'
    },
    {
      id: 3,
      category: 'Planejamento de Produção',
      subtitle: 'Medição de Avanço Físico • Dashboards • Diário de Obras',
      title: 'Monitoramento do dia a dia na obra',
      features: [
        {
          title: 'Integrações',
          description: 'Integração com tarefas previstas em Cronograma, inspeções em FVM, fotos do App de Medição e arquivos de catraca'
        },
        {
          title: 'Informações consolidadas',
          description: 'Registro de atividades, efetivo, equipamentos, fotos, condições climáticas e ocorrências em um relatório padronizado'
        },
        {
          title: 'Aprovações',
          description: 'Fluxo de aprovação digital configurado de acordo com os níveis de hierarquia da empresa'
        }
      ],
      image: '/img/slide/3.png',
      imageAlt: 'Diário de obras digital'
    }
  ]

  return (

    <Carousel
      slides={slides}
      iconType="TrendingUp"
      backgroundColor="bg-white"
      sectionId="planejamento"
    />


  )
}
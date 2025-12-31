import Carousel, { SlideContent } from '../Carousel'

export default function CostsAndSupplies() {
const slides: SlideContent[] = [
  {
    id: 1,
    category: 'Custos e Suprimentos',
    subtitle: 'BI de Custos • Requisição e Cotação • Plano de Aquisição • Contratos e Pedidos • Boletim de Medição',
    title: 'Agilidade na consolidação de consumo do orçamento',
    features: [
      {
        title: 'Integração com ERP',
        description: 'Dados extraídos do ERP para compor a gestão de saldos'
      },
      {
        title: 'Previsão financeira',
        description: 'Simplificação da gestão de saldos e incorridos, justificativas de desvios e cálculo do orçamento tendência'
      },
      {
        title: 'Dashboard financeiro',
        description: 'Rastreabilidade dos tipos de desvios financeiros e análise do orçamento original x orçamento tendência'
      }
    ],
    image: '/img/slide/custos-1.png',
    imageAlt: 'Dashboard de desvios financeiros'
  },
  {
    id: 2,
    category: 'Custos e Suprimentos',
    subtitle: 'BI de Custos • Requisição e Cotação • Plano de Aquisição • Contratos e Pedidos • Boletim de Medição',
    title: 'Fluidez no processo de aquisição de suprimentos',
    features: [
      {
        title: 'Gestão das solicitações',
        description: 'Sistema web para controle de requisições e Quadros de Cotação'
      },
      {
        title: 'Relatório status das aquisições',
        description: 'Criação de requisições, aprovações, quadro de cotação e conversão para contrato ou pedido de compra'
      },
      {
        title: 'Eficiência para controle de obra',
        description: 'Comunicação mais assertiva entre o setor de Suprimentos e a Obra'
      }
    ],
    image: '/img/slide/custos-2.png',
    imageAlt: 'Sistema de requisições e cotações'
  },
  {
    id: 3,
    category: 'Custos e Suprimentos',
    subtitle: 'BI de Custos • Requisição e Cotação • Plano de Aquisição • Contratos e Pedidos • Boletim de Medição',
    title: 'Materiais e serviços disponíveis para a obra no momento certo',
    features: [
      {
        title: 'Integração com o cronograma executivo',
        description: 'Cronograma de compras associado às datas limite de mobilização'
      },
      {
        title: 'Personalização',
        description: 'Definição de lead time para cada marco de contratação e por tipologia de obra'
      },
      {
        title: 'Visão centralizada para a equipe de Suprimentos',
        description: 'Elimine arquivos auxiliares em Excel, centralizando a gestão das cotações de todas as obras na plataforma'
      }
    ],
    image: '/img/slide/custos-3.png',
    imageAlt: 'Plano de aquisição integrado'
  },
  {
    id: 4,
    category: 'Custos e Suprimentos',
    subtitle: 'BI de Custos • Requisição e Cotação • Plano de Aquisição • Contratos e Pedidos • Boletim de Medição',
    title: 'Facilidade na gestão de saldos e incorridos',
    features: [
      {
        title: 'Controle de verba',
        description: 'Criação de contratos e pedidos a partir da EAP do Orçamento'
      },
      {
        title: 'Workflow de aprovação',
        description: 'Definição de hierarquia de aprovação, com possibilidade de incluir alçada baseada em valores'
      },
      {
        title: 'Consumo de saldos',
        description: 'Criação de boletins de medição para consumir saldo de contratos e criação de baixa para recebimento de pedidos'
      }
    ],
    image: '/img/slide/custos-4.png',
    imageAlt: 'Gestão de contratos e pedidos'
  },
  {
    id: 5,
    category: 'Custos e Suprimentos',
    subtitle: 'BI de Custos • Requisição e Cotação • Plano de Aquisição • Contratos e Pedidos • Boletim de Medição',
    title: 'Medição de fornecedores lastreada pela Qualidade',
    features: [
      {
        title: 'Boletim configurável',
        description: 'Planilha de medição configurada por Contrato. Possibilidade de incluir retenção, descontos e faturamento direto nos Contratos'
      },
      {
        title: 'Histórico de boletins',
        description: 'Visão consolidada de todos os boletins para cada fornecedor da obra, mês a mês'
      },
      {
        title: 'Integração com FVS',
        description: 'Medição dos fornecedores lastreadas pelas inspeções de serviço, com relatório de extrato do boletim e fichas relacionadas'
      }
    ],
    image: '/img/slide/custos-5.png',
    imageAlt: 'Boletim de medição de fornecedores'
  }
]

  return (

    <Carousel
      slides={slides}
      iconType="FileText"
      backgroundColor="bg-white"
      sectionId="custos"
      reverseLayout
    />


  )
}
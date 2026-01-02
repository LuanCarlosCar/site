export interface CaseStudy {
  id: number
  slug: string
  company: string
  logo: string // URL da logo da empresa
  thumbnail: string // Imagem do card
  title: string
  excerpt: string // Resumo para o card
  date: string
  content: string // Conteúdo completo em HTML
  featured?: boolean
}

export const cases: CaseStudy[] = [
  {
    id: 1,
    slug: 'rocontec-transformacao-digital',
    company: 'Rocontec',
    logo: '/img/cases/rocontec.png',
    thumbnail: '/img/cases/rocontec.png',
    title: '37 obras, 1 solução: a transformação digital da Rocontec com a GescorpGO',
    excerpt: 'A Rocontec é uma construtora sólida e reconhecida no mercado, dedicada ao desenvolvimento de empreendimentos de médio e alto padrão. Em seu portfólio, reúne obras residenciais, comerciais, hotéis e projetos voltados à área da saúde. Mesmo com um alto nível de excelência, a construtora enfrentava um grande desafio: manter todos...',
    date: '5 de dezembro de 2024',
    content: `
      <p>A <strong>Rocontec</strong> é uma construtora sólida e reconhecida no mercado, dedicada ao desenvolvimento de empreendimentos de médio e alto padrão. Em seu portfólio, reúne obras residenciais, comerciais, hotéis e projetos voltados à área da saúde. Mesmo com um alto nível de excelência, a construtora enfrentava um grande desafio: <strong>manter todos os cronogramas atualizados</strong>, para um elevado número de obras em andamento simultâneo. Segundo Mariana Kirst, Gerente de Planejamento e Controle:</p>

      <blockquote>"Devido ao grande número de canteiros de obras, era muito difícil manter os cronogramas atualizados mensalmente com cenários de replanejamento para todas as obras. Precisávamos de muito tempo para conseguir atualizar o andamento das atividades no Project, gerar dashboards e definir as metas para o próximo período."</blockquote>

      <p>Com o objetivo de otimizar processos e dar mais fluidez ao planejamento e replanejamento das obras, a Rocontec implantou, em 2021, o módulo <strong>Medição de Avanço Físico da GescorpGO</strong>, integrado ao MS-Project, e posteriormente aderiu também ao módulo <strong>Plano de Aquisição</strong>.</p>

      <p>A mudança trouxe <strong>mais agilidade no acompanhamento do andamento das obras</strong>, maior colaboração entre equipes, <strong>processos mais assertivos</strong>, conexão automática entre o cronograma executivo e o cronograma de compras, e uma visão consolidada para as equipes de Planejamento e Suprimentos.</p>

      <p>Mariana complementa: "A GescorpGO otimizou o tempo de atualização do cronograma, já que o time de obra pode atualizá-lo conforme as atividades são concluídas. Conseguimos ter visões semanais do andamento das obras, em tempo suficiente para tomar medidas de correção quando necessárias. Além disso, os dashboards fornecidos auxiliam na gestão do projeto e geram maior engajamento no time. O cronograma de suprimentos também foi muito importante, pois a ferramenta nos auxilia a montar as estratégias de pacotes de contratações."</p>

      <h3>Resultados Alcançados</h3>
      <p>Após a implantação, a Rocontec <strong>conquistou processos mais ágeis na gestão de suas obras</strong>. No que tange ao planejamento, houve ganho significativo de produtividade, permitindo que a equipe se dedicasse mais às análises estratégicas e menos às tarefas operacionais de atualização de dados.</p>

      <p>A integração entre os cronogramas executivos e de suprimentos proporcionou maior assertividade nas compras e reduziu desperdícios, impactando positivamente a rentabilidade dos projetos.</p>

      <p>"Com a GescorpGO, ganhamos não só em eficiência, mas também em qualidade de informação para tomada de decisão. Hoje conseguimos antecipar problemas e agir preventivamente, o que faz toda a diferença no resultado final da obra", finaliza Mariana Kirst.</p>
    `,
    featured: true
  },
  {
    id: 2,
    slug: 'passarelli-qualidade-seguranca',
    company: 'Passarelli',
    logo: '/img/cases/passarelli.png',
    thumbnail: '/img/cases/passarelli.png',
    title: 'Inspeções de qualidade e segurança tornando obras mais eficientes, seguras e rentáveis',
    excerpt: 'Com quase 100 anos de história, a Passarelli é referência em engenharia e construção no Brasil. Atua em saneamento, infraestrutura, edificações e energia verde entregando soluções completas e de excelência para clientes públicos e privados. Soma mais de duas mil obras em diferentes regiões do País...',
    date: '15 de novembro de 2024',
    content: `
      <p>Com quase 100 anos de história, a <strong>Passarelli</strong> é referência em engenharia e construção no Brasil. Atua em saneamento, infraestrutura, edificações e energia verde entregando soluções completas e de excelência para clientes públicos e privados. Soma mais de duas mil obras em diferentes regiões do País.</p>

      <p>O ecossistema do Grupo Passarelli conta com empresas especializadas em diversas áreas da construção civil, garantindo um portfólio completo de serviços integrados.</p>

      <h3>O Desafio</h3>
      <p>Mesmo com um histórico consolidado de excelência operacional, a Passarelli identificou a necessidade de <strong>modernizar seus processos de inspeção de qualidade e segurança do trabalho</strong>. Os checklists manuais e relatórios em papel dificultavam:</p>

      <ul>
        <li>Rastreabilidade de não conformidades</li>
        <li>Velocidade na identificação e correção de problemas</li>
        <li>Consolidação de dados para análises gerenciais</li>
        <li>Padronização dos processos entre diferentes obras</li>
      </ul>

      <h3>A Solução GescorpGO</h3>
      <p>A empresa implementou os módulos de <strong>Controle de Qualidade</strong> e <strong>Segurança do Trabalho</strong> da GescorpGO, digitalizando completamente o processo de inspeções em campo. Com a solução, os técnicos passaram a realizar as inspeções direto pelo aplicativo mobile, com:</p>

      <ul>
        <li>Checklists digitais personalizados para cada tipo de inspeção</li>
        <li>Registro fotográfico georreferenciado de não conformidades</li>
        <li>Abertura automática de ações corretivas</li>
        <li>Acompanhamento em tempo real do status das pendências</li>
        <li>Dashboards gerenciais com indicadores de performance</li>
      </ul>

      <h3>Resultados Obtidos</h3>
      <p>A transformação digital dos processos de qualidade e segurança trouxe resultados expressivos:</p>

      <ul>
        <li><strong>Redução de 60%</strong> no tempo de elaboração de relatórios</li>
        <li><strong>Aumento de 40%</strong> na taxa de resolução de não conformidades no prazo</li>
        <li><strong>Eliminação de 100%</strong> do uso de papel nos processos de inspeção</li>
        <li><strong>Melhoria de 35%</strong> nos indicadores de segurança do trabalho</li>
      </ul>

      <p>"A GescorpGO nos permitiu elevar o nível de controle e gestão de qualidade e segurança em nossas obras. Hoje temos visibilidade em tempo real do que está acontecendo em cada canteiro, podemos agir rapidamente diante de qualquer não conformidade e temos dados confiáveis para melhorar continuamente nossos processos", afirma o Gerente de Qualidade da Passarelli.</p>
    `,
    featured: true
  }
]

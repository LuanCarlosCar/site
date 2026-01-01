import StatsImage from './components/StatsImage'
import StatsContent from './components/StatsContent'

export default function Stats() {
  const stats = [
    { value: 1900, label: 'Canteiros', suffix: '+' },
    { value: 10450, label: 'Usuários', suffix: '+' }
  ]

  return (
    <section className="relative py-16 lg:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <StatsImage />
          <StatsContent
            title="Invista na eficiência de processos"
            description="Transforme a gestão de dados do canteiro, com ferramentas exclusivas para trazer mobilidade, rastreabilidade e controle detalhado, permitindo alta visibilidade dos processos da construção civil."
            stats={stats}
          />
        </div>
      </div>
    </section>
  )
}

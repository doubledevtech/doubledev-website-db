import Image from 'next/image'

export default function About() {
  return (
    <section id="about" className="py-20 bg-slate-800/50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <div className="mb-8">
              <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">
                Sobre Nós
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mt-2 mb-6">
                Nossa <span className="text-cyan-400">Motivação</span> e <span className="text-cyan-400">Propósito</span>
              </h2>
            </div>

            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <p>
                A <strong className="text-white">DoubleDev</strong> nasceu da paixão por tecnologia e do desejo de 
                democratizar o acesso a soluções digitais de qualidade para pequenos e médios empresários.
              </p>

              <p>
                Entendemos que <strong className="text-cyan-400">MEIs, IEs e MEs</strong> enfrentam desafios únicos 
                no mundo digital. Por isso, desenvolvemos soluções sob medida que combinam 
                <strong className="text-white"> inovação, qualidade e acessibilidade</strong>.
              </p>

              <p>
                Nossa missão é <strong className="text-cyan-400">transformar ideias em realidade digital</strong>, 
                oferecendo websites modernos, responsivos e otimizados que impulsionam o crescimento 
                dos nossos clientes no ambiente online.
              </p>

              <div className="bg-slate-900/50 p-6 rounded-lg border border-cyan-500/20 mt-8">
                <h3 className="text-xl font-bold text-white mb-4">Nossos Valores</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <span className="text-gray-300">Qualidade Premium</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <span className="text-gray-300">Preços Justos</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <span className="text-gray-300">Suporte Dedicado</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <span className="text-gray-300">Inovação Constante</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400 mb-2">50+</div>
                <div className="text-gray-400 text-sm">Projetos Entregues</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400 mb-2">100%</div>
                <div className="text-gray-400 text-sm">Clientes Satisfeitos</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400 mb-2">24/7</div>
                <div className="text-gray-400 text-sm">Suporte Disponível</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative w-full h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              {/* Placeholder for company image */}
              <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-32 h-32 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <span className="text-white text-4xl font-bold">DD</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">DoubleDev Team</h3>
                  <p className="text-gray-300">Especialistas em Tecnologia</p>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-cyan-400/20 rounded-full blur-xl"></div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -right-4 top-1/4 bg-slate-900 p-4 rounded-lg shadow-xl border border-cyan-500/20 hidden lg:block">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
                <div>
                  <div className="text-white font-semibold">Projeto Concluído</div>
                  <div className="text-gray-400 text-sm">Site E-commerce</div>
                </div>
              </div>
            </div>

            <div className="absolute -left-4 bottom-1/4 bg-slate-900 p-4 rounded-lg shadow-xl border border-cyan-500/20 hidden lg:block">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">⚡</span>
                </div>
                <div>
                  <div className="text-white font-semibold">Performance</div>
                  <div className="text-gray-400 text-sm">99% Uptime</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="mt-20 text-center">
          <div className="max-w-4xl mx-auto">
            <blockquote className="text-2xl lg:text-3xl font-light text-white italic leading-relaxed">
              &ldquo;Acreditamos que toda empresa, independente do tamanho, merece ter uma 
              <span className="text-cyan-400 font-semibold"> presença digital profissional</span> 
              que reflita a qualidade de seus produtos e serviços.&rdquo;
            </blockquote>
            <div className="mt-6">
              <div className="text-cyan-400 font-semibold">Flávio Lima</div>
              <div className="text-gray-400">Consultor Comercial - DoubleDev</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


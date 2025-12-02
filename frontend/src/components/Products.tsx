import Image from 'next/image'

export default function Products() {
  const products = [
    {
      id: 1,
      title: 'Site Institucional',
      description: 'Apresente sua empresa de forma profissional com um site moderno e responsivo.',
      features: ['Design Responsivo', 'SEO Otimizado', 'Painel Administrativo', 'Suporte 24/7'],
      price: 'A partir de R$ 899',
      image: '/api/placeholder/400/300',
      popular: false
    },
    {
      id: 2,
      title: 'E-commerce / Loja Virtual',
      description: 'Venda online com uma loja virtual completa e segura para seus produtos.',
      features: ['Catálogo de Produtos', 'Carrinho de Compras', 'Gateway de Pagamento', 'Gestão de Estoque'],
      price: 'A partir de R$ 1.899',
      image: '/api/placeholder/400/300',
      popular: true
    },
    {
      id: 3,
      title: 'Landing Page',
      description: 'Páginas de conversão otimizadas para campanhas de marketing e captação de leads.',
      features: ['Alta Conversão', 'Formulários Integrados', 'Analytics', 'A/B Testing'],
      price: 'A partir de R$ 599',
      image: '/api/placeholder/400/300',
      popular: false
    },
    {
      id: 4,
      title: 'Blog Profissional',
      description: 'Compartilhe conhecimento e atraia mais clientes com um blog otimizado.',
      features: ['CMS Intuitivo', 'SEO Avançado', 'Comentários', 'Newsletter'],
      price: 'A partir de R$ 699',
      image: '/api/placeholder/400/300',
      popular: false
    },
    {
      id: 5,
      title: 'Catálogo Digital',
      description: 'Apresente seus produtos de forma elegante com um catálogo digital interativo.',
      features: ['Galeria de Imagens', 'Filtros Avançados', 'WhatsApp Integrado', 'Mobile First'],
      price: 'A partir de R$ 799',
      image: '/api/placeholder/400/300',
      popular: false
    },
    {
      id: 6,
      title: 'One Page',
      description: 'Site completo em uma única página, ideal para negócios focados e objetivos.',
      features: ['Design Moderno', 'Seções Organizadas', 'Call-to-Actions', 'Carregamento Rápido'],
      price: 'A partir de R$ 499',
      image: '/api/placeholder/400/300',
      popular: false
    }
  ]

  return (
    <section id="products" className="py-20 bg-slate-900/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">
            Nossos Produtos
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mt-2 mb-6">
            Soluções <span className="text-cyan-400">Completas</span> para seu Negócio
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Oferecemos uma gama completa de serviços de desenvolvimento web, 
            desde sites institucionais até e-commerce complexos, todos otimizados para performance e conversão.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className={`relative bg-slate-800/50 rounded-2xl p-6 border transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-2xl ${
                product.popular 
                  ? 'border-cyan-400 shadow-lg shadow-cyan-400/20' 
                  : 'border-slate-700 hover:border-cyan-500/50'
              }`}
            >
              {/* Popular Badge */}
              {product.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Mais Popular
                  </span>
                </div>
              )}

              {/* Product Image Placeholder */}
              <div className="w-full h-48 bg-gradient-to-br from-slate-700 to-slate-900 rounded-lg mb-6 flex items-center justify-center overflow-hidden">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg mx-auto mb-3 flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">{product.id}</span>
                  </div>
                  <div className="text-gray-400 text-sm">Preview do {product.title}</div>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white">{product.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{product.description}</p>

                {/* Features */}
                <div className="space-y-2">
                  {product.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <span className="text-cyan-400 text-sm">✓</span>
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Price */}
                <div className="pt-4 border-t border-slate-700">
                  <div className="text-2xl font-bold text-cyan-400 mb-4">{product.price}</div>
                  
                  {/* Action Buttons */}
                  <div className="space-y-3">
                    <button className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-3 rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105">
                      Solicitar Orçamento
                    </button>
                    <button className="w-full border border-cyan-400 text-cyan-400 py-2 rounded-lg font-medium hover:bg-cyan-400 hover:text-slate-900 transition-all duration-300">
                      Ver Exemplo
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700">
            <h3 className="text-2xl font-bold text-white mb-4">
              Não encontrou o que procura?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Desenvolvemos soluções personalizadas para atender às necessidades específicas do seu negócio. 
              Entre em contato e vamos conversar sobre seu projeto!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all duration-300">
                Projeto Personalizado
              </button>
              <button className="border border-cyan-400 text-cyan-400 px-8 py-3 rounded-lg font-semibold hover:bg-cyan-400 hover:text-slate-900 transition-all duration-300">
                Falar com Consultor
              </button>
            </div>
          </div>
        </div>

        {/* Process Steps */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold text-white text-center mb-12">
            Como <span className="text-cyan-400">Trabalhamos</span>
          </h3>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Briefing', description: 'Entendemos suas necessidades e objetivos' },
              { step: '02', title: 'Planejamento', description: 'Criamos a estratégia e arquitetura do projeto' },
              { step: '03', title: 'Desenvolvimento', description: 'Codificamos com as melhores práticas' },
              { step: '04', title: 'Entrega', description: 'Testamos, otimizamos e colocamos no ar' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">{item.step}</span>
                </div>
                <h4 className="text-white font-semibold text-lg mb-2">{item.title}</h4>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}


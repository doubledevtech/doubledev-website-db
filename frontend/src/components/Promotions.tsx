'use client'

import { useState, useEffect } from 'react'

export default function Promotions() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const promotions = [
    {
      id: 1,
      title: 'Landing Page + SEO',
      originalPrice: 'R$ 899',
      promoPrice: 'R$ 599',
      discount: '33%',
      description: 'Landing page otimizada para conversão + configuração completa de SEO',
      features: ['Design Responsivo', 'SEO On-Page', 'Google Analytics', 'Formulário de Contato'],
      validUntil: '31/12/2024',
      image: '/api/placeholder/400/300'
    },
    {
      id: 2,
      title: 'Site Institucional Completo',
      originalPrice: 'R$ 1.299',
      promoPrice: 'R$ 899',
      discount: '31%',
      description: 'Site institucional profissional com até 5 páginas e painel administrativo',
      features: ['Até 5 Páginas', 'Painel Admin', 'Blog Integrado', 'Certificado SSL'],
      validUntil: '31/12/2024',
      image: '/api/placeholder/400/300'
    },
    {
      id: 3,
      title: 'E-commerce Starter',
      originalPrice: 'R$ 2.499',
      promoPrice: 'R$ 1.899',
      discount: '24%',
      description: 'Loja virtual completa com até 50 produtos e gateway de pagamento',
      features: ['Até 50 Produtos', 'Gateway Pagamento', 'Gestão Estoque', 'Relatórios'],
      validUntil: '31/12/2024',
      image: '/api/placeholder/400/300'
    },
    {
      id: 4,
      title: 'Pacote Completo PME',
      originalPrice: 'R$ 1.899',
      promoPrice: 'R$ 1.299',
      discount: '32%',
      description: 'Site + Blog + Catálogo Digital - solução completa para pequenas empresas',
      features: ['Site Institucional', 'Blog Profissional', 'Catálogo Digital', 'Suporte 6 meses'],
      validUntil: '31/12/2024',
      image: '/api/placeholder/400/300'
    }
  ]

  // Auto-play do carrossel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % promotions.length)
    }, 6000)

    return () => clearInterval(timer)
  }, [promotions.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % promotions.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + promotions.length) % promotions.length)
  }

  return (
    <section id="promotions" className="py-20 bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-900">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">
            Ofertas Especiais
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mt-2 mb-6">
            <span className="text-cyan-400">Promoções</span> Imperdíveis
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Aproveite nossas ofertas especiais e tenha seu site profissional com desconto exclusivo. 
            Ofertas por tempo limitado!
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-6xl mx-auto">
          <div className="overflow-hidden rounded-2xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {promotions.map((promo) => (
                <div key={promo.id} className="w-full flex-shrink-0">
                  <div className="bg-slate-800/50 border border-cyan-500/20 rounded-2xl p-8 mx-4">
                    <div className="grid lg:grid-cols-2 gap-8 items-center">
                      {/* Content */}
                      <div>
                        {/* Discount Badge */}
                        <div className="inline-flex items-center bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-bold mb-6">
                          <span className="mr-2">🔥</span>
                          {promo.discount} OFF
                        </div>

                        <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                          {promo.title}
                        </h3>

                        <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                          {promo.description}
                        </p>

                        {/* Features */}
                        <div className="space-y-3 mb-8">
                          {promo.features.map((feature, index) => (
                            <div key={index} className="flex items-center space-x-3">
                              <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-xs font-bold">✓</span>
                              </div>
                              <span className="text-gray-300">{feature}</span>
                            </div>
                          ))}
                        </div>

                        {/* Pricing */}
                        <div className="flex items-center space-x-4 mb-6">
                          <span className="text-gray-400 line-through text-xl">{promo.originalPrice}</span>
                          <span className="text-3xl font-bold text-cyan-400">{promo.promoPrice}</span>
                          <span className="bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
                            ECONOMIZE {promo.discount}
                          </span>
                        </div>

                        {/* Validity */}
                        <div className="text-yellow-400 text-sm mb-6 flex items-center space-x-2">
                          <span>⏰</span>
                          <span>Oferta válida até {promo.validUntil}</span>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4">
                          <button className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-4 rounded-lg font-bold hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 shadow-lg">
                            Aproveitar Oferta
                          </button>
                          <button className="border-2 border-cyan-400 text-cyan-400 px-8 py-4 rounded-lg font-semibold hover:bg-cyan-400 hover:text-slate-900 transition-all duration-300">
                            Mais Detalhes
                          </button>
                        </div>
                      </div>

                      {/* Image/Visual */}
                      <div className="relative">
                        <div className="w-full h-80 bg-gradient-to-br from-slate-700 to-slate-900 rounded-xl flex items-center justify-center overflow-hidden">
                          <div className="text-center p-6">
                            <div className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl mx-auto mb-4 flex items-center justify-center">
                              <span className="text-white text-2xl font-bold">{promo.id}</span>
                            </div>
                            <h4 className="text-xl font-bold text-white mb-2">{promo.title}</h4>
                            <div className="text-cyan-400 font-bold text-2xl">{promo.promoPrice}</div>
                          </div>
                        </div>

                        {/* Floating Discount Badge */}
                        <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                          <span className="text-white font-bold text-sm">-{promo.discount}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-slate-800/80 text-white p-3 rounded-full hover:bg-slate-700 transition-colors z-10"
          >
            ←
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-slate-800/80 text-white p-3 rounded-full hover:bg-slate-700 transition-colors z-10"
          >
            →
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-3 mt-8">
            {promotions.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-cyan-400 w-8' 
                    : 'bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              🚀 Não perca essas oportunidades!
            </h3>
            <p className="text-gray-300 mb-6 text-lg">
              Ofertas especiais com desconto de até 33%. Entre em contato agora e garante seu projeto com preço promocional.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/5553991596464?text=Olá! Gostaria de saber mais sobre as promoções do site."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 text-white px-8 py-4 rounded-lg font-bold hover:bg-green-600 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <span>📱</span>
                <span>WhatsApp - Aproveitar Agora</span>
              </a>
              <button className="border-2 border-cyan-400 text-cyan-400 px-8 py-4 rounded-lg font-semibold hover:bg-cyan-400 hover:text-slate-900 transition-all duration-300">
                Ver Todas as Ofertas
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


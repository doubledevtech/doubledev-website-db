'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)

  // Imagens do carrossel (placeholder por enquanto)
  const slides = [
    {
      id: 1,
      image: '/api/placeholder/1200/600',
      title: 'Desenvolvimento Web Moderno',
      description: 'Criamos sites responsivos e aplicações web de alta performance'
    },
    {
      id: 2,
      image: '/api/placeholder/1200/600',
      title: 'Soluções para PMEs',
      description: 'Especializados em tecnologia para Micro e Pequenas Empresas'
    },
    {
      id: 3,
      image: '/api/placeholder/1200/600',
      title: 'Inovação e Qualidade',
      description: 'Transformamos suas ideias em realidade digital'
    }
  ]

  // Auto-play do carrossel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [slides.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Network Animation */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-blue-400 rounded-full animate-ping"></div>
        <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-cyan-300 rounded-full animate-pulse"></div>
        <div className="absolute top-2/3 right-1/4 w-1 h-1 bg-blue-300 rounded-full animate-ping"></div>
        
        {/* Network Lines */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <path
            d="M 25% 25% L 75% 33% L 33% 75% L 66% 25% Z"
            stroke="url(#lineGradient)"
            strokeWidth="1"
            fill="none"
            className="animate-pulse"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="mb-6">
              <div className="inline-flex items-center space-x-3 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-2xl">DD</span>
                </div>
                <div>
                  <h1 className="text-4xl lg:text-6xl font-bold text-white mb-2">
                    Double <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">DEV</span>
                  </h1>
                  <p className="text-cyan-300 text-lg font-medium">Soluções em Tecnologia</p>
                </div>
              </div>
            </div>

            <h2 className="text-2xl lg:text-4xl font-bold text-white mb-6 leading-tight">
              Transformamos suas <span className="text-cyan-400">ideias</span> em 
              <br className="hidden lg:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400"> realidade digital</span>
            </h2>

            <p className="text-gray-300 text-lg mb-8 max-w-2xl">
              Especializados em desenvolvimento web para PMEs (MEI, IE, ME). 
              Criamos sites modernos, responsivos e otimizados para impulsionar seu negócio.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-4 rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Solicitar Orçamento
              </button>
              <button className="border-2 border-cyan-400 text-cyan-400 px-8 py-4 rounded-lg font-semibold hover:bg-cyan-400 hover:text-slate-900 transition-all duration-300">
                Ver Portfólio
              </button>
            </div>

            {/* Services List */}
            <div className="mt-12 grid grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center space-x-2 text-gray-300">
                <span className="text-cyan-400">✓</span>
                <span>Sites Responsivos</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <span className="text-cyan-400">✓</span>
                <span>E-commerce</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <span className="text-cyan-400">✓</span>
                <span>Landing Pages</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <span className="text-cyan-400">✓</span>
                <span>Blogs</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <span className="text-cyan-400">✓</span>
                <span>Catálogos</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <span className="text-cyan-400">✓</span>
                <span>Sites Institucionais</span>
              </div>
            </div>
          </div>

          {/* Carousel */}
          <div className="relative">
            <div className="relative w-full h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              {slides.map((slide, index) => (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-opacity duration-1000 ${
                    index === currentSlide ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                        <span className="text-white text-3xl font-bold">{slide.id}</span>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-4">{slide.title}</h3>
                      <p className="text-gray-300">{slide.description}</p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
              >
                ←
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
              >
                →
              </button>

              {/* Dots Indicator */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentSlide ? 'bg-cyan-400' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-cyan-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-cyan-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}


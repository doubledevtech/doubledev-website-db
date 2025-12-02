'use client'

import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-700">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">DD</span>
              </div>
              <div>
                <h3 className="text-white font-bold text-xl">
                  Double <span className="text-cyan-400">DEV</span>
                </h3>
                <p className="text-gray-400 text-sm">Soluções em Tecnologia</p>
              </div>
            </div>
            
            <p className="text-gray-300 mb-6 leading-relaxed max-w-md">
              Especializados em desenvolvimento web para PMEs (MEI, IE, ME). 
              Transformamos suas ideias em realidade digital com qualidade e inovação.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-300">
                <span className="text-cyan-400">📞</span>
                <span>(53) 99159-6464</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <span className="text-cyan-400">✉️</span>
                <span>flavio.lima@doubledev.com.br</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <span className="text-cyan-400">🌐</span>
                <span>www.doubledev.com.br</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-6">Links Rápidos</h4>
            <nav className="space-y-3">
              <Link href="#home" className="block text-gray-300 hover:text-cyan-400 transition-colors">
                Home
              </Link>
              <Link href="#about" className="block text-gray-300 hover:text-cyan-400 transition-colors">
                Sobre
              </Link>
              <Link href="#products" className="block text-gray-300 hover:text-cyan-400 transition-colors">
                Produtos
              </Link>
              <Link href="#promotions" className="block text-gray-300 hover:text-cyan-400 transition-colors">
                Promoções
              </Link>
              <Link href="#contact" className="block text-gray-300 hover:text-cyan-400 transition-colors">
                Contato
              </Link>
            </nav>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-6">Nossos Serviços</h4>
            <div className="space-y-3">
              <div className="text-gray-300">Sites Institucionais</div>
              <div className="text-gray-300">E-commerce</div>
              <div className="text-gray-300">Landing Pages</div>
              <div className="text-gray-300">Blogs Profissionais</div>
              <div className="text-gray-300">Catálogos Digitais</div>
              <div className="text-gray-300">One Page</div>
            </div>
          </div>
        </div>

        {/* Social Links & Bottom */}
        <div className="border-t border-slate-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Social Links */}
            <div className="flex items-center space-x-6">
              <span className="text-gray-400">Siga-nos:</span>
              <div className="flex space-x-4">
                <a
                  href="https://facebook.com/doubledev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors group"
                  title="Facebook"
                >
                  <span className="text-white text-lg group-hover:scale-110 transition-transform">📘</span>
                </a>
                <a
                  href="https://instagram.com/doubledev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center hover:from-purple-600 hover:to-pink-600 transition-colors group"
                  title="Instagram"
                >
                  <span className="text-white text-lg group-hover:scale-110 transition-transform">📷</span>
                </a>
                <a
                  href="https://linkedin.com/company/doubledev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-blue-700 rounded-lg flex items-center justify-center hover:bg-blue-800 transition-colors group"
                  title="LinkedIn"
                >
                  <span className="text-white text-lg group-hover:scale-110 transition-transform">💼</span>
                </a>
                <a
                  href="https://wa.me/5553991596464"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center hover:bg-green-600 transition-colors group"
                  title="WhatsApp"
                >
                  <span className="text-white text-lg group-hover:scale-110 transition-transform">📱</span>
                </a>
              </div>
            </div>

            {/* Copyright */}
            <div className="text-gray-400 text-sm text-center md:text-right">
              <p>&copy; 2024 DoubleDev. Todos os direitos reservados.</p>
              <p className="mt-1">
                Desenvolvido com ❤️ por{' '}
                <span className="text-cyan-400 font-semibold">DoubleDev</span>
              </p>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 pt-6 border-t border-slate-700">
          <div className="grid md:grid-cols-3 gap-6 text-center md:text-left">
            <div>
              <h5 className="text-white font-semibold mb-2">🚀 Entrega Rápida</h5>
              <p className="text-gray-400 text-sm">Projetos entregues em até 15 dias úteis</p>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-2">🛡️ Garantia Total</h5>
              <p className="text-gray-400 text-sm">6 meses de suporte e manutenção gratuita</p>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-2">💰 Preço Justo</h5>
              <p className="text-gray-400 text-sm">Soluções acessíveis para pequenas empresas</p>
            </div>
          </div>
        </div>

        {/* Back to Top */}
        <div className="text-center mt-8">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center space-x-2 text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            <span>↑</span>
            <span>Voltar ao Topo</span>
          </button>
        </div>
      </div>
    </footer>
  )
}


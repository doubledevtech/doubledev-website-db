'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Implementar lógica de busca aqui
    console.log('Buscar por:', searchQuery)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-blue-500/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">DD</span>
            </div>
            <div>
              <h1 className="text-white font-bold text-xl">
                Double <span className="text-cyan-400">DEV</span>
              </h1>
              <p className="text-gray-400 text-xs">Soluções em Tecnologia</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="#home" className="text-white hover:text-cyan-400 transition-colors">
              Home
            </Link>
            <Link href="#about" className="text-white hover:text-cyan-400 transition-colors">
              Sobre
            </Link>
            <Link href="#products" className="text-white hover:text-cyan-400 transition-colors">
              Produtos
            </Link>
            <Link href="#promotions" className="text-white hover:text-cyan-400 transition-colors">
              Promoções
            </Link>
            <Link href="#contact" className="text-white hover:text-cyan-400 transition-colors">
              Contato
            </Link>
          </nav>

          {/* Search and Social Links */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Search */}
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Buscar..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-slate-800 text-white px-4 py-2 rounded-lg border border-slate-700 focus:border-cyan-400 focus:outline-none w-48"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-cyan-400"
              >
                🔍
              </button>
            </form>

            {/* Social Links */}
            <div className="flex items-center space-x-3">
              <a
                href="https://facebook.com/doubledev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                📘
              </a>
              <a
                href="https://instagram.com/doubledev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-pink-400 transition-colors"
              >
                📷
              </a>
              <a
                href="https://linkedin.com/company/doubledev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-500 transition-colors"
              >
                💼
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white"
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-0.5'}`}></span>
              <span className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
              <span className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-slate-700">
            <nav className="flex flex-col space-y-4 mt-4">
              <Link href="#home" className="text-white hover:text-cyan-400 transition-colors">
                Home
              </Link>
              <Link href="#about" className="text-white hover:text-cyan-400 transition-colors">
                Sobre
              </Link>
              <Link href="#products" className="text-white hover:text-cyan-400 transition-colors">
                Produtos
              </Link>
              <Link href="#promotions" className="text-white hover:text-cyan-400 transition-colors">
                Promoções
              </Link>
              <Link href="#contact" className="text-white hover:text-cyan-400 transition-colors">
                Contato
              </Link>
            </nav>

            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="mt-4">
              <input
                type="text"
                placeholder="Buscar..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-slate-800 text-white px-4 py-2 rounded-lg border border-slate-700 focus:border-cyan-400 focus:outline-none w-full"
              />
            </form>

            {/* Mobile Social Links */}
            <div className="flex items-center space-x-6 mt-4">
              <a
                href="https://facebook.com/doubledev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                📘 Facebook
              </a>
              <a
                href="https://instagram.com/doubledev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-pink-400 transition-colors"
              >
                📷 Instagram
              </a>
              <a
                href="https://linkedin.com/company/doubledev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-500 transition-colors"
              >
                💼 LinkedIn
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}


'use client'

import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    nome: '',
    sobrenome: '',
    email: '',
    telefone: '',
    whatsapp: '',
    mensagem: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({
          nome: '',
          sobrenome: '',
          email: '',
          telefone: '',
          whatsapp: '',
          mensagem: ''
        })
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('Erro ao enviar formulário:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-20 bg-slate-800/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">
            Entre em Contato
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mt-2 mb-6">
            Vamos <span className="text-cyan-400">Conversar</span> sobre seu Projeto
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Estamos prontos para transformar suas ideias em realidade digital. 
            Entre em contato conosco e receba um orçamento personalizado sem compromisso.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">
                Fale Conosco Diretamente
              </h3>
              <p className="text-gray-300 mb-8 leading-relaxed">
                Nossa equipe está sempre disponível para esclarecer suas dúvidas e 
                ajudar você a escolher a melhor solução para seu negócio.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-6">
              {/* Phone */}
              <div className="flex items-center space-x-4 p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xl">📞</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold">Telefone</h4>
                  <p className="text-gray-300">(53) 99159-6464</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center space-x-4 p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xl">✉️</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold">E-mail</h4>
                  <p className="text-gray-300">flavio.lima@doubledev.com.br</p>
                </div>
              </div>

              {/* Website */}
              <div className="flex items-center space-x-4 p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-cyan-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xl">🌐</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold">Website</h4>
                  <p className="text-gray-300">www.doubledev.com.br</p>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-center space-x-4 p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xl">📱</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold">WhatsApp</h4>
                  <p className="text-gray-300">(53) 99159-6464</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-8 border-t border-slate-700">
              <h4 className="text-white font-semibold mb-4">Siga-nos nas Redes Sociais</h4>
              <div className="flex space-x-4">
                <a
                  href="https://facebook.com/doubledev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors"
                >
                  <span className="text-white text-xl">📘</span>
                </a>
                <a
                  href="https://instagram.com/doubledev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center hover:from-purple-600 hover:to-pink-600 transition-colors"
                >
                  <span className="text-white text-xl">📷</span>
                </a>
                <a
                  href="https://linkedin.com/company/doubledev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center hover:bg-blue-800 transition-colors"
                >
                  <span className="text-white text-xl">💼</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-slate-900/50 rounded-2xl p-8 border border-slate-700">
            <h3 className="text-2xl font-bold text-white mb-6">
              Envie sua Mensagem
            </h3>

            {submitStatus === 'success' && (
              <div className="bg-green-500/20 border border-green-500 text-green-400 p-4 rounded-lg mb-6">
                ✅ Mensagem enviada com sucesso! Entraremos em contato em breve.
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="bg-red-500/20 border border-red-500 text-red-400 p-4 rounded-lg mb-6">
                ❌ Erro ao enviar mensagem. Tente novamente ou entre em contato via WhatsApp.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nome e Sobrenome */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="nome" className="block text-white font-medium mb-2">
                    Nome *
                  </label>
                  <input
                    type="text"
                    id="nome"
                    name="nome"
                    value={formData.nome}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-800 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-cyan-400 focus:outline-none transition-colors"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label htmlFor="sobrenome" className="block text-white font-medium mb-2">
                    Sobrenome *
                  </label>
                  <input
                    type="text"
                    id="sobrenome"
                    name="sobrenome"
                    value={formData.sobrenome}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-800 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-cyan-400 focus:outline-none transition-colors"
                    placeholder="Seu sobrenome"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-white font-medium mb-2">
                  E-mail *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-800 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-cyan-400 focus:outline-none transition-colors"
                  placeholder="seu@email.com"
                />
              </div>

              {/* Telefone e WhatsApp */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="telefone" className="block text-white font-medium mb-2">
                    Telefone *
                  </label>
                  <input
                    type="tel"
                    id="telefone"
                    name="telefone"
                    value={formData.telefone}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-800 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-cyan-400 focus:outline-none transition-colors"
                    placeholder="(00) 00000-0000"
                  />
                </div>
                <div>
                  <label htmlFor="whatsapp" className="block text-white font-medium mb-2">
                    WhatsApp *
                  </label>
                  <input
                    type="tel"
                    id="whatsapp"
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-800 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-cyan-400 focus:outline-none transition-colors"
                    placeholder="(00) 00000-0000"
                  />
                </div>
              </div>

              {/* Mensagem */}
              <div>
                <label htmlFor="mensagem" className="block text-white font-medium mb-2">
                  Mensagem
                </label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  value={formData.mensagem}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-slate-800 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-cyan-400 focus:outline-none transition-colors resize-vertical"
                  placeholder="Conte-nos sobre seu projeto..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-4 rounded-lg font-bold hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
              </button>
            </form>

            {/* Alternative Contact */}
            <div className="mt-8 pt-6 border-t border-slate-700 text-center">
              <p className="text-gray-400 mb-4">Ou entre em contato diretamente:</p>
              <a
                href="https://wa.me/5553991596464?text=Olá! Gostaria de saber mais sobre os serviços da DoubleDev."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors"
              >
                <span>📱</span>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { nome, sobrenome, email, telefone, whatsapp, mensagem } = body

    // Validação básica
    if (!nome || !sobrenome || !email || !telefone || !whatsapp) {
      return NextResponse.json(
        { error: 'Todos os campos obrigatórios devem ser preenchidos' },
        { status: 400 }
      )
    }

    // Validação de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Email inválido' },
        { status: 400 }
      )
    }

    // Aqui você pode integrar com:
    // 1. Banco de dados (Supabase, PlanetScale, etc.)
    // 2. Serviço de email (Resend, SendGrid, etc.)
    // 3. Webhook para notificações
    
    // Por enquanto, vamos simular o salvamento
    console.log('Novo contato recebido:', {
      nome,
      sobrenome,
      email,
      telefone,
      whatsapp,
      mensagem,
      timestamp: new Date().toISOString()
    })

    // Simular delay de processamento
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Resposta de sucesso
    return NextResponse.json({
      message: 'Mensagem enviada com sucesso!',
      contact: {
        nome,
        sobrenome,
        email,
        timestamp: new Date().toISOString()
      }
    }, { status: 201 })

  } catch (error) {
    console.error('Erro ao processar contato:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'API de contato da DoubleDev está funcionando!',
    endpoints: {
      POST: '/api/contact - Enviar mensagem de contato'
    }
  })
}


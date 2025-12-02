const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { PrismaClient } = require('./generated/prisma');

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'DoubleDev API está funcionando!' });
});

// Rota para salvar contatos
app.post('/api/contact', async (req, res) => {
  try {
    const { nome, sobrenome, email, telefone, whatsapp } = req.body;

    // Validação básica
    if (!nome || !sobrenome || !email || !telefone || !whatsapp) {
      return res.status(400).json({ 
        error: 'Todos os campos são obrigatórios' 
      });
    }

    // Criar contato no banco
    const contact = await prisma.contact.create({
      data: {
        nome,
        sobrenome,
        email,
        telefone,
        whatsapp
      }
    });

    res.status(201).json({ 
      message: 'Contato salvo com sucesso!',
      contact: {
        id: contact.id,
        nome: contact.nome,
        sobrenome: contact.sobrenome,
        email: contact.email
      }
    });
  } catch (error) {
    console.error('Erro ao salvar contato:', error);
    res.status(500).json({ 
      error: 'Erro interno do servidor' 
    });
  }
});

// Rota para listar contatos (para administração)
app.get('/api/contacts', async (req, res) => {
  try {
    const contacts = await prisma.contact.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });
    res.json(contacts);
  } catch (error) {
    console.error('Erro ao buscar contatos:', error);
    res.status(500).json({ 
      error: 'Erro interno do servidor' 
    });
  }
});

// Iniciar servidor
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit();
});


# 💰 API - DevBills

API desenvolvida em **Node.js + TypeScript + Prisma** para gerenciamento de transações financeiras.  
Este projeto faz parte do sistema **DevBills**, responsável por lidar com autenticação, usuários e transações.

---

## 🚀 Tecnologias utilizadas

- [Node.js](https://nodejs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Fastify](https://www.fastify.io/)
- [Prisma ORM](https://www.prisma.io/)
- [Firebase Admin SDK](https://firebase.google.com/docs/admin/setup)
- [Zod / Yup] para validação
- [dotenv] para variáveis de ambiente

---

## 📁 Estrutura de pastas

src/
├── config/ # Configurações gerais (Firebase, Prisma, etc.)
├── controllers/ # Lógica das rotas
├── middlewares/ # Middlewares de autenticação e validação
├── routes/ # Definição das rotas da API
├── schema/ # Validações e tipos de dados
├── services/ # Regras de negócio e comunicação com o banco
├── types/ # Tipos TypeScript globais
├── app.ts # Inicialização do Fastify
└── server.ts # Ponto de entrada da aplicação
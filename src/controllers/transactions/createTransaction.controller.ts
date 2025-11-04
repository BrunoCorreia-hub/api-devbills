import type { FastifyReply, FastifyRequest } from "fastify";
import logger from "../../config/logger";
import prisma from "../../config/prisma";
import { createTransactionSchema } from "../../schema/transaction.schema";

const createTransaction = async (request: FastifyRequest, reply: FastifyReply): Promise<void> => {
  const userId = request.userId;

  if (!userId) {
    reply.status(401).send({ error: "Usuario nao autenticado" });
    return;
  }

  const result = createTransactionSchema.safeParse(request.body);

  if (!result.success) {
    const errorMessage = result.error.errors[0].message || "Validação invalida";

    reply.status(400).send({ error: errorMessage });
    return;
  }

  const transaction = result.data;

  try {
    const category = await prisma.category.findFirst({
      where: {
        id: transaction.categoryId,
        type: transaction.type,
      },
    });

    if (!category) {
      reply.status(400).send({ error: "Categoria inválida" });
      return;
    }

    const parseDate = new Date(transaction.date);

    const newTransaction = await prisma.transaction.create({
      data: {
        ...transaction,
        userId,
        date: parseDate,
      },
      include: {
        category: true,
      },
    });

    reply.status(201).send(newTransaction);
  } catch (error) {
    logger.error(`Erro ao criar transação: ${(error as Error).message}`);
    reply.status(500).send({
      error: process.env.NODE_ENV === "production" ? "Falha no servidor" : (error as Error).message,
    });
  }
};

export default createTransaction;

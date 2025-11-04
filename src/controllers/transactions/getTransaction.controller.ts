import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import type { FastifyReply, FastifyRequest } from "fastify";
import logger from "../../config/logger";
import prisma from "../../config/prisma";
import type { GetTransactions } from "../../schema/transaction.schema";
import type { TransactionFilter } from "../../types/transaction.types";

dayjs.extend(utc);

export const getTransactions = async (
  request: FastifyRequest<{ Querystring: GetTransactions }>,
  reply: FastifyReply,
): Promise<void> => {
  const userId = request.userId;

  if (!userId) {
    reply.status(401).send({ error: "Usuario nao autenticado" });
    return;
  }

  const { year, month, categoryId, type } = request.query;

  const filter: TransactionFilter = { userId };

  if (year && month) {
    const startDate = dayjs.utc(`${year}-${month}-01`).startOf("month").toDate();
    const endDate = dayjs.utc(startDate).endOf("month").toDate();
    filter.date = { gte: startDate, lte: endDate };
  }

  if (type) {
    filter.type = type;
  }
  if (categoryId) {
    filter.categoryId = categoryId;
  }

  try {
    const transactions = await prisma.transaction.findMany({
      where: filter,
      orderBy: { date: "desc" },
      include: {
        category: {
          select: {
            color: true,
            name: true,
            type: true,
          },
        },
      },
    });

    reply.send(transactions);
  } catch (error) {
    logger.error(`🚨 Erro ao trazer transações: ${(error as Error).message}`);
    reply.status(500).send({
      error:
        process.env.NODE_ENV === "production" ? "🚨 Erro no servidor" : (error as Error).message,
    });
  }
};

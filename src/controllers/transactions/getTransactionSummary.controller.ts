import { TransactionType } from "@prisma/client";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import type { FastifyReply, FastifyRequest } from "fastify";
import logger from "../../config/logger";
import prisma from "../../config/prisma";
import type { GetTransactionsSummaryQuery } from "../../schema/transaction.schema";
import type { CategorySummary } from "../../types/category.types";
import type { transactionSummary } from "../../types/transaction.types";

dayjs.extend(utc);

export const getTransactionSummary = async (
  request: FastifyRequest<{ Querystring: GetTransactionsSummaryQuery }>,
  reply: FastifyReply,
): Promise<void> => {
  const userId = request.userId;

  if (!userId) {
    reply.status(401).send({ message: "Usuário não autenticado" });
    return;
  }

  const { month, year } = request.query;

  if (!month || !year) {
    reply.status(400).send({ error: "Mes e ano sao obrigatorios" });
    return;
  }

  const startDate = dayjs.utc(`${year}-${month}-01`).startOf("month").toDate();
  const endDate = dayjs.utc(startDate).endOf("month").toDate();

  try {
    const transactions = await prisma.transaction.findMany({
      where: {
        userId,
        date: {
          gte: startDate,
          lte: endDate,
        },
      },
      include: {
        category: true,
      },
    });

    let totalExpenses = 0;
    let totalIncome = 0;
    const groupedExpenses = new Map<string, CategorySummary>();

    for (const transaction of transactions) {
      if (transaction.type === TransactionType.expense) {
        const existing = groupedExpenses.get(transaction.categoryId) ?? {
          categoryId: transaction.category.id,
          categoryName: transaction.category.name,
          categoryColor: transaction.category.color,
          amount: 0,
          percentage: 0,
        };
        existing.amount += transaction.amount;
        groupedExpenses.set(transaction.categoryId, existing);

        totalExpenses += transaction.amount;
      } else {
        totalIncome += transaction.amount;
      }
    }
    console.log({ totalExpenses, totalIncome, groupedExpenses });

    const sumary: transactionSummary = {
      totalExpenses,
      totalIncome,
      balance: totalIncome - totalExpenses,
      expenseByCategory: Array.from(groupedExpenses.values())
        .map((entry) => ({
          ...entry,
          percentage: Number.parseFloat(((entry.amount - totalExpenses) * 100).toFixed(2)),
        }))
        .sort((a, b) => b.amount - a.amount),
    };

    reply.send(sumary);
  } catch (error) {
    logger.error(`🚨 Erro ao trazer transações: ${(error as Error).message}`);
    reply.status(500).send({
      error:
        process.env.NODE_ENV === "production"
          ? "🚨 Falha no servidor, erro ao trazer transações"
          : (error as Error).message,
    });
  }
};

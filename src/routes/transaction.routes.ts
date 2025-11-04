import type { FastifyInstance } from "fastify";
import { zodToJsonSchema } from "zod-to-json-schema";
import createTransaction from "../controllers/transactions/createTransaction.controller";
import { deleteTransaction } from "../controllers/transactions/deleteTransaction.controller";
import { getHistoryTransactions } from "../controllers/transactions/getHistoryTransactions.controller";
import { getTransactions } from "../controllers/transactions/getTransaction.controller";
import { getTransactionSummary } from "../controllers/transactions/getTransactionSummary.controller";
import authMiddleware from "../middlewares/auth.middlewares";
import {
  createTransactionSchema,
  deleteTransactionSchema,
  getHistoryTransactionsSchema,
  getTransactionSummarySchema,
  getTransactionsSchema,
} from "../schema/transaction.schema";

const transactionsRoutes = async (fastify: FastifyInstance): Promise<void> => {
  fastify.addHook("preHandler", authMiddleware);

  //criação
  fastify.route({
    method: "POST",
    url: "/",
    schema: {
      body: zodToJsonSchema(createTransactionSchema),
    },
    handler: createTransaction,
  });
  //Buscar com filtros
  fastify.route({
    method: "GET",
    url: "/",
    schema: {
      querystring: zodToJsonSchema(getTransactionsSchema),
    },
    handler: getTransactions,
  });

  //resumo de transacoes
  fastify.route({
    method: "GET",
    url: "/summary",
    schema: {
      querystring: zodToJsonSchema(getTransactionSummarySchema),
    },
    handler: getTransactionSummary,
  });

  //historico de transacoes
  fastify.route({
    method: "GET",
    url: "/history",
    schema: {
      querystring: zodToJsonSchema(getHistoryTransactionsSchema),
    },
    handler: getHistoryTransactions,
  });

  // deletar transacao
  fastify.route({
    method: "DELETE",
    url: "/:id",
    schema: {
      params: zodToJsonSchema(deleteTransactionSchema),
    },
    handler: deleteTransaction,
  });
};

export default transactionsRoutes;

import type { FastifyReply, FastifyRequest } from "fastify";
import logger from "../../config/logger";
import prisma from "../../config/prisma";
import type { DeleteTransactionParams } from "../../schema/transaction.schema";

export const deleteTransaction = async (
  request: FastifyRequest<{ Params: DeleteTransactionParams }>,
  reply: FastifyReply,
): Promise<void> => {
  const userId = request.userId;
  const { id } = request.params;

  if (!userId) {
    reply.status(401).send({ message: "Usuário não autorizado" });
    return;
  }

  try {
    const result = await prisma.transaction.findFirst({
      where: {
        userId,
        id,
      },
    });
    if (!result) {
      reply.status(400).send({ message: "❌ ID da transação invalido" });
      return;
    }

    await prisma.transaction.delete({ where: { id } });
    reply.status(200).send({ message: "✅ Transação excluida com sucesso" });
  } catch (error) {
    logger.error(`❌ Falha ao encontrar a transação: ${(error as Error).message}`);
    reply.status(500).send({
      error:
        process.env.NODE_ENV === "production" ? "❌ Falha no servidor" : (error as Error).message,
    });
  }
};

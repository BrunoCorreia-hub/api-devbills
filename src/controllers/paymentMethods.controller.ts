import type { FastifyReply, FastifyRequest } from "fastify";
import logger from "../config/logger";
import prisma from "../config/prisma";

const getPaymentMethods = async (request: FastifyRequest, reply: FastifyReply): Promise<void> => {
  try {
    const paymentMethods = await prisma.paymentMethod.findMany({
      orderBy: { name: "asc" },
    });
    return reply.status(200).send(paymentMethods);
  } catch (error) {
    logger.error(`❌ Erro ao buscar formas de pagamento: ${(error as Error).message}`);
    return reply.status(500).send({
      error:
        process.env.NODE_ENV === "production"
          ? "🚨 Falha ao carregar formas de pagamento, tente novamente"
          : (error as Error).message,
    });
  }
};

export default getPaymentMethods;

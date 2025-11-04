import type { FastifyReply, FastifyRequest } from "fastify";
import logger from "../config/logger";
import prisma from "../config/prisma";

export const getCategories = async (
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> => {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { name: "asc" },
    });
    reply.send(categories);
  } catch (error) {
    logger.error(`❌ Erro ao trazer categorias: ${(error as Error).message}`);
    reply.status(500).send({
      error:
        process.env.NODE_ENV === "production"
          ? "🚨 Falha ao carregar categorias"
          : (error as Error).message,
    });
  }
};

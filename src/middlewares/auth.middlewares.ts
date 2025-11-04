import type { FastifyReply, FastifyRequest } from "fastify";
import admin from "firebase-admin";
import logger from "../config/logger";

declare module "fastify" {
  interface FastifyRequest {
    userId?: string;
  }
}

const authMiddleware = async (request: FastifyRequest, reply: FastifyReply): Promise<void> => {
  const authHeader = request.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    reply.code(401).send({ error: "Token de autorização não enviado" });
    return;
  }

  const token = authHeader.replace("Bearer ", "");

  try {
    const decodedToken = await admin.auth().verifyIdToken(token);

    request.userId = decodedToken.uid;
  } catch (error) {
    logger.error(`Erro ao verificar token: ${(error as Error).message}`);
    reply.code(401).send({
      error:
        process.env.NODE_ENV === "production"
          ? "Token inválido ou expirado"
          : (error as Error).message,
    });
  }
};

export default authMiddleware;

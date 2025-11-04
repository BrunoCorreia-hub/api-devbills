import { PrismaClient } from "@prisma/client";
import logger from "./logger";

const prisma = new PrismaClient();

export const prismaConnect = async () => {
  try {
    await prisma.$connect();
    logger.info("✅ DB conectado com sucesso");
  } catch (error) {
    logger.error("🚨 Erro ao conectar ao servidor");
  }
};

export default prisma;

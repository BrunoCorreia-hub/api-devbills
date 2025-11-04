import app from "./app";
import { env } from "./config/env";
import initializeFirebaseAdmin from "./config/firebase";
import logger from "./config/logger";
import { prismaConnect } from "./config/prisma";
import { initializeGlobalCategories } from "./services/globalCategories.services";
import { initializePaymentMethods } from "./services/globalPaymentMethod.service";

const PORT = env.PORT;

initializeFirebaseAdmin();

const serverStart = async () => {
  try {
    await prismaConnect();
    await initializeGlobalCategories();
    await initializePaymentMethods();

    await app.listen({ port: PORT }).then(() => {
      logger.info(`DB rodando na porta ${PORT} 🚀`);
    });
  } catch (error) {
    logger.error(`❌ Falha ao rodar DB na porta ${PORT} ❌`);
  }
};

serverStart();

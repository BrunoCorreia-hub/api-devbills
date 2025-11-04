import type { FastifyInstance } from "fastify";
import getPaymentMethods from "../controllers/paymentMethods.controller";
import authMiddleware from "../middlewares/auth.middlewares";

const paymentRoutes = async (fastify: FastifyInstance): Promise<void> => {
  fastify.addHook("preHandler", authMiddleware);

  fastify.get("/", getPaymentMethods);
};

export default paymentRoutes;

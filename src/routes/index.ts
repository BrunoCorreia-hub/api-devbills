import type { FastifyInstance } from "fastify";
import categoryRoutes from "./category.routes";
import paymentRoutes from "./paymentMethod.routes";
import transactionsRoutes from "./transaction.routes";

async function routes(fastify: FastifyInstance): Promise<void> {
  fastify.get("/health", async () => {
    return {
      status: "OK",
      message: "Servidor DevBills rodando normalmente",
    };
  });
  fastify.register(categoryRoutes, { prefix: "/categories" });
  fastify.register(transactionsRoutes, { prefix: "/transactions" });
  fastify.register(paymentRoutes, { prefix: "/pagamentos" });
}

export default routes;

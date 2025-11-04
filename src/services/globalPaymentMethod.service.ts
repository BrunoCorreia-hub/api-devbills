import logger from "../config/logger";
import prisma from "../config/prisma";

interface PaymentMethod {
  name: string;
}

const paymentMethods: PaymentMethod[] = [
  { name: "Crédito" },
  { name: "Débito" },
  { name: "Pix" },
  { name: "Dinheiro" },
  { name: "Transferência bancária" },
  { name: "Outros" },
  { name: "Boleto" },
  { name: "Cheque" },
];

export const initializePaymentMethods = async (): Promise<void> => {
  for (const method of paymentMethods) {
    try {
      const exists = await prisma.paymentMethod.findFirst({
        where: { name: method.name },
      });

      if (!exists) {
        await prisma.paymentMethod.create({ data: method });
        logger.info(`✅ Forma de pagamento criada: ${method.name}`);
      }
    } catch (error) {
      logger.error(`🚨 Erro ao criar forma de pagamento: ${(error as Error).message}`);
    }
  }

  logger.info("✔ Formas de pagamento carregadas com sucesso");
};

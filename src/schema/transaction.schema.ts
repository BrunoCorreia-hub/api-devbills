import { TransactionType } from "@prisma/client";
import { ObjectId } from "mongodb";
import { z } from "zod";

const isValidObjectId = (id: string): boolean => ObjectId.isValid(id);

export const createTransactionSchema = z.object({
  description: z.string().min(1, "Descrição obrigátoria"),
  amount: z.number().positive("Numero tem que ser positivo"),
  date: z.coerce.date({
    errorMap: () => ({ message: "Data inválida" }),
  }),
  categoryId: z.string().refine(isValidObjectId, {
    message: "Categoria inválida",
  }),
  type: z.enum([TransactionType.expense, TransactionType.income], {
    errorMap: () => ({ message: "Transação inválida" }),
  }),
  paymentMethod: z.string().min(1, "Forma de pagamento obrigatória").optional(),
});

export const getTransactionsSchema = z.object({
  month: z.string().optional(),
  year: z.string().optional(),
  type: z
    .enum([TransactionType.expense, TransactionType.income], {
      errorMap: () => ({ message: "Transação inválida" }),
    })
    .optional(),
  categoryId: z
    .string()
    .refine(isValidObjectId, {
      message: "Categoria inválida",
    })
    .optional(),
});

export const getTransactionSummarySchema = z.object({
  month: z.string({ message: "O mes é obrigatório" }),
  year: z.string({ message: "O ano é obrigatório" }),
});

export const getHistoryTransactionsSchema = z.object({
  month: z.coerce.number().min(1).max(12),
  year: z.coerce.number().min(2000).max(2100),
  months: z.coerce.number().min(1).max(12).optional(),
});

export const deleteTransactionSchema = z.object({
  id: z.string().refine(isValidObjectId, {
    message: "ID inválido",
  }),
});

export type GetHistoryTransactionsQuery = z.infer<typeof getHistoryTransactionsSchema>;
export type GetTransactions = z.infer<typeof getTransactionsSchema>;
export type GetTransactionsSummaryQuery = z.infer<typeof getTransactionSummarySchema>;
export type DeleteTransactionParams = z.infer<typeof deleteTransactionSchema>;

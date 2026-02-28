import z from "zod";

// BETTER-AUTH USER SCHEMA REFERENCE
export const UserRefSchema = z.object({
  id: z.string(), // matches auth user id
  email: z.email(),
});

// ACCOUNT SCHEMA DEFINITION
export const AccountSchema = z.object({
  id: z.uuid(),
  user_id: z.string(),
  name: z.string().min(1).max(50), // Savings, Cash Wallet
  type: z.enum(["bank", "wallet", "credit"]),
  balance: z.number().default(0),
  currency: z.string().default("INR"),
  created_at: z.date(),
  updated_at: z.date(),
});

export type Account = z.infer<typeof AccountSchema>;

// TRANSACTION SCHEMA DEFINITION
export const TransactionSchema = z.object({
  id: z.uuid(),
  user_id: z.string(),
  account_id: z.uuid(),

  type: z.enum(["income", "expense", "transfer"]),
  category: z.string(), // "Food", "Salary", "Rent"
  note: z.string().optional(),

  amount: z.number().positive(),
  date: z.date(),

  created_at: z.date(),
  updated_at: z.date(),
});

export type Transaction = z.infer<typeof TransactionSchema>;

// INVESTMENT SCHEMA DEFINITION
export const InvestmentSchema = z.object({
  id: z.uuid(),
  user_id: z.string(),

  asset_type: z.enum(["stock", "crypto", "metal"]),
  symbol: z.string(), // "BTC", "AAPL", "GOLD"

  quantity: z.number(),
  buy_price: z.number(),
  current_price: z.number().optional(),

  date: z.date(),

  created_at: z.date(),
  updated_at: z.date(),
});

export type Investment = z.infer<typeof InvestmentSchema>;

import z from "zod";

export const signUpSchema = z.object({
  name: z
    .string()
    .min(3, "Name must be atleast 3 - 32 characters")
    .max(32, "Name must be atleast 3 - 32 characters"),
  email: z.email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const signInSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(6, "Invalid Password"),
});

export type SignUp = z.infer<typeof signUpSchema>;
export type SignIn = z.infer<typeof signInSchema>;

// BETTER-AUTH USER SCHEMA REFERENCE
export const UserID = z.string();

// ACCOUNT SCHEMA DEFINITION
export const AccountSchema = z.object({
  id: z.uuid(),
  user_id: UserID,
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
  user_id: UserID,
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
  user_id: UserID,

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

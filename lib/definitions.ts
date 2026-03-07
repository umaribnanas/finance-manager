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

// BETTER-AUTH USER TYPE REFERENCE
export const UserID = z.string();

export const CurrencyMap = {
  USD: "US Dollar",
  EUR: "Euro",
  JPY: "Japanese Yen",
  GBP: "British Pound",
  CNY: "Chinese Yuan",
  INR: "Indian Rupee",
  AUD: "Australian Dollar",
  CAD: "Canadian Dollar",
  CHF: "Swiss Franc",
  HKD: "Hong Kong Dollar",
  SGD: "Singapore Dollar",
  SEK: "Swedish Krona",
  KRW: "South Korean Won",
  NOK: "Norwegian Krone",
  NZD: "New Zealand Dollar",
  MXN: "Mexican Peso",
  BRL: "Brazilian Real",
  ZAR: "South African Rand",
  AED: "UAE Dirham",
  SAR: "Saudi Riyal",
} as const;

export const CurrencyList = Object.keys(CurrencyMap) as Array<
  keyof typeof CurrencyMap
>;

// export const Currency = z.enum(CurrencyList as [string, ...string[]]);

// CURRENCY TYPE DEFINITION
export const Currency = z.enum(CurrencyList).default("INR");

// ACCOUNT SCHEMA DEFINITION
export const AccountSchema = z.object({
  id: z.uuid(),
  user_id: UserID,

  account_name: z.string().min(1).max(50), // Savings, Cash Wallet
  account_type: z.enum(["bank", "wallet", "credit"]),
  account_balance: z.coerce.number().default(0),
  currency: Currency,

  is_archived: z.boolean().default(false),

  created_at: z.date(),
  updated_at: z.date(),
});

export type Account = z.infer<typeof AccountSchema>;

// CATEGORY SCHEMA DEFINITION
export const CategorySchema = z.object({
  id: z.uuid(),
  user_id: UserID,

  category_name: z.string().min(1).max(32),
  category_type: z.enum(["income", "expense"]),
  category_icon: z.string().optional(),
  category_color: z.string().optional(),

  created_at: z.date(),
});

export type Category = z.infer<typeof CategorySchema>;

// TRANSACTION SCHEMA DEFINITION
export const TransactionSchema = z.object({
  id: z.uuid(),
  user_id: UserID,
  account_id: z.uuid(),
  category_id: z.uuid().nullable().optional(),

  transaction_type: z.enum(["income", "expense"]),
  transaction_amount: z.coerce.number().positive(),

  transaction_note: z.string().max(255).optional(),
  transaction_date: z.coerce.date(),

  created_at: z.date(),
  updated_at: z.date(),
});

export type Transaction = z.infer<typeof TransactionSchema>;

// TRANSFER SHCEMA DEFINITTION
export const TransferSchema = z.object({
  id: z.uuid(),
  user_id: UserID,

  from_account_id: z.uuid(),
  to_account_id: z.uuid(),

  transfer_amount: z.coerce.number().positive(),

  transaction_from_id: z.uuid(),
  transaction_to_id: z.uuid(),

  created_at: z.date(),
});

export type Transfer = z.infer<typeof TransferSchema>;

// BUDGET SCHEMA DEFINITION
export const BudgetSchema = z.object({
  id: z.uuid(),
  user_id: UserID,
  category_id: z.uuid(),

  budget_amount: z.coerce.number().positive(),
  budget_month: z.number().min(1).max(12),
  budget_year: z.number().min(2000).max(3000),

  created_at: z.date(),
});

export type Budget = z.infer<typeof BudgetSchema>;

// INVESTMENT SCHEMA DEFINITION
export const InvestmentSchema = z.object({
  id: z.uuid(),
  user_id: UserID,

  asset_type: z.enum(["stock", "crypto", "metal"]),
  symbol: z.string().min(1).max(10), // "BTC", "AAPL", "GOLD"

  quantity: z.coerce.number().positive(),
  avg_buy_price: z.coerce.number().positive(),
  current_price: z.coerce.number().positive().optional(),

  created_at: z.date(),
  updated_at: z.date(),
});

export type Investment = z.infer<typeof InvestmentSchema>;

// INVESTMENT TRANSACTION SCHEMA DEFINITION
export const InvestmentTransactionSchema = z.object({
  id: z.uuid(),
  investment_id: z.uuid(),

  investment_type: z.enum(["buy", "sell"]),
  quantity: z.coerce.number().positive(),
  price: z.coerce.number().positive(),

  transaction_date: z.date(),

  created_at: z.date(),
});

export type InvestmentTransaction = z.infer<typeof InvestmentTransactionSchema>;

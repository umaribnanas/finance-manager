CREATE TABLE accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT REFERENCES "user"(id) ON DELETE CASCADE,

    account_name VARCHAR(50) NOT NULL,
    account_type VARCHAR(16) CHECK (account_type IN ('bank','wallet','credit')),
    account_balance NUMERIC(12,2) DEFAULT 0,
    currency CHAR(3) DEFAULT 'INR',

    is_archived BOOLEAN DEFAULT FALSE,

    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TRIGGER update_accounts_updated_at
BEFORE UPDATE ON accounts
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT REFERENCES "user"(id) ON DELETE CASCADE,

    category_name VARCHAR(32) NOT NULL,
    category_type VARCHAR(16) CHECK (category_type IN ('income','expense')),
    category_icon TEXT,
    category_color TEXT,

    created_at TIMESTAMPTZ DEFAULT NOW(),

    UNIQUE(user_id, category_name)
);

CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT REFERENCES "user"(id) ON DELETE CASCADE,
    account_id UUID REFERENCES accounts(id) ON DELETE CASCADE,
    category_id UUID REFERENCES categories(id),

    transaction_type VARCHAR(16) CHECK (transaction_type IN ('income','expense')),
    transaction_amount NUMERIC(12,2) CHECK (transaction_amount > 0) NOT NULL,

    transaction_note TEXT,
    transaction_date DATE NOT NULL,

    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE transfers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT REFERENCES "user"(id) ON DELETE CASCADE,

    from_account_id UUID REFERENCES accounts(id),
    to_account_id UUID REFERENCES accounts(id),

    transfer_amount NUMERIC(12,2) CHECK (transfer_amount > 0) NOT NULL,

    transaction_from_id UUID REFERENCES transactions(id) ON DELETE CASCADE,
    transaction_to_id UUID REFERENCES transactions(id) ON DELETE CASCADE,

    created_at TIMESTAMPTZ DEFAULT NOW(),

    CHECK (from_account_id <> to_account_id)
);

CREATE TABLE budgets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT REFERENCES "user"(id) ON DELETE CASCADE,
    category_id UUID REFERENCES categories(id),

    budget_amount NUMERIC(12,2) NOT NULL,
    budget_month INT CHECK (budget_month >= 1 AND budget_month <= 12),
    budget_year INT,

    created_at TIMESTAMPTZ DEFAULT NOW(),

    UNIQUE(user_id, category_id, budget_month, budget_year)
);

CREATE TABLE investments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT REFERENCES "user"(id) ON DELETE CASCADE,

    asset_type VARCHAR(16) CHECK (asset_type IN ('stock','crypto','metal')),
    symbol VARCHAR(12) NOT NULL,

    quantity NUMERIC(24,8) NOT NULL,
    avg_buy_price NUMERIC(24,8) NOT NULL,
    current_price NUMERIC(24,8),

    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE investment_transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT REFERENCES "user"(id) ON DELETE CASCADE,
    investment_id UUID REFERENCES investments(id) ON DELETE CASCADE,

    investment_type VARCHAR(16) CHECK (investment_type IN ('buy','sell')),
    quantity NUMERIC(24,8) NOT NULL,
    price NUMERIC(24,8) NOT NULL,

    transaction_date DATE NOT NULL,

    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_accounts_user
ON accounts(user_id);

CREATE INDEX idx_budgets_user_month_year
ON budgets(user_id, budget_month, budget_year);

CREATE INDEX idx_transactions_user
ON transactions(user_id);

CREATE INDEX idx_transactions_user_date
ON transactions(user_id, transaction_date);

CREATE INDEX idx_transactions_account
ON transactions(account_id);

CREATE INDEX idx_transactions_date
ON transactions(transaction_date);

CREATE INDEX idx_transactions_category
ON transactions(category_id);

CREATE INDEX idx_categories_user
ON categories(user_id);

CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = NOW();
   RETURN NEW;
END;
$$ LANGUAGE plpgsql;
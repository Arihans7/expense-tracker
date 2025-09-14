# Expense Tracker — Backend

## Quick start

1. Install dependencies
   ```
   npm install
   ```

2. Copy `.env.example` to `.env` and set `MONGODB_URI`.

3. Start (development with nodemon)
   ```
   npm run dev
   ```

4. Seed sample data (optional)
   ```
   npm run seed
   ```

## API Endpoints

- `GET /api/expenses` — fetch all expenses
- `POST /api/expenses` — add expense `{ title, amount, category, date }`
- `DELETE /api/expenses/:id` — delete expense
- `GET /api/expenses/summary` — category-wise totals (aggregate)

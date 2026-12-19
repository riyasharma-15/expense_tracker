import type { QueryResultRow } from "pg";
import { pool } from "../config/db.js";

export async function createExpense(
  amount: number,
  category: string,
  description?: string,
): Promise<QueryResultRow> {
  const result = await pool.query<QueryResultRow>(
    `INSERT INTO expenses (amount, category, description)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [amount, category, description ?? null],
  );

  const expense = result.rows[0];
  if (!expense) {
    throw new Error("Expense insert did not return a record.");
  }

  return expense;
}

export async function getAllExpenses(): Promise<QueryResultRow[]> {
  const result = await pool.query<QueryResultRow>("SELECT * FROM expenses");
  return result.rows;
}


export async function getExpenseById(
  id: number,
): Promise<QueryResultRow | null> {
  const result = await pool.query<QueryResultRow>(
    "SELECT * FROM expenses WHERE id = $1",
    [id],
  );

  return result.rows[0] ?? null;
}


export async function deleteExpense(
  id: number,
): Promise<QueryResultRow | null> {
  const result = await pool.query<QueryResultRow>(
    "DELETE FROM expenses WHERE id = $1 RETURNING *",
    [id],
  );

  return result.rows[0] ?? null;
}


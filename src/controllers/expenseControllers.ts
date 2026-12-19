
import type { Request, Response } from "express";
import {
  createExpense,
  getAllExpenses,
  getExpenseById,
  deleteExpense,
} from "../services/expenseService.js";

export async function addExpense(
  req: Request,
  res: Response,
): Promise<void> {
  try {
    // 1. Validate amount
    const amount: unknown = req.body?.amount;

    if (amount === undefined) {
      res.status(400).json({
        success: false,
        message: "Amount is required.",
      });
      return;
    }

    if (typeof amount !== "number" || !Number.isFinite(amount)) {
      res.status(400).json({
        success: false,
        message: "Amount must be a valid number.",
      });
      return;
    }

    if (amount <= 0) {
      res.status(400).json({
        success: false,
        message: "Amount must be greater than zero.",
      });
      return;
    }

    // 2. Validate category
    const category: unknown = req.body?.category;

    if (
      category === undefined ||
      (typeof category === "string" && category.trim() === "")
    ) {
      res.status(400).json({
        success: false,
        message: "Category is required.",
      });
      return;
    }

    const validCategories: readonly string[] = [
      "Food",
      "Travel",
      "Shopping",
      "Entertainment",
      "Education",
      "Bills",
      "Healthcare",
      "Other",
    ];

    if (typeof category !== "string" || !validCategories.includes(category)) {
      res.status(400).json({
        success: false,
        message: "Invalid category.",
      });
      return;
    }

    // 3. Validate description
    const description: unknown = req.body?.description;

    if (
      description !== undefined &&
      description !== null &&
      typeof description !== "string"
    ) {
      res.status(400).json({
        success: false,
        message: "Description must be a string.",
      });
      return;
    }

    // 4. Insert expense into PostgreSQL
    const expense = await createExpense(
      amount,
      category,
      description ?? undefined,
    );

    // 5. Send success response
    res.status(201).json({
      success: true,
      message: "Expense added successfully.",
      data: expense,
    });
  } catch (error) {
    console.error("Error adding expense:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error while adding expense.",
    });
  }
}

export async function getAllExpensesController(
  _req: Request,
  res: Response,
): Promise<void> {
  try {
    const expenses = await getAllExpenses();

    res.status(200).json({
      success: true,
      message: "Expenses retrieved successfully.",
      data: expenses,
    });
  } catch (error) {
    console.error("Error retrieving expenses:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error while retrieving expenses.",
    });
  }
}

export async function getExpenseByIdController(
  req: Request,
  res: Response,
): Promise<void> {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({
      success: false,
      message: "Invalid expense ID.",
    });
    return;
  }

  try {
    const expense = await getExpenseById(id);

    if (!expense) {
      res.status(404).json({
        success: false,
        message: "Expense not found.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Expense retrieved successfully.",
      data: expense,
    });
  } catch (error) {
    console.error("Error retrieving expense:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error while retrieving expense.",
    });
  }
}

export async function deleteExpenseController(
  req: Request,
  res: Response,
): Promise<void> {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({
      success: false,
      message: "Invalid expense ID.",
    });
    return;
  }

  try {
    const deletedExpense = await deleteExpense(id);

    if (!deletedExpense) {
      res.status(404).json({
        success: false,
        message: "Expense not found.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Expense deleted successfully.",
      data: deletedExpense,
    });
  } catch (error) {
    console.error("Error deleting expense:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error while deleting expense.",
    });
  }
}


 
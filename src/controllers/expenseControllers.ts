import type { Request, Response } from "express";

export function addExpense(req: Request, res: Response): void {
  const amount: unknown = req.body?.amount;

  if (amount === undefined) {
    res.status(400).json({ success: false, message: "Amount is required." });
    return;
  }

  if (typeof amount !== "number" || !Number.isFinite(amount)) {
    res.status(400).json({ success: false, message: "Amount must be a valid number." });
    return;
  }

  if (amount <= 0) {
    res.status(400).json({ success: false, message: "Amount must be greater than zero." });
    return;
  }

  const category: unknown = req.body?.category;

  if (category === undefined || (typeof category === "string" && category.trim() === "")) {
    res.status(400).json({ success: false, message: "Category is required." });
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
    res.status(400).json({ success: false, message: "Invalid category." });
    return;
  }

  res.status(200).json({ success: true, message: "Amount validation successful." });
}
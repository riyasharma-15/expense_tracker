import { Router } from "express";
import {
  addExpense,
  getAllExpensesController,
  getExpenseByIdController,
  deleteExpenseController,
} from "../controllers/expenseControllers.js";

const router = Router();

router.post("/", addExpense);
router.get("/", getAllExpensesController);
router.get("/:id", getExpenseByIdController);
router.delete("/:id", deleteExpenseController);

export default router;

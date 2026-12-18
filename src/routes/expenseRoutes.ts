import { Router } from "express";
import {
  addExpense,
  getAllExpensesController,
} from "../controllers/expenseControllers.js";

const router = Router();

router.post("/", addExpense);
router.get("/", getAllExpensesController);

export default router;

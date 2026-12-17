
import { Router } from "express";
import { addExpense } from "../controllers/expenseControllers.js";

const router = Router();

router.post("/", addExpense);

export default router;

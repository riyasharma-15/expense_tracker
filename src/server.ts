import express from "express";
import { connectDatabase } from "./config/db.js";
import expenseRoutes from "./routes/expenseRoutes.js";


const app = express();
const PORT = 5000;

app.use(express.json());
app.use("/api/expenses", expenseRoutes);

app.get("/", (req, res) => {
    res.send("Expense Tracker API is running!");
});

async function startServer(): Promise<void> {
    await connectDatabase();

    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
}

void startServer();
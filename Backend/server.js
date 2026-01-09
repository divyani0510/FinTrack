import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import expenseRoutes from "./routes/expenseRoutes.js";
import incomeRoutes from "./routes/incomeRoutes.js";
import budgetRoutes from "./routes/budgetRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";




dotenv.config();

const app = express();
const PORT=5000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes)
app.use("/api/expense", expenseRoutes);
app.use("/api/income", incomeRoutes);
app.use("/api/budget", budgetRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/dashboard", dashboardRoutes);



app.get('/', (req, res) => {
    res.send('API is running...')
});

connectDB();



app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})

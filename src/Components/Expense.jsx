import { useState } from "react";
import AddBudget from "./AddBudget";
import ExpenseNav from "./ExpenseNav";
import AddExpense from "./AddExpense";
import ExpenseTable from "./ExpenseTable";
import ExpenseChart from "./ExpenseChart";

function BudgetApp() {

    const [totalBudget, setTotalBudget] = useState(0);
    const [totalExpense, setTotalExpense] = useState(0);
    const [showModal, setShowModal] = useState(false);
    const [activeModal, setActiveModal] = useState("");
    const [expenses, setExpenses] = useState([]);


    const remainingBudget = totalBudget - totalExpense;

    const handleAddBudget = (amount) => {
        setTotalBudget((prev) => prev + Number(amount));
        setShowModal(false); // 👈 close popup after submit
    };

    const handleAddExpense = (expenseData) => {
        const amount = Number(expenseData.amount);
        if (isNaN(amount) || amount <= 0) {
            alert("Please enter a valid amount.");
            return; // don't close modal
        }

        if (amount > remainingBudget) {
            alert(
                `Insufficient budget. Remaining budget is ₹${remainingBudget.toLocaleString()}.`
            );
            return; // don't close modal — user can edit amount
        }
        const newExpense = {
            id: Date.now(),
            ...expenseData,
        }
        const updatedExpenses = [...expenses, newExpense];
        setExpenses(updatedExpenses);
        setTotalExpense((prev) => prev + Number(expenseData.amount));
        setShowModal(false);
    };
    const handleOpenBudgetModal = () => {
        setShowModal(true);
        setActiveModal("budget");
    };
    const handleExpenseeModal = () => {
        setActiveModal("expense");
        setShowModal(true);
    }
    const handleCloseModal = () => {
        setShowModal(false);
        setActiveModal("");
    };

    return (
        <>
            <div className="expense-container">
                <div className="expense-item">
                    <p className="expense-summary">Total Budget</p>
                    <h2>₹{totalBudget.toLocaleString()}</h2>
                </div>
                <div className="expense-item">
                    <p className="expense-summary">Total Expense</p>
                    <h2>₹{totalExpense.toLocaleString()}</h2>
                </div>
                <div className="expense-item">
                    <p className="expense-summary">Remaining Budget</p>
                    <h2>₹{remainingBudget.toLocaleString()}</h2>
                </div>
            </div>

            <ExpenseNav
                onAddBudgetClick={handleOpenBudgetModal}
                onAddExpense={handleExpenseeModal} />
            <ExpenseChart expenses={expenses} />
            <ExpenseTable expenses={expenses} />

            {showModal && activeModal === "budget" && (
                <AddBudget
                    onAddBudget={handleAddBudget}
                    onClose={handleCloseModal}
                />
            )}
            {showModal && activeModal === "expense" && (
                <AddExpense onClose={handleCloseModal}
                    onAddExpense={handleAddExpense} />
            )}

        </>
    );
}

export default BudgetApp;

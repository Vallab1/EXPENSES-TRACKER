import { useState } from "react";

function BudgetApp() {
    // useState hook → creates reactive state variables
    const [totalBudget, setTotalBudget] = useState(2000);   // initial budget = 2000
    const [totalExpense, setTotalExpense] = useState(1250); // initial expense = 1250

    // Derived value (not in state, just calculated)
    const remainingBudget = totalBudget - totalExpense;

    return (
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

    );
}

export default BudgetApp;

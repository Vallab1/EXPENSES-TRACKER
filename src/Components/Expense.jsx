import { useState } from "react";

function BudgetApp() {
    
    const [totalBudget, setTotalBudget] = useState(2000);   
    const [totalExpense, setTotalExpense] = useState(1250); // 

    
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

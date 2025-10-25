import { useState } from "react";
import ExpenseTable from "./ExpenseTable"
import ExpenseChart from "./ExpenseChart";
function AddExpense({ onClose, onAddExpense }) {
    const [allExpense, setAllExpense] = useState([]);
    const [selectedCategory,setCategory] = useState("");
    const [expense, setExpense] = useState({
        name: "",
        date: "",
        category: "",
        amount: ""
    });
    const handleExpenseChange = (e) => {
        setExpense({ ...expense, [e.target.name]: e.target.value })
    };

    const handleAddExpense = (e) => {
        e.preventDefault();
        const newExpense = {
            name: expense.name,
            date: expense.date,
            category: expense.category,
            amount: expense.amount,
        };

        const updateExpense = [...allExpense, newExpense]
        onAddExpense(expense);
        setAllExpense((prev) => [...prev, newExpense]);
        setExpense({
            name: "",
            date: "",            //Form reset
            category: "",
            amount: ""
        });
        onClose();

    };
    const filteredExpenses = selectedCategory
    ?allExpense.filter(e =>e.category === selectedCategory)
    :allExpense;

    return (
        <>

            <div className="expense-modal">
                <div className="expense-content">
                    <p className="title">Add Expense</p>
                    <div className="close-icon">
                        <i className="fa-solid fa-xmark close-icon" onClick={onClose} ></i>
                    </div>

                </div>
                <form className="expense" onSubmit={handleAddExpense}>
                    <label>Expense Name<span>*</span></label>
                    <input type="text"
                        name="name"
                        value={expense.name.charAt(0).toUpperCase() + expense.name.slice(1)}
                        onChange={handleExpenseChange}
                        placeholder="Expense Name"
                        required />
                    <label>Date<span>*</span></label>
                    <input type="date"
                        name="date"
                        value={expense.date}
                        placeholder="mm/dd/yyyy"
                        pattern="\d{2}/\d{2}/\d{4}"
                        onChange={handleExpenseChange}
                        required />

                    <label>Category<span>*</span></label>
                    <input list="expense-categories"

                        name="category"
                        value={expense.category}
                        onChange={handleExpenseChange}
                        placeholder="Select or type a city"
                        required />

                    <datalist id="expense-categories">
                        <option value="Food & Drinks" />
                        <option value="Grocery" />
                        <option value="Travel" />
                        <option value="Health" />
                    </datalist>

                    <label htmlFor="">Amount<span>*</span></label>
                    <input type="number"
                        name="amount"
                        value={expense.amount}
                        onChange={handleExpenseChange}
                        placeholder="Enter Amount"
                        required />
                    <button type="submit"
                    >Submit</button>
                </form>
            </div>
            <ExpenseChart expenses={filteredExpenses}/>

        </>
    );
};
export default AddExpense;
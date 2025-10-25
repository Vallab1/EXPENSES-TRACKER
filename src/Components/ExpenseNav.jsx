import { useState } from "react";
import AddBudget from "./AddBudget";
function ExpenseNav({
    selectedCategory,
    onCategoryClick,
    searchTerm,
    onSearchChange,
    onAddBudgetClick,
    onAddExpense


}) {

    return (
        <>
            <div className="categories">
                <div className="search-box">
                    <i className="fas fa-search"></i>
                    <input type="text"
                        placeholder="Search"
                        value={searchTerm}
                    />
                </div>
                <button className={selectedCategory === "All" ? "active" : ""}>
                    <i className="fas fa-list"></i>All Expense
                </button>
                <button className={selectedCategory === "Food Drink" ? "active" : ""}>
                    <i className="fa-solid fa-pizza-slice"></i>Food & Drink
                </button>
                <button className={selectedCategory === "Groceries" ? "active" : ""}>
                    <i className="fa-solid fa-bag-shopping"></i>Groceries
                </button>
                <button className={selectedCategory === "Travel" ? "active" : ""}>
                    <i className="fa-solid fa-suitcase-rolling"></i>Travel
                </button>
                <button className={selectedCategory === "Health" ? "active" : ""}>
                    <i className="fas fa-heartbeat"></i>Health
                </button>
                <button className="add-budget" onClick={onAddBudgetClick} >
                    <i className="fas fa-plus"></i>Add Budget
                </button>
                <button className="add-expense" onClick={onAddExpense}>
                    <i className="fas fa-plus"></i>Add Expense
                </button>
            </div>
            
            
        </>
    );
};
export default ExpenseNav;
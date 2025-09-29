function ExpenseNav({
    selectedCategory,
    onCategoryClick,
    serachTearm,
    onSearchChange,
    onAddBudget,
    onAddExpense
}){
    return(
        <div className="categories">
            <div className="searchBox">
                <i className="fas fa-search"></i>
                <input type="text"
                placeholder="Search" 
                value="searchTearm"
                />
            </div>
            <button className={selectedCategory === "All" ? "active" : ""}>
                <i className="fas fa-list"></i>All Expense
            </button>
            <button className={selectedCategory === "Food Drink" ? "Active" :""}>
                <i className="fa-solid fa-pizza-slice">Food Drink</i>
            </button>
        </div>
    )
}
export default ExpenseNav;
function ExpenseTable({ expenses = [] }) {
    return (
        <div className="main-table-box">
            <div className="table-container">
                <h3>Expense List</h3>
                <div className="table-content">
                    <table>
                        <thead>
                            <tr>
                                <th>Sr. No.</th>
                                <th>Expense</th>
                                <th>Amount</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {expenses.length === 0 ? (
                                <tr>
                                    <td colSpan="4" style={{ textAlign: "center", padding: "10px" }}>
                                        No expenses found
                                    </td>
                                </tr>
                            ) : (
                                expenses.map((expense, index) => (
                                    <tr key={expense.id}>
                                        <td>{index + 1}</td>
                                        <td>{expense.name}</td>
                                        <td>{expense.amount}</td>
                                        <td style={{ display: "flex", gap: "30px" }}>
                                            <button style={{}}>
                                                <i
                                                    className="fa-solid fa-pencil"
                                                    style={{ marginRight: "5px" }}
                                                ></i>
                                                Edit
                                            </button>
                                            <button style={{}}>
                                                <i
                                                    className="fa-solid fa-trash"
                                                    style={{ marginRight: "5px" }}
                                                ></i>
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default ExpenseTable;

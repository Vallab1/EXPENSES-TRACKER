import {
    PieChart, Pie, Tooltip, Legend, Cell,
    BarChart, Bar, XAxis, YAxis, CartesianGrid
} from "recharts";

function ExpenseChart({ expenses }) {
    if (!expenses || expenses.length === 0) return null; // don't show chart if no data

    const COLORS = ["#FF5733", "#33C1FF", "#8D33FF", "#33FF57", "#FFC300"];

    // Category-wise data for PieChart
    const categoryData = Object.values(
        expenses.reduce((acc, exp) => {
            if (!acc[exp.category]) acc[exp.category] = { category: exp.category, amount: 0 };
            acc[exp.category].amount += Number(exp.amount);
            return acc;
        }, {})
    );

    // Date-wise data for BarChart
    const dateData = Object.values(
        expenses.reduce((acc, exp) => {
            if (!acc[exp.category]) acc[exp.category] = { category: exp.category, amount: 0 };
            acc[exp.category].amount += Number(exp.amount);
            return acc;
        }, {})
    );

    return (
        <div style={{ display: "flex", gap: "40px", justifyContent: "center", marginTop: "30px" }}>
            <PieChart width={550} height={350}>
                <Pie
                    dataKey="amount"
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    outerRadius={120}
                    label={({ category }) => category}   // ✅ Only category name on chart
                >
                    {categoryData.map((_, index) => (
                        <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>

                <Tooltip
                    formatter={(value, name, entry) => [`₹${value}`, entry.payload.category]}
                />
                {/* ✅ Tooltip now shows → Category + Amount */}
                <Legend />
            </PieChart>

            <BarChart width={450} height={350} data={dateData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="amount" fill="#33C1FF" />
            </BarChart>
        </div>
    );
}

export default ExpenseChart;

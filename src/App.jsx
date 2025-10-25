import Header from "./Components/header";
import"./App.css";
import Expense from "./Components/Expense";
import ExpenseNav from "./Components/ExpenseNav";
import '@fortawesome/fontawesome-free/css/all.min.css';
import AddBudget from "./Components/AddBudget";
import {useState} from "react";
import ExpenseTable from "./Components/ExpenseTable";
import AddExpense from "./Components/AddExpense";
import ExpenseChart from "./Components/ExpenseChart";

function App(){

  
  return(
    <div>
      <Header/>
      <Expense/>
    </div>
  );
};

export default App;
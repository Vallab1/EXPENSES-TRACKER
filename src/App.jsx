import Header from "./Components/header";
import"./App.css";
import Expense from "./Components/Expense";
import ExpenseNav from "./Components/ExpenseNav";
import '@fortawesome/fontawesome-free/css/all.min.css';


function App(){
  return(
    <div>
      <Header/>
      <Expense/>
      <ExpenseNav/>
    </div>
  );
};

export default App;
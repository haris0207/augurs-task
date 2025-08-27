import Image from "next/image";
import ExpenseForm from "../../components/expenseForm";
import ExpenseTable from "../../components/ExpenseTable";
import Expense from "../../components/Expense";
import { DataProvider } from "../../context/useContext";

export default function Home() {
  
  return (
    <div className="m-5">
     
      <DataProvider>
      <ExpenseForm/>
      <ExpenseTable/>
      </DataProvider>
    </div>
  );
}

import style from "./DisplayExpenses.module.css";
import { useContext } from "react";
import Expense from "./Expense";
import { ExpensesList } from "../store/ExpensesStore";

const DisplayExpenses = () => {
  const { ExpensesListArray } = useContext(ExpensesList);

  if (ExpensesListArray.length === 0) {
    return (
      <center>
        <h2 style={{ marginTop: "4rem", marginBottom: "1rem" }}>
          No Expenses here .....
        </h2>
      </center>
    );
  }
  return (
    <>
      <h2 className={`${style.Heading}`}>
        <center> Your Expenses</center>
      </h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Description</th>
            <th scope="col">Date</th>
            <th scope="col">Amount</th>
            <th scope="col"></th>
          </tr>
        </thead>
        <tbody>
          {ExpensesListArray.map((expense) => (
            <Expense key={expense.id} expense={expense} />
          ))}
        </tbody>
      </table>
    </>
  );
};
export default DisplayExpenses;

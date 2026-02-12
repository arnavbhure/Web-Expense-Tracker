import { useRef, useState } from "react";
import { useContext } from "react";
import { ExpensesList } from "../store/ExpensesStore";

const ExpenseInput = () => {
  const { addExpense } = useContext(ExpensesList);

  const [ExpenseId, setExpenseId] = useState(1);
  const Expense = useRef();
  const Amount = useRef();
  const ExpenseDate = useRef();

  const handleOnSubmit = (e) => {
    e.preventDefault();
    const expense = Expense.current.value;
    const amount = Amount.current.value;
    const expenseDate = new Date(ExpenseDate.current.value);
    if (expense && amount && ExpenseDate.current.value) {
      addExpense(ExpenseId, expense, amount, expenseDate);
      setExpenseId(ExpenseId + 1);
      Expense.current.value = "";
      Amount.current.value = "";
      ExpenseDate.current.value = "";
    }
  };

  return (
    <form
      onSubmit={(e) => handleOnSubmit(e)}
      style={{
        display: "flex",
        gap: "2rem",
        marginTop: "1rem",
      }}
    >
      <input
        type="text"
        className="form-control"
        aria-label="Sizing example input"
        aria-describedby="inputGroup-sizing-default"
        placeholder="Enter Your Expense here...."
        ref={Expense}
      ></input>
      <input
        type="number"
        className="form-control"
        aria-label="Sizing example input"
        aria-describedby="inputGroup-sizing-default"
        placeholder="Amount"
        ref={Amount}
      ></input>
      <input
        type="date"
        className="form-control"
        aria-label="Sizing example input"
        aria-describedby="inputGroup-sizing-default"
        ref={ExpenseDate}
      ></input>
      <button type="submit" className="btn btn-success">
        Add
      </button>
    </form>
  );
};
export default ExpenseInput;

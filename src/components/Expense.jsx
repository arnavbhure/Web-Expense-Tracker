import { useContext } from "react";
import { ExpensesList } from "../store/ExpensesStore";

const Expense = ({ expense }) => {
  const { removeExpense } = useContext(ExpensesList);

  return (
    <tr>
      <td>{expense.id}</td>
      <td>{expense.description}</td>
      <td>{expense.expenseDate.toDateString()}</td>
      <td>{expense.amount}</td>
      <td>
        <button
          type="button"
          className="btn btn-danger"
          onClick={() => removeExpense(expense.id)}
        >
          Delete
        </button>
      </td>
    </tr>
  );
};

export default Expense;

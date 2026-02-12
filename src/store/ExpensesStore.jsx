import { createContext, useReducer } from "react";

const CurrExpensesList = [];

export const ExpensesList = createContext({
  ExpensesListArray: [],
  addExpense: () => {},
  removeExpense: () => {},
});

const ExpensesListProvider = ({ children }) => {
  const [ExpensesListArray, dispatchExpensesListArray] = useReducer(
    ExpensesListReducer,
    CurrExpensesList,
  );

  const addExpense = (id, description, amount, expenseDate) => {
    dispatchExpensesListArray({
      type: "ADD_EXPENSE",
      payload: {
        id,
        description,
        amount,
        expenseDate,
      },
    });
  };

  const removeExpense = (expenseId) => {
    dispatchExpensesListArray({
      type: "DELETE_EXPENSE",
      payload: {
        id: expenseId,
      },
    });
  };

  return (
    <ExpensesList.Provider
      value={{ ExpensesListArray, addExpense, removeExpense }}
    >
      {children}
    </ExpensesList.Provider>
  );
};

const ExpensesListReducer = (CurrExpensesList, action) => {
  let tempExpenseList = CurrExpensesList;

  if (action.type === "ADD_EXPENSE") {
    tempExpenseList = [...CurrExpensesList, action.payload];
  } else if (action.type === "DELETE_EXPENSE") {
    return tempExpenseList.filter(
      (expense) => expense.id !== action.payload.id,
    );
  }

  return tempExpenseList;
};

export default ExpensesListProvider;

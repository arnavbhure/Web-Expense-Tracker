import "./App.css";
import ExpensesListProvider from "./store/ExpensesStore.jsx";
import DisplayExpenses from "./components/DisplayExpenses.jsx";
import ExpenseInput from "./components/ExpenseInput.jsx";
import Heading from "./components/Heading.jsx";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <>
      <div className="Flex-Container">
        <ExpensesListProvider>
          <Heading></Heading>
          <ExpenseInput></ExpenseInput>
          <DisplayExpenses></DisplayExpenses>
        </ExpensesListProvider>
      </div>
    </>
  );
}

export default App;

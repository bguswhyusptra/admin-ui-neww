import "./latihan/App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import SignInPage from "./pages/SignIn";
import SignUpPage from "./pages/SignUp";
import ErrorPage from "./pages/Error";
import OverviewPage from "./pages/Overview";
import BalancesPage from "./pages/Balances";
import TransactionsPage from "./pages/Transactions";
import BillsPage from "./pages/Bills";
import ExpensesPage from "./pages/Expenses";
import GoalsPage from "./pages/Goals";
import SettingsPage from "./pages/Settings";

function App() {
  const myRouter = createBrowserRouter([
    {
      path: "/",
      element: <OverviewPage />,
      errorElement: <ErrorPage />,
    },
    {
      path: "/balances",
      element: <BalancesPage />,
    },
    {
      path: "/transaction",
      element: <TransactionsPage />,
    },
    {
      path: "/bills",
      element: <BillsPage />,
    },
    {
      path: "/expense",
      element: <ExpensesPage />,
    },
    {
      path: "/goals",
      element: <GoalsPage />,
    },
    {
      path: "/settings",
      element: <SettingsPage />,
    },
    {
      path: "/login",
      element: <SignInPage />,
    },
    {
      path: "/register",
      element: <SignUpPage />,
    },
  ]);

  return (
    <>
      <RouterProvider router={myRouter} />
    </>
  );
}

export default App;

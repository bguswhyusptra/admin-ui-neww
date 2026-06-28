import "./App.css";
import SignInPage from "../pages/SignIn";
import SignUpPage from "../pages/SignUp";
import ErorPage from "../pages/Error";
import Dashboard from "../pages/dashboard";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

function App() {
  const myRouter = createBrowserRouter([
    {
      path: "/",
      element: <DashboardPage />,
      errorElement: <ErrorPage />,
    },
    
    {
      path: "/login",
      element: <SignInPage />,
    },
    {
      path: "/Register",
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
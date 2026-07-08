import React from "react";
import MainLayout from "../components/elements/Layouts/MainLayout";
import ExpenseCard from "../components/elements/ExpenseCard";
import {
  Home,
  ShoppingCart,
  Bus,
  Tv,
  ShoppingBag,
  MoreHorizontal,
} from "lucide-react";

const expenseData = [
  {
    icon: <Home className="w-5 h-5" />,
    category: "Housing",
    total: "$250",
    percent: 15,
    trend: "up",
    items: [
      { label: "House Rent", amount: "$230", date: "17 May 2023" },
      { label: "Parking",    amount: "$20",  date: "17 May 2023" },
    ],
  },
  {
    icon: <ShoppingCart className="w-5 h-5" />,
    category: "Food",
    total: "$350",
    percent: 8,
    trend: "down",
    items: [
      { label: "Grocery",        amount: "$230", date: "17 May 2023" },
      { label: "Restaurant Bill", amount: "$120", date: "17 May 2023" },
    ],
  },
  {
    icon: <Bus className="w-5 h-5" />,
    category: "Transportation",
    total: "$50",
    percent: 12,
    trend: "down",
    items: [
      { label: "Taxi Fare",    amount: "$30", date: "17 May 2023" },
      { label: "Metro Card Bill", amount: "$20", date: "17 May 2023" },
    ],
  },
  {
    icon: <Tv className="w-5 h-5" />,
    category: "Entertainment",
    total: "$80",
    percent: 15,
    trend: "down",
    items: [
      { label: "Movie Ticket", amount: "$30", date: "17 May 2023" },
      { label: "iTunes",       amount: "$50", date: "17 May 2023" },
    ],
  },
  {
    icon: <ShoppingBag className="w-5 h-5" />,
    category: "Shopping",
    total: "$420",
    percent: 25,
    trend: "up",
    items: [
      { label: "Shirt", amount: "$230", date: "17 May 2023" },
      { label: "Jeans", amount: "$190", date: "17 May 2023" },
    ],
  },
  {
    icon: <MoreHorizontal className="w-5 h-5" />,
    category: "Others",
    total: "$50",
    percent: 23,
    trend: "up",
    items: [
      { label: "Donation", amount: "$30", date: "17 May 2023" },
      { label: "Gift",     amount: "$20", date: "17 May 2023" },
    ],
  },
];

function Expenses() {
  return (
    <MainLayout>
      <div className="p-6 md:p-8">
        {/* Page Subtitle */}
        <h2 className="text-xl font-medium text-[#9f9f9f] mb-6 font-poppins">
          Expenses Comparison
        </h2>

        {/* 3-column grid of expense cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {expenseData.map((expense, idx) => (
            <ExpenseCard key={idx} {...expense} />
          ))}
        </div>
      </div>
    </MainLayout>
  );
}

export default Expenses;


import React, { useState } from "react";
import MainLayout from "../components/elements/Layouts/MainLayout";
import UpcomingBillCard from "../components/elements/UpcomingBillCard";
import ExpenseCard from "../components/elements/ExpenseCard";
import {
  ChevronLeft,
  ChevronRight,
  Loader2,
  Home,
  ShoppingCart,
  Bus,
  Tv,
  ShoppingBag,
  MoreHorizontal,
  ArrowRight,
} from "lucide-react";

/* ─── Data statis Recent Transactions ─────────────────────────────────────── */
const transactions = [
  { icon: "🎮", title: "GTR 5",        sub: "Gadget & Gear",  amount: "$160", date: "2023-01-17" },
  { icon: "👕", title: "Polo Shirt",   sub: "Al Fashions",    amount: "$20",  date: "2023-01-17" },
  { icon: "🍛", title: "Biriyani",     sub: "Jqal Biriyani",  amount: "$12",  date: "2023-01-17" },
  { icon: "🎬", title: "Movie Ticket", sub: "Inox",           amount: "$15",  date: "2023-01-17" },
  { icon: "🚕", title: "Taxi Fare",    sub: "Uber",           amount: "$10",  date: "2023-01-17" },
  { icon: "🍕", title: "Pizza",        sub: "Pizza Hut",      amount: "$20",  date: "2023-01-17" },
  { icon: "⌨️", title: "Keyboard",     sub: "Gadget & Gear",  amount: "$30",  date: "2023-01-17" },
  { icon: "💻", title: "Project Fee",  sub: "Landing Page",   amount: "$100", date: "2023-01-17" },
];

/* ─── Data Expenses Breakdown (ringkas, horizontal) ───────────────────────── */
const expensesBreakdown = [
  { icon: <Home className="w-4 h-4" />,         category: "Housing",       total: "$250", percent: 15, trend: "up"   },
  { icon: <ShoppingCart className="w-4 h-4" />, category: "Food",          total: "$350", percent: 8,  trend: "down" },
  { icon: <Bus className="w-4 h-4" />,          category: "Transportation", total: "$50",  percent: 12, trend: "down" },
  { icon: <Tv className="w-4 h-4" />,           category: "Entertainment", total: "$80",  percent: 15, trend: "down" },
  { icon: <ShoppingBag className="w-4 h-4" />,  category: "Shopping",      total: "$650", percent: 25, trend: "up"   },
  { icon: <MoreHorizontal className="w-4 h-4" />, category: "Others",      total: "$50",  percent: 23, trend: "up"   },
];

/* ─── Mini Expense Breakdown tile ─────────────────────────────────────────── */
function BreakdownTile({ icon, category, total, percent, trend }) {
  const isUp = trend === "up";
  return (
    <div className="flex items-center gap-3 bg-white rounded-xl p-3 shadow-sm border border-gray-100 flex-1 min-w-0">
      <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 flex-shrink-0">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-[11px] text-gray-400 truncate">{category}</p>
        <p className="text-sm font-bold text-gray-800">{total}</p>
        <p className={`text-[10px] font-semibold ${isUp ? "text-red-500" : "text-green-500"}`}>
          {percent}% {isUp ? "↑" : "↓"}
        </p>
      </div>
    </div>
  );
}

/* ─── Simple bar chart (pure CSS) ─────────────────────────────────────────── */
const statsThisWeek  = [55, 42, 68, 50, 60, 45, 30];
const statsLastWeek  = [40, 55, 35, 60, 40, 55, 48];
const statsDays      = ["17 Sun", "18 Mon", "19 Tue", "20 Wed", "21 Thu", "22 Fri", "23 Sat"];
const MAX_BAR = 75;

function StatBar({ thisVal, lastVal, day }) {
  return (
    <div className="flex flex-col items-center gap-1 flex-1">
      <div className="flex items-end gap-0.5 h-20">
        <div
          className="w-3 rounded-t-sm bg-[#299d91]"
          style={{ height: `${(thisVal / MAX_BAR) * 100}%` }}
        />
        <div
          className="w-3 rounded-t-sm bg-gray-200"
          style={{ height: `${(lastVal / MAX_BAR) * 100}%` }}
        />
      </div>
      <span className="text-[9px] text-gray-400 text-center leading-tight">{day}</span>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════ */
function Overview() {
  const [txFilter, setTxFilter] = useState("All");

  return (
    <MainLayout>
      <div className="p-5 md:p-6 space-y-5">

        {/* ── ROW 1: Total Balance | Goals | Upcoming Bill ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

          {/* Total Balance */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-500">Total Balance</h3>
              <span className="text-xs text-[#299d91] cursor-pointer hover:underline">All Accounts</span>
            </div>
            <p className="text-2xl font-bold text-gray-800 mb-4">$25000</p>

            {/* Credit card visual */}
            <div className="rounded-xl bg-gradient-to-br from-[#299d91] to-[#1a6e67] p-4 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-white/10 -translate-y-6 translate-x-6" />
              <p className="text-[10px] opacity-70 mb-1">Account Type</p>
              <p className="text-sm font-semibold mb-3">Credit Card</p>
              <p className="text-xs tracking-widest opacity-80 mb-3">5188 4558 8860 85000</p>
              <div className="flex items-center justify-between">
                <p className="text-base font-bold">$25000</p>
                {/* Mastercard-ish circles */}
                <div className="flex -space-x-2">
                  <div className="w-7 h-7 rounded-full bg-red-400 opacity-90" />
                  <div className="w-7 h-7 rounded-full bg-yellow-400 opacity-90" />
                </div>
              </div>
            </div>

            {/* Prev / dots / Next */}
            <div className="flex items-center justify-between mt-3">
              <button className="text-xs text-gray-400 flex items-center gap-1 hover:text-gray-600">
                <ChevronLeft className="w-3 h-3" /> Previous
              </button>
              <div className="flex gap-1">
                {[0,1,2,3,4].map(i => (
                  <span key={i} className={`w-1.5 h-1.5 rounded-full ${i === 2 ? "bg-[#299d91]" : "bg-gray-200"}`} />
                ))}
              </div>
              <button className="text-xs text-gray-400 flex items-center gap-1 hover:text-gray-600">
                Next <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Goals */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col">
            <h3 className="text-sm font-semibold text-gray-500 mb-4">Goals</h3>
            <div className="flex-1 flex items-center justify-center">
              <Loader2 className="w-8 h-8 text-[#299d91] animate-spin" />
            </div>
          </div>

          {/* Upcoming Bill – fetches from API */}
          <UpcomingBillCard />
        </div>

        {/* ── ROW 2: Recent Transaction | Statistics ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

          {/* Recent Transaction */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-500">Recent Transaction</h3>
            </div>

            {/* Filter tabs */}
            <div className="flex gap-2 mb-4">
              {["All", "Revenue", "Expense"].map(tab => (
                <button
                  key={tab}
                  onClick={() => setTxFilter(tab)}
                  className={`text-xs px-3 py-1 rounded-full transition-colors ${
                    txFilter === tab
                      ? "bg-[#299d91] text-white"
                      : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Transaction list */}
            <ul className="divide-y divide-gray-50">
              {transactions.map((tx, i) => (
                <li key={i} className="flex items-center justify-between py-2.5">
                  <div className="flex items-center gap-3">
                    <span className="text-xl leading-none">{tx.icon}</span>
                    <div>
                      <p className="text-sm font-medium text-gray-800 leading-tight">{tx.title}</p>
                      <p className="text-[11px] text-gray-400">{tx.sub}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-800">{tx.amount}</p>
                    <p className="text-[11px] text-gray-400">{tx.date}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Statistics */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-sm font-semibold text-gray-500">Statistics</h3>
            </div>
            <div className="flex items-center justify-between mb-4">
              <button className="text-xs text-gray-600 flex items-center gap-1 font-medium">
                Weekly Comparison <ChevronRight className="w-3 h-3" />
              </button>
              <div className="flex items-center gap-3 text-[10px] text-gray-500">
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#299d91] inline-block" /> This Week</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-gray-200 inline-block" /> Last Week</span>
              </div>
            </div>

            {/* Bar chart */}
            <div className="flex items-end gap-1 px-2">
              {statsThisWeek.map((val, i) => (
                <StatBar key={i} thisVal={val} lastVal={statsLastWeek[i]} day={statsDays[i]} />
              ))}
            </div>
          </div>
        </div>

        {/* ── ROW 3: Expenses Breakdown ── */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <h3 className="text-sm font-semibold text-gray-500 mb-4">Expenses Breakdown</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
            {expensesBreakdown.map((item, idx) => (
              <React.Fragment key={idx}>
                <BreakdownTile {...item} />
                {/* Arrow between tiles (except last) */}
                {idx < expensesBreakdown.length - 1 && (
                  <div className="hidden xl:flex items-center justify-center text-gray-300">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

      </div>
    </MainLayout>
  );
}

export default Overview;

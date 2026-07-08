import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

/**
 * ExpenseCard – card untuk satu kategori pengeluaran.
 *
 * Props:
 *  icon      – React node (lucide icon)
 *  category  – string, nama kategori
 *  total     – string, e.g. "$250"
 *  percent   – number, e.g. 15
 *  trend     – "up" | "down"
 *  items     – array of { label: string, amount: string, date: string }
 */
export default function ExpenseCard({ icon, category, total, percent, trend = "up", items = [] }) {
  const isUp = trend === "up";

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100">
      {/* Card Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <div className="flex items-center gap-3">
          {/* Icon wrapper */}
          <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 flex-shrink-0">
            {icon}
          </div>
          <div>
            <p className="text-xs text-gray-400 leading-none mb-0.5">{category}</p>
            <p className="text-base font-bold text-gray-800">{total}</p>
          </div>
        </div>

        {/* Percent badge */}
        <div className="text-right">
          <div className={`flex items-center justify-end gap-0.5 text-xs font-semibold ${isUp ? "text-red-500" : "text-green-500"}`}>
            <span>{percent}%</span>
            {isUp ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
          </div>
          <p className="text-[10px] text-gray-400 mt-0.5">Compare to the last month</p>
        </div>
      </div>

      {/* Items list */}
      <div>
        {items.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between px-4 py-3 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors duration-100"
          >
            <span className="text-sm text-gray-700">{item.label}</span>
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-800">{item.amount}</p>
              <p className="text-[11px] text-gray-400">{item.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

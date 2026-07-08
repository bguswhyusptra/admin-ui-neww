import React, { useEffect, useState } from "react";
import { Loader2, AlertCircle, Receipt } from "lucide-react";

/**
 * UpcomingBillCard
 * Fetches bill data from https://jwt-auth-eight-neon.vercel.app/bills
 * with a JWT token stored in localStorage (key: "token").
 */
export default function UpcomingBillCard() {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBills = async () => {
      try {
        // Ambil token dari localStorage (disimpan saat login)
        const token = localStorage.getItem("token");

        const res = await fetch("https://jwt-auth-eight-neon.vercel.app/bills", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error(`Gagal memuat data (${res.status})`);
        }

        const data = await res.json();
        // API mungkin mengembalikan array langsung atau { data: [...] }
        setBills(Array.isArray(data) ? data : data.data ?? []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBills();
  }, []);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col h-full">
      <h3 className="text-sm font-semibold text-gray-500 mb-4">Upcoming Bill</h3>

      {/* Loading state */}
      {loading && (
        <div className="flex-1 flex flex-col items-center justify-center py-6">
          <Loader2 className="w-8 h-8 text-[#299d91] animate-spin" />
        </div>
      )}

      {/* Error state */}
      {!loading && error && (
        <div className="flex-1 flex flex-col items-center justify-center py-6 gap-2 text-center">
          <AlertCircle className="w-6 h-6 text-red-400" />
          <p className="text-xs text-red-400">{error}</p>
        </div>
      )}

      {/* Empty state */}
      {!loading && !error && bills.length === 0 && (
        <div className="flex-1 flex flex-col items-center justify-center py-6 gap-2 text-center">
          <Receipt className="w-6 h-6 text-gray-300" />
          <p className="text-xs text-gray-400">Tidak ada tagihan</p>
        </div>
      )}

      {/* Bill list */}
      {!loading && !error && bills.length > 0 && (
        <ul className="flex flex-col gap-3 overflow-y-auto">
          {bills.map((bill, idx) => (
            <li
              key={bill.id ?? idx}
              className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0"
            >
              <div>
                <p className="text-sm font-medium text-gray-800 leading-tight">
                  {bill.name ?? bill.title ?? "Bill"}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {bill.date ?? bill.due_date ?? ""}
                </p>
              </div>
              <span className="text-sm font-semibold text-gray-800">
                {bill.amount != null
                  ? `$${bill.amount}`
                  : bill.total != null
                  ? `$${bill.total}`
                  : "-"}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

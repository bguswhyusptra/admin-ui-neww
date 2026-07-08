import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Logo from "../Logo";
import Backdrop from "@mui/material/Backdrop";
import CircularProgress from "@mui/material/CircularProgress";
import { useTheme } from "../../../context/ThemeContext";
import {
  LayoutGrid,
  Wallet,
  ArrowLeftRight,
  Receipt,
  Banknote,
  Target,
  Settings,
  LogOut,
  MoreVertical,
  Bell,
  Search,
  Moon,
  Sun,
} from "lucide-react";

function MainLayout(props) {
  const { children } = props;
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  const handleLogout = () => {
    setLoggingOut(true);
    // Hapus token dari localStorage
    localStorage.removeItem("token");
    // Tunggu 2 detik lalu redirect ke login
    setTimeout(() => {
      setLoggingOut(false);
      navigate("/login");
    }, 2000);
  };

  const menuItems = [
    { name: "Overview", path: "/", icon: LayoutGrid },
    { name: "Balances", path: "/balances", icon: Wallet },
    { name: "Transaction", path: "/transaction", icon: ArrowLeftRight },
    { name: "Bills", path: "/bills", icon: Receipt },
    { name: "Expenses", path: "/expense", icon: Banknote },
    { name: "Goals", path: "/goals", icon: Target },
    { name: "Settings", path: "/settings", icon: Settings },
  ];

  return (
    <div className="flex min-h-screen bg-[#f4f5f7] dark:bg-[#121212] font-body transition-colors duration-300">
      {/* LEFT SIDEBAR */}
      <aside className="bg-[#191919] w-64 text-white/70 flex flex-col justify-between px-6 py-8 h-screen sticky top-0">
        <div>
          {/* Logo */}
          <div className="mb-8 pl-4">
            <Logo variant="secondary" />
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-2.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center px-4 py-2.5 rounded-lg transition-all duration-150 ${
                      isActive
                        ? "bg-[#299d91] text-white font-medium shadow-sm"
                        : "text-[#9F9F9F] hover:bg-white/5 hover:text-white"
                    }`
                  }
                >
                  <Icon className="w-5 h-5 mr-3 flex-shrink-0" />
                  <span className="text-sm">{item.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Footer Section of Sidebar */}
        <div className="mt-auto">
          {/* Themes Color Picker + Dark Mode Toggle */}
          <div className="mb-6 pl-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-[#9f9f9f] font-semibold uppercase tracking-wider">
                Themes
              </span>
              {/* Dark / Light toggle */}
              <button
                onClick={toggleTheme}
                className="text-[#9f9f9f] hover:text-[#299d91] transition-colors duration-200 mr-0"
                title={isDark ? "Light Mode" : "Dark Mode"}
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
            <div className="flex gap-2">
              <span className="w-5 h-5 rounded-md bg-[#299d91] cursor-pointer ring-offset-2 ring-offset-[#191919] hover:ring-2 hover:ring-[#299d91] transition-all"></span>
              <span className="w-5 h-5 rounded-md bg-[#2990f4] cursor-pointer ring-offset-2 ring-offset-[#191919] hover:ring-2 hover:ring-[#2990f4] transition-all"></span>
              <span className="w-5 h-5 rounded-md bg-[#7065f0] cursor-pointer ring-offset-2 ring-offset-[#191919] hover:ring-2 hover:ring-[#7065f0] transition-all"></span>
              <span className="w-5 h-5 rounded-md bg-[#e65f8e] cursor-pointer ring-offset-2 ring-offset-[#191919] hover:ring-2 hover:ring-[#e65f8e] transition-all"></span>
              <span className="w-5 h-5 rounded-md bg-[#a35223] cursor-pointer ring-offset-2 ring-offset-[#191919] hover:ring-2 hover:ring-[#a35223] transition-all"></span>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="flex items-center w-full bg-[#252525] text-white px-4 py-2.5 rounded-lg hover:bg-white/10 transition duration-150 cursor-pointer"
          >
            <LogOut className="text-[#299d91] w-5 h-5 mr-3" />
            <span className="text-sm text-[#E8E8E8]">Logout</span>
          </button>

          {/* Divider */}
          <div className="border-b border-[#2d2d2d] my-6"></div>

          {/* User Profile Info */}
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              {/* Avatar label text instead of circle */}
              <span className="text-[#9F9F9F] text-xs mr-4 font-medium uppercase tracking-wide">Avatar</span>
              <div>
                <div className="text-sm font-semibold text-white">John Doe</div>
                <div className="text-xs text-[#878787] hover:underline cursor-pointer">
                  View Profile
                </div>
              </div>
            </div>
            <button className="text-white/50 hover:text-white transition duration-150">
              <MoreVertical className="w-4 h-4 text-[#878787]" />
            </button>
          </div>
        </div>
      </aside>

      {/* Backdrop Logout – tampil saat user klik Logout */}
      <Backdrop
        open={loggingOut}
        sx={{ zIndex: 9999, flexDirection: "column", gap: 2, color: "#fff", backgroundColor: "rgba(0,0,0,0.55)" }}
      >
        <CircularProgress color="inherit" size={40} />
        <span style={{ fontSize: 14, marginTop: 8, color: "#fff", letterSpacing: 0.5 }}>
          Logging Out
        </span>
      </Backdrop>

      {/* RIGHT MAIN AREA */}
      <div className="flex-1 flex flex-col">
        {/* TOP HEADER */}
        <header className="bg-white dark:bg-[#1e1e1e] px-8 py-5 flex justify-between items-center border-b border-gray-200 dark:border-gray-700 transition-colors duration-300">
          <div className="text-base text-[#666666] dark:text-gray-300 font-poppins">
            <span className="font-bold text-slate-800 dark:text-white text-lg">John Doe</span>
            <span className="text-xs text-[#9f9f9f] ml-2">{" >> "}May 19, 2023</span>
          </div>

          <div className="flex items-center gap-6">
            {/* Notification Bell */}
            <button className="relative text-gray-400 hover:text-[#299d91] transition duration-150">
              <Bell className="w-6 h-6 text-[#299d91]" />
              {/* Red/Teal dot indicating notification */}
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-[#4daf6e] border-2 border-white rounded-full"></span>
            </button>

            {/* Search Input Box */}
            <div className="relative">
              <input
                type="text"
                placeholder=""
                className="pl-3 pr-8 py-2 bg-[#f4f5f7] dark:bg-[#2a2a2a] dark:text-gray-200 text-sm rounded-lg border border-transparent focus:outline-none focus:bg-white dark:focus:bg-[#333] focus:border-gray-200 w-44 transition-all"
              />
              <Search className="absolute right-2.5 top-2.5 w-4 h-4 text-gray-400" />
            </div>
          </div>
        </header>

        {/* PAGE CONTENT CONTAINER */}
        <main className="flex-1 bg-[#f4f5f7] dark:bg-[#121212] transition-colors duration-300">
          {children}
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
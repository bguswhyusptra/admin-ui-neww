import React, { useState } from "react";
import LabeledInput from "../LabeledInput";
import Checkbox from "../CheckBox";
import Button from "../button";
import { Link, useNavigate } from "react-router-dom";
import { Check, X, AlertCircle, Moon, Sun } from "lucide-react";
import { useTheme } from "../../../context/ThemeContext";

function Fromsignln() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, type: "success", message: "" });
  const { isDark, toggleTheme } = useTheme();

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return;

    setLoading(true);

    try {
      // Coba login ke JWT API untuk mendapatkan token nyata
      const res = await fetch("https://jwt-auth-eight-neon.vercel.app/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        const data = await res.json();
        // Simpan token ke localStorage agar UpcomingBillCard bisa menggunakannya
        const token = data.token ?? data.access_token ?? data.accessToken ?? "";
        if (token) localStorage.setItem("token", token);

        setToast({ show: true, type: "success", message: "Login Berhasil" });
        setTimeout(() => {
          setLoading(false);
          setToast({ show: false, type: "success", message: "" });
          navigate("/");
        }, 1500);
        return;
      }
    } catch (_) {
      // API tidak tersedia, lanjut ke mock login
    }

    // ── Fallback: mock login ──
    const savedUser = JSON.parse(localStorage.getItem("registeredUser"));
    const isMockMatched = email === "hello@example.com";
    const isSavedMatched =
      savedUser && email === savedUser.email && password === savedUser.password;
    const isLoginSuccessful =
      isSavedMatched ||
      (isMockMatched && (password === "password" || password === "123456"));

    if (isLoginSuccessful) {
      setToast({ show: true, type: "success", message: "Login Berhasil" });

      if (isMockMatched && !isSavedMatched) {
        localStorage.setItem(
          "registeredUser",
          JSON.stringify({ name: "John Doe", email: "hello@example.com" })
        );
      }

      setTimeout(() => {
        setLoading(false);
        setToast({ show: false, type: "success", message: "" });
        navigate("/");
      }, 1500);
    } else {
      setLoading(false);
      setToast({ show: true, type: "error", message: "Email atau Password salah" });
      setTimeout(() => {
        setToast((prev) => ({ ...prev, show: false }));
      }, 3000);
    }
  };

  return (
    <>
      {/* Form Start */}
      <div className="mb-10 font-poppins">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <LabeledInput
              label="Email Address"
              id="email"
              type="email"
              placeholder="hello@example.com"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <LabeledInput
              label="Password"
              id="password"
              type="password"
              placeholder="************"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="mb-6 flex items-center justify-between">
            <Checkbox />
          </div>

          <Button type="submit" disabled={loading}>
            {loading ? "Loading.." : "Login"}
          </Button>
        </form>
      </div>
      {/* Form End */}

      {/* Divider */}
      <div className="my-6 flex items-center justify-center text-xs text-gray-400 w-full font-poppins">
        <div className="w-full flex items-center">
          <hr className="flex-1 border-t border-gray-200" />
          <span className="px-3 text-gray-400 text-xs">or continue with</span>
          <hr className="flex-1 border-t border-gray-200" />
        </div>
      </div>

      {/* Google Login */}
      <div className="mb-6 font-poppins">
        <Button
          type="button"
          variant="secondary"
          onClick={() =>
            window.open("https://accounts.google.com/signin", "_blank")
          }
        >
          <span className="flex items-center justify-center font-medium">
            <svg
              className="mr-2 flex-shrink-0"
              viewBox="-0.5 0 48 48"
              xmlns="http://www.w3.org/2000/svg"
              style={{ width: 20, height: 20 }}
            >
              <path
                d="M9.82727273,24 C9.82727273,22.4757333 10.0804318,21.0144 10.5322727,19.6437333 L2.62345455,13.6042667 C1.08206818,16.7338667 0.213636364,20.2602667 0.213636364,24 C0.213636364,27.7365333 1.081,31.2608 2.62025,34.3882667 L10.5247955,28.3370667 C10.0772273,26.9728 9.82727273,25.5168 9.82727273,24"
                fill="#FBBC05"
              />
              <path
                d="M23.7136364,10.1333333 C27.025,10.1333333 30.0159091,11.3066667 32.3659091,13.2266667 L39.2022727,6.4 C35.0363636,2.77333333 29.6954545,0.533333333 23.7136364,0.533333333 C14.4268636,0.533333333 6.44540909,5.84426667 2.62345455,13.6042667 L10.5322727,19.6437333 C12.3545909,14.112 17.5491591,10.1333333 23.7136364,10.1333333"
                fill="#EB4335"
              />
              <path
                d="M23.7136364,37.8666667 C17.5491591,37.8666667 12.3545909,33.888 10.5322727,28.3562667 L2.62345455,34.3946667 C6.44540909,42.1557333 14.4268636,47.4666667 23.7136364,47.4666667 C29.4455,47.4666667 34.9177955,45.4314667 39.0249545,41.6181333 L31.5177727,35.8144 C29.3995682,37.1488 26.7323182,37.8666667 23.7136364,37.8666667"
                fill="#34A853"
              />
              <path
                d="M46.1454545,24 C46.1454545,22.6133333 45.9318182,21.12 45.6113636,19.7333333 L23.7136364,19.7333333 L23.7136364,28.8 L36.3181818,28.8 C35.6879545,31.8912 33.9724545,34.2677333 31.5177727,35.8144 L39.0249545,41.6181333 C43.3393409,37.6138667 46.1454545,31.6490667 46.1454545,24"
                fill="#4285F4"
              />
            </svg>
            Continue with Google
          </span>
        </Button>
      </div>

      {/* Redirect to Register link */}
      <div className="text-center text-sm text-[#666666] dark:text-[#aaaaaa] font-poppins">
        Don't have an account?{" "}
        <Link to="/register" className="text-[#299d91] font-bold hover:underline">
          Create an account
        </Link>
      </div>

      {/* Forgot Password */}
      <div className="text-center text-sm text-[#666666] dark:text-[#aaaaaa] font-poppins mt-1">
        <span className="cursor-pointer hover:underline">Forgot Password</span>
      </div>

      {/* Dark / Light Mode Toggle */}
      <div className="flex justify-center mt-4">
        <button
          onClick={toggleTheme}
          className="text-gray-400 dark:text-gray-300 hover:text-[#299d91] dark:hover:text-[#299d91] transition-colors duration-200"
          aria-label="Toggle dark mode"
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>

      {/* Toast Notification (Bottom Left) */}
      {toast.show && (
        <div
          className={`fixed bottom-6 left-6 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 transition-all duration-300 ease-in-out z-50 ${
            toast.type === "success" ? "bg-[#1b5e20]" : "bg-[#c62828]"
          }`}
        >
          <div className="bg-white/20 p-1 rounded-full flex items-center justify-center">
            {toast.type === "success" ? (
              <Check className="w-5 h-5 text-white" />
            ) : (
              <AlertCircle className="w-5 h-5 text-white" />
            )}
          </div>
          <span className="text-sm font-medium tracking-wide">
            {toast.message}
          </span>
          <button
            onClick={() => setToast((prev) => ({ ...prev, show: false }))}
            className="ml-4 text-white/70 hover:text-white transition-colors duration-150"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </>
  );
}

export default Fromsignln;

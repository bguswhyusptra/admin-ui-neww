import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import AuthLayout from "../components/elements/Layouts/AuthLayout";
import LabeledInput from "../components/elements/LabeledInput";
import Button from "../components/elements/button";
import { Check, X } from "lucide-react";

// Skema validasi Yup
const validationSchema = Yup.object({
  name: Yup.string().required("Nama wajib diisi"),
  email: Yup.string()
    .email("Format email tidak valid")
    .required("Email wajib diisi"),
  password: Yup.string()
    .min(6, "Password minimal 6 karakter")
    .required("Password wajib diisi"),
});

function SignUp() {
  const [showToast, setShowToast] = useState(false);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
    },
    validationSchema,
    onSubmit: (values, { setSubmitting }) => {
      // Save registration details in localStorage for mock login checking
      localStorage.setItem(
        "registeredUser",
        JSON.stringify({
          name: values.name,
          email: values.email,
          password: values.password,
        })
      );

      // Show success toast then redirect
      setShowToast(true);
      setTimeout(() => {
        setSubmitting(false);
        setShowToast(false);
        navigate("/login");
      }, 2000);
    },
  });

  return (
    <AuthLayout>
      <div className="w-full font-poppins">
        <h2 className="text-center text-lg font-bold text-slate-800 mb-6">
          Create an Account
        </h2>

        <form onSubmit={formik.handleSubmit}>
          {/* Name */}
          <div className="mb-4">
            <LabeledInput
              label="Name"
              id="name"
              type="text"
              placeholder="Tanzir Rahman"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.name && formik.errors.name && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div className="mb-4">
            <LabeledInput
              label="Email Address"
              id="email"
              type="email"
              placeholder="hello@example.com"
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.email && formik.errors.email && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div className="mb-4">
            <LabeledInput
              label="Password"
              id="password"
              type="password"
              placeholder="••••••••••••••"
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.password && formik.errors.password && (
              <p className="text-red-500 text-xs mt-1">
                {formik.errors.password}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <div className="mb-6">
            <Button type="submit" disabled={formik.isSubmitting}>
              {formik.isSubmitting ? "Loading.." : "Register"}
            </Button>
          </div>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center justify-center text-xs text-gray-400 w-full">
          <div className="w-full flex items-center">
            <hr className="flex-1 border-t border-gray-200" />
            <span className="px-3 text-gray-400 text-xs">or sign up with</span>
            <hr className="flex-1 border-t border-gray-200" />
          </div>
        </div>

        {/* Google Register */}
        <div className="mb-6">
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

        {/* Redirect to Login link */}
        <div className="text-center text-sm text-[#666666]">
          Already have an account?{" "}
          <Link to="/login" className="text-[#299d91] font-bold hover:underline">
            Sign In Here
          </Link>
        </div>
      </div>

      {/* Toast Notification (Bottom Left) */}
      {showToast && (
        <div className="fixed bottom-6 left-6 bg-[#1b5e20] text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 transition-all duration-300 ease-in-out z-50">
          <div className="bg-white/20 p-1 rounded-full flex items-center justify-center">
            <Check className="w-5 h-5 text-white" />
          </div>
          <span className="text-sm font-medium tracking-wide">
            Register Berhasil
          </span>
          <button
            onClick={() => setShowToast(false)}
            className="ml-4 text-white/70 hover:text-white transition-colors duration-150"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </AuthLayout>
  );
}

export default SignUp;

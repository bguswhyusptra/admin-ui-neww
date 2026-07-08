import React from "react";
import Logo from "../Logo";

function AuthLayout(props) {
  const { children } = props;

  return (
    <main className="min-h-screen bg-[#f4f5f7] dark:bg-[#1e1e1e] flex justify-center items-center transition-colors duration-300">
      <div className="w-full max-w-[400px] px-6 py-10">
        <div className="mb-6 flex justify-center">
          <Logo />
        </div>
        {children}
      </div>
    </main>
  );
}

export default AuthLayout;
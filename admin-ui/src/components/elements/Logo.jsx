import React from "react";

function Logo(props) {
  const { variant = "primary" } = props;

  if (variant === "secondary") {
    return (
      <div className="flex justify-start items-center font-poppins tracking-wide text-2xl">
        <span className="font-bold text-[#299d91]">FINE</span>
        <span className="font-medium text-[#299d91]">bank</span>
        <span className="font-bold text-[#299d91]">.IO</span>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center font-poppins tracking-wide text-4xl">
      <span className="font-bold text-[#299d91]">FINE</span>
      <span className="font-medium text-[#191919]">bank</span>
      <span className="font-bold text-[#299d91]">.IO</span>
    </div>
  );
}

export default Logo;
import React from "react";
import MainLayout from "../components/elements/Layouts/MainLayout";

function Bills() {
  return (
    <MainLayout>
      <div className="p-6">
        <h1 className="text-2xl font-semibold text-[#525256]">Bills</h1>
        <p className="mt-4 text-[#666666]">Bills content goes here.</p>
      </div>
    </MainLayout>
  );
}

export default Bills;

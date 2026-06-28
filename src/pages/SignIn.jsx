import React from 'react'
import AuthLayout from "../components/elements/Layouts/AuthLayout";
import Fromsigin from "../components/elements/fragments/Fromsignln";

function SignIn() {
  return (
    <AuthLayout>
        <div className="w-full">
          <Fromsigin />
        </div>
    </AuthLayout>
  );
}

export default SignIn;
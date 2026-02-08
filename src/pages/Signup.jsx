import { SignupForm } from "@/components/signup-form";
import AuthPageLayout from "@/Layout/AuthPageLayout";
import React from "react";

const Login = () => {
  return (
    <AuthPageLayout>
      <SignupForm />
    </AuthPageLayout>
  );
};

export default Login;

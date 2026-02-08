import { LoginForm } from "@/components/login-form";
import AuthPageLayout from "@/Layout/AuthPageLayout";
import React from "react";

const Login = () => {
  return (
    <AuthPageLayout>
      <LoginForm />
    </AuthPageLayout>
  );
};

export default Login;

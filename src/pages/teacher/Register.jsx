import React from "react";
import { BookOpen } from "lucide-react";
import RegisterForm from "../../components/auth/RegisterForm";

const Register = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <BookOpen className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900">
            SEB Exam Platform
          </h1>
          <p className="text-gray-600 mt-2">Create Teacher Account</p>
        </div>
        <RegisterForm />
      </div>
    </div>
  );
};

export default Register;

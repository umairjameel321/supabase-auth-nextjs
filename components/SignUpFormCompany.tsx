"use client";
import React, { useState } from "react";
import AuthButton from "./AuthButton";
import { Result } from "postcss";
import { useRouter } from "next/navigation";
import { signUp, signUpCompany } from "@/actions/auth"; 

const SignUpFormCompany = () => {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    console.log(formData, " data of new user formData")

    const result =await signUpCompany(formData);
    console.log(result, " data of new user")

    if (result.status === "success") {
      alert("Check email for auth");   
      router.push("/company/companyProfile");
      
    } else {
      setError(result.status);
    }
    setLoading(false);
  };
  return (
    <div className="container">
      <form onSubmit={handleSubmit} className="">
        <div>
          
          <label className="block text-sm font-medium text-gray-200">
            Username
          </label>
          <input
            type="text"
            placeholder="Username"
            id="username"
            name="username"
            className="mt-1 w-full px-4 p-2  h-10 rounded-md border border-gray-200 bg-white text-sm text-gray-700"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-200">
            Email
          </label>
          <input
            type="email"
            placeholder="Email"
            id="Email"
            name="email"
            className="mt-1 w-full px-4 p-2  h-10 rounded-md border border-gray-200 bg-white text-sm text-gray-700"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-200">
            Password
          </label>
          <input
            type="password"
            placeholder="Password"
            name="password"
            id="password"
            className="mt-1 w-full px-4 p-2  h-10 rounded-md border border-gray-200 bg-white text-sm text-gray-700"
          />
        </div>
        <div>
          <input type="hidden" name="role" value="company" />

        </div>
        <div className="mt-4">
          <AuthButton type="Sign up" loading={loading} />
        </div>
        {error && <p className="text-red-500">{error}</p>}
      </form>
    </div>
  );
};

export default SignUpFormCompany;


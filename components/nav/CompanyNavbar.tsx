"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import Link from "next/link";
import Logout from "../Logout";
import CLogout from "../Companylogout";

import router from "next/router";

const CompanyNavbar = () => {
  const [user, setUser] = useState<any>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);
      console.log(user)
    };

    fetchUser();
  }, []);

  return (
    <header className="bg-white border-b border-[#f4f3f0] px-4 sm:px-6 lg:px-10 py-3">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-4 text-[#181511]">
          <div className="size-4">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M4 42.4379C4 42.4379 14.0962 36.0744 24 41.1692C35.0664 46.8624 44 42.2078 44 42.2078L44 7.01134C44 7.01134 35.068 11.6577 24.0031 5.96913C14.0971 0.876274 4 7.27094 4 7.27094L4 42.4379Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <Link href="/">
            <div>
              <h2 className="text-lg font-bold tracking-tight cursor-pointer">
                RecruiterApp
              </h2>
            </div>
          </Link>    </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link className="text-sm text-[#181511] font-medium" href="/company/companyRegister">Dashboard</Link>
          <Link className="text-sm text-[#181511] font-medium" href="/company/companyProfile">Profile</Link>
          <Link className="text-sm text-[#181511] font-medium" href="/company/post_job">Post Job</Link>
          <Link className="text-sm text-[#181511] font-medium" href="/company/job-applicants">Applicants</Link>
          {/* <Link className="text-sm text-[#181511] font-medium" href="/company/signup">Sign up Company</Link> */}

        </div>

        {/* Auth buttons */}
        <div className="hidden md:flex items-center gap-4">
          {/* {!user ? (
            <>
              <Link href="/(auth)/login">
                <button className="bg-[#eda92a] px-4 h-10 text-sm font-bold rounded-lg text-[#181511]">Log In</button>
              </Link>
              <Link href="/company/signup">
                <button className="bg-[#f4f3f0] px-4 h-10 text-sm font-bold rounded-lg text-[#181511]">Sign Up</button>
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-[#181511]">{user.email}</span>
              <Logout />
            </div>
          )} */}
          <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-[#181511]"></span>
              <CLogout />
            </div>
        </div>

        {/* Hamburger */}
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" width="24" height="24" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4">
          <Link href="/company/companyRegister">Register</Link>
          <Link href="/company/companyProfile">Profile</Link>
          <Link href="/company/post_job">Post Job</Link>
          <Link href="/company/job-applicants">Applicants</Link>
          <Link href="/company/signup">Company Signup</Link>



          <div className="flex flex-col gap-3 mt-3">
            {!user ? (
              <>
                <Link href="/(auth)/login">
                  <button className="bg-[#eda92a] px-4 py-2 rounded-lg text-[#181511] text-sm font-bold">Log In</button>
                </Link>
                <Link href="/company/signup">
                  <button className="bg-[#f4f3f0] px-4 py-2 rounded-lg text-[#181511] text-sm font-bold">Sign Up</button>
                </Link>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-sm text-[#181511] font-medium">{user.email}</span>
                <Logout />
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default CompanyNavbar;

"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import Link from "next/link";
import Logout from "./Logout";
import router from "next/router";

const Navbar = () => {
  const [user, setUser] = useState<any>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);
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
          <h2
            className="text-lg font-bold tracking-tight cursor-pointer"
            onClick={() => router.push("/")}
          >
            RecruiterApp
          </h2>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link className="text-sm text-[#181511] font-medium" href="/home">Dashboard</Link>
          {/* <Link className="text-sm text-[#181511] font-medium" href="/user/findwork">Find Work</Link> */}
          {/* <Link className="text-sm text-[#181511] font-medium" href="/company/post_job">Post a Job</Link> */}
          {/* <Link className="text-sm text-[#181511] font-medium" href="/company/companyRegister">Register</Link> */}
          <Link className="text-sm text-[#181511] font-medium" href="/private">About Us</Link>
          <Link className="text-sm text-[#181511] font-medium" href="/homepagewithoutlogin">Contact Us</Link>
        </div>

        {/* Search + Auth */}
        <div className="hidden md:flex items-center gap-6">
          {/* Search box */}
          <label className="flex min-w-40 max-w-64 h-10">
            <div className="flex items-stretch w-full h-full">
              <div className="bg-[#f4f3f0] flex items-center justify-center px-2 rounded-l-lg text-[#897b61]">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M229.66,218.34l-50.07-50.06a88.11..." />
                </svg>
              </div>
              <input
                placeholder="Search"
                className="form-input w-full px-4 rounded-r-lg text-sm bg-[#f4f3f0] border-none placeholder:text-[#897b61] focus:ring-0 focus:outline-none"
              />
            </div>
          </label>

          {/* Auth buttons */}
          {!user ? (
            <div className="flex gap-2">
              <Link href="/login">
                <button className="bg-[#eda92a] px-4 h-10 text-sm font-bold rounded-lg text-[#181511]">Log In</button>
              </Link>
              <Link href="/register">
                <button className="bg-[#f4f3f0] px-4 h-10 text-sm font-bold rounded-lg text-[#181511]">Sign Up</button>
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-[#181511]">{user.email}</span>
              <Logout />
            </div>
          )}
        </div>

        {/* Hamburger menu for mobile */}
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" width="24" height="24" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4">
          <Link href="/home">Edit</Link>
          <Link href="/findwork">Find Work</Link>
          <Link href="/Post_Job">Post a Job</Link>
          <Link href="/compnayRegister">Register</Link>
          <Link href="/private">My Account</Link>
          <Link href="/homepagewithoutlogin">Home-Page_1</Link>

          <div className="flex flex-col gap-3 mt-3">
            {!user ? (
              <>
                <Link href="/login">
                  <button className="bg-[#eda92a] px-4 py-2 rounded-lg text-[#181511] text-sm font-bold">Log In</button>
                </Link>
                <Link href="/signup">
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

export default Navbar;

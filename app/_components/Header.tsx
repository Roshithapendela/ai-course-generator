"use client";

import React from "react";
import { SignInButton, UserButton, useUser } from "@clerk/nextjs";
import Image from "next/image";

const Header = () => {
  const { user, isLoaded } = useUser();
  return (
    <div className="w-full flex justify-between items-center px-8 md:px-16 lg:px-24 py-5 border-b shadow-sm bg-white">
      <div className="flex gap-2 items-center">
        <Image src="/logo.png" alt="logo" width={40} height={40} />
        <span className="font-bold text-xl">AI Course Generator</span>
      </div>
      <ul className="hidden md:flex gap-8 items-center">
        <li className="text-gray-700 hover:text-primary font-medium cursor-pointer transition-colors hover:underline">
          Home
        </li>
        <li className="text-gray-700 hover:text-primary font-medium cursor-pointer transition-colors hover:underline">
          Pricing
        </li>
      </ul>

      {isLoaded && (
        <>
          {user ? (
            <UserButton />
          ) : (
            <SignInButton mode="modal">
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-md">
                Get Started
              </button>
            </SignInButton>
          )}
        </>
      )}
    </div>
  );
};

export default Header;
